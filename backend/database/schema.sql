CREATE DATABASE IF NOT EXISTS ecommerce_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ecommerce_shop;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(180) NOT NULL,
    category ENUM('clothes', 'electronics') NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL,
    address TEXT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, category, description, price, stock, image_url) VALUES
('Premium Cotton T-Shirt', 'clothes', 'Soft breathable t-shirt for daily wear.', 29.99, 120, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'),
('Slim Fit Denim Jacket', 'clothes', 'Modern denim jacket with slim silhouette.', 89.00, 45, 'https://images.unsplash.com/photo-1544441893-675973e31985?w=800'),
('Casual Chino Pants', 'clothes', 'Stretch chino pants with tailored cut.', 54.50, 70, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800'),
('Wireless Noise-Canceling Headphones', 'electronics', 'Immersive audio with 30-hour battery life.', 199.99, 35, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'),
('4K Smart Monitor 27"', 'electronics', 'Ultra HD monitor with USB-C connectivity.', 329.00, 22, 'https://images.unsplash.com/photo-1527443224154-c4ac66050f47?w=800'),
('Compact Bluetooth Speaker', 'electronics', 'Portable speaker with deep bass and IPX7 rating.', 74.90, 80, 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800');
