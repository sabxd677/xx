<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/Database.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function response(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function jsonBody(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || $raw === '') {
        return [];
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        response(['error' => 'Invalid JSON payload.'], 400);
    }

    return $decoded;
}

function envConfig(): array
{
    $root = dirname(__DIR__);
    $envFile = $root . '/.env';
    if (is_file($envFile)) {
        $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            if (str_starts_with(trim($line), '#') || !str_contains($line, '=')) {
                continue;
            }
            [$key, $value] = explode('=', $line, 2);
            $_ENV[trim($key)] = trim($value);
        }
    }

    return [
        'db_host' => $_ENV['DB_HOST'] ?? getenv('DB_HOST') ?: '127.0.0.1',
        'db_port' => $_ENV['DB_PORT'] ?? getenv('DB_PORT') ?: '3306',
        'db_name' => $_ENV['DB_NAME'] ?? getenv('DB_NAME') ?: 'ecommerce_shop',
        'db_user' => $_ENV['DB_USER'] ?? getenv('DB_USER') ?: 'root',
        'db_password' => $_ENV['DB_PASSWORD'] ?? getenv('DB_PASSWORD') ?: '',
    ];
}

function fetchProducts(PDO $pdo, ?string $category): array
{
    if ($category === null || $category === '') {
        $stmt = $pdo->query('SELECT id, name, category, description, price, stock, image_url FROM products ORDER BY created_at DESC');
        return $stmt->fetchAll();
    }

    $stmt = $pdo->prepare('SELECT id, name, category, description, price, stock, image_url FROM products WHERE category = :category ORDER BY created_at DESC');
    $stmt->execute(['category' => $category]);
    return $stmt->fetchAll();
}

function fetchCategories(PDO $pdo): array
{
    $stmt = $pdo->query('SELECT DISTINCT category FROM products ORDER BY category');
    return array_map(static fn (array $row): string => $row['category'], $stmt->fetchAll());
}

function validateOrderPayload(array $payload): void
{
    $required = ['customerName', 'email', 'address', 'items'];
    foreach ($required as $field) {
        if (!array_key_exists($field, $payload)) {
            response(['error' => "Missing required field: {$field}."], 422);
        }
    }

    if (!is_array($payload['items']) || count($payload['items']) === 0) {
        response(['error' => 'Order items must be a non-empty array.'], 422);
    }

    if (!filter_var($payload['email'], FILTER_VALIDATE_EMAIL)) {
        response(['error' => 'Email must be a valid address.'], 422);
    }

    foreach ($payload['items'] as $item) {
        if (!is_array($item) || !isset($item['productId'], $item['quantity'])) {
            response(['error' => 'Each item must include productId and quantity.'], 422);
        }
        if ((int) $item['quantity'] < 1) {
            response(['error' => 'Quantity must be at least 1.'], 422);
        }
    }
}

function createOrder(PDO $pdo, array $payload): array
{
    validateOrderPayload($payload);

    $productIds = array_values(array_unique(array_map(
        static fn (array $item): int => (int) $item['productId'],
        $payload['items']
    )));

    $placeholders = implode(',', array_fill(0, count($productIds), '?'));
    $stmt = $pdo->prepare("SELECT id, name, price, stock FROM products WHERE id IN ($placeholders)");
    $stmt->execute($productIds);
    $productRows = $stmt->fetchAll();

    if (count($productRows) !== count($productIds)) {
        response(['error' => 'One or more selected products do not exist.'], 404);
    }

    $productsById = [];
    foreach ($productRows as $row) {
        $productsById[(int) $row['id']] = $row;
    }

    $normalizedItems = [];
    foreach ($payload['items'] as $item) {
        $productId = (int) $item['productId'];
        $quantity = (int) $item['quantity'];
        if (!isset($productsById[$productId])) {
            response(['error' => "Product {$productId} not found."], 404);
        }
        $product = $productsById[$productId];
        if ($quantity > (int) $product['stock']) {
            response(['error' => "Insufficient stock for {$product['name']}."], 409);
        }
        $normalizedItems[] = [
            'product_id' => $productId,
            'quantity' => $quantity,
            'unit_price' => (float) $product['price'],
            'line_total' => (float) $product['price'] * $quantity,
        ];
    }

    $total = array_reduce(
        $normalizedItems,
        static fn (float $carry, array $item): float => $carry + $item['line_total'],
        0.0
    );

    try {
        $pdo->beginTransaction();

        $insertOrder = $pdo->prepare('INSERT INTO orders (customer_name, email, address, total_amount) VALUES (:customer_name, :email, :address, :total_amount)');
        $insertOrder->execute([
            'customer_name' => trim((string) $payload['customerName']),
            'email' => trim((string) $payload['email']),
            'address' => trim((string) $payload['address']),
            'total_amount' => $total,
        ]);

        $orderId = (int) $pdo->lastInsertId();

        $insertOrderItem = $pdo->prepare('
            INSERT INTO order_items (order_id, product_id, quantity, unit_price, line_total)
            VALUES (:order_id, :product_id, :quantity, :unit_price, :line_total)
        ');

        $updateStock = $pdo->prepare('UPDATE products SET stock = stock - :quantity WHERE id = :product_id');

        foreach ($normalizedItems as $item) {
            $insertOrderItem->execute([
                'order_id' => $orderId,
                'product_id' => $item['product_id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['unit_price'],
                'line_total' => $item['line_total'],
            ]);

            $updateStock->execute([
                'quantity' => $item['quantity'],
                'product_id' => $item['product_id'],
            ]);
        }

        $pdo->commit();
    } catch (Throwable $exception) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        response(['error' => 'Could not complete checkout.', 'details' => $exception->getMessage()], 500);
    }

    return [
        'orderId' => $orderId,
        'totalAmount' => round($total, 2),
        'message' => 'Order placed successfully.',
    ];
}

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/';
$path = preg_replace('#^/api#', '', $path) ?: '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $database = new Database(envConfig());
    $pdo = $database->pdo();
} catch (Throwable $exception) {
    response(['error' => 'Database connection failed.', 'details' => $exception->getMessage()], 500);
}

if ($method === 'GET' && $path === '/health') {
    response(['status' => 'ok', 'service' => 'ecommerce-api']);
}

if ($method === 'GET' && $path === '/products') {
    $category = isset($_GET['category']) ? trim((string) $_GET['category']) : null;
    response(['products' => fetchProducts($pdo, $category)]);
}

if ($method === 'GET' && $path === '/categories') {
    response(['categories' => fetchCategories($pdo)]);
}

if ($method === 'POST' && $path === '/orders') {
    $order = createOrder($pdo, jsonBody());
    response($order, 201);
}

response(['error' => 'Route not found.'], 404);
