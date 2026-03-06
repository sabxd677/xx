import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { createOrder, getCategories, getProducts } from './api'

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [orderStatus, setOrderStatus] = useState('')
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false)
  const [checkoutForm, setCheckoutForm] = useState({
    customerName: '',
    email: '',
    address: '',
  })

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true)
      setError('')
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          getProducts(),
          getCategories(),
        ])
        setProducts(productsResponse.products ?? [])
        setCategories(categoriesResponse.categories ?? [])
      } catch {
        setError('Unable to load products. Make sure the API is running.')
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialData()
  }, [])

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return products
    }
    return products.filter((product) => product.category === activeCategory)
  }, [activeCategory, products])

  const cartQuantity = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  )

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  )

  const addToCart = (product) => {
    setOrderStatus('')
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id)
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...currentCart,
        {
          id: product.id,
          name: product.name,
          price: Number(product.price),
          quantity: 1,
        },
      ]
    })
    setIsCartOpen(true)
  }

  const updateCartQuantity = (productId, nextQuantity) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: nextQuantity } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const submitOrder = async (event) => {
    event.preventDefault()
    if (cart.length === 0) {
      return
    }

    setOrderStatus('')
    setIsSubmittingOrder(true)
    try {
      const payload = {
        ...checkoutForm,
        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      }
      const response = await createOrder(payload)
      setOrderStatus(
        `Order #${response.orderId} confirmed. Total: $${Number(
          response.totalAmount
        ).toFixed(2)}`
      )
      setCart([])
      setCheckoutForm({ customerName: '', email: '', address: '' })
      setIsCheckoutOpen(false)
      setIsCartOpen(false)

      const refreshedProducts = await getProducts()
      setProducts(refreshedProducts.products ?? [])
    } catch (submitError) {
      setOrderStatus(
        submitError.message || 'Checkout failed. Please try again.'
      )
    } finally {
      setIsSubmittingOrder(false)
    }
  }

  const formatPrice = (value) => `$${Number(value).toFixed(2)}`

  return (
    <div className="shop-page">
      <header className="topbar">
        <div>
          <p className="topbar__eyebrow">Next-generation retail</p>
          <h1>UrbanCart Store</h1>
          <p className="topbar__subtitle">
            Professional eCommerce experience for curated clothes and premium
            electronics.
          </p>
        </div>
        <button className="cart-button" onClick={() => setIsCartOpen(true)}>
          Cart ({cartQuantity})
        </button>
      </header>

      <section className="filter-row">
        <button
          className={activeCategory === 'all' ? 'chip chip--active' : 'chip'}
          onClick={() => setActiveCategory('all')}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? 'chip chip--active' : 'chip'
            }
            onClick={() => setActiveCategory(category)}
          >
            {category[0].toUpperCase() + category.slice(1)}
          </button>
        ))}
      </section>

      {error && <div className="alert alert--error">{error}</div>}
      {orderStatus && <div className="alert alert--success">{orderStatus}</div>}

      {isLoading ? (
        <p className="loading-state">Loading products...</p>
      ) : (
        <main className="product-grid">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card">
              <img src={product.image_url} alt={product.name} />
              <div className="product-card__content">
                <p className="product-card__category">{product.category}</p>
                <h2>{product.name}</h2>
                <p className="product-card__description">{product.description}</p>
                <div className="product-card__footer">
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={Number(product.stock) < 1}
                  >
                    {Number(product.stock) < 1 ? 'Out of stock' : 'Add to cart'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </main>
      )}

      {isCartOpen && (
        <aside className="cart-panel">
          <div className="cart-panel__header">
            <h3>Shopping Cart</h3>
            <button
              className="icon-button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty-state">Your cart is empty.</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((item) => (
                  <li key={item.id}>
                    <div>
                      <p>{item.name}</p>
                      <small>{formatPrice(item.price)}</small>
                    </div>
                    <div className="qty-control">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-panel__footer">
                <p>Total: {formatPrice(cartTotal)}</p>
                <button onClick={() => setIsCheckoutOpen(true)}>
                  Proceed to checkout
                </button>
              </div>
            </>
          )}
        </aside>
      )}

      {isCheckoutOpen && (
        <div className="checkout-modal">
          <form className="checkout-form" onSubmit={submitOrder}>
            <div className="checkout-form__header">
              <h3>Checkout</h3>
              <button
                type="button"
                className="icon-button"
                onClick={() => setIsCheckoutOpen(false)}
                aria-label="Close checkout"
              >
                ×
              </button>
            </div>

            <label>
              Full Name
              <input
                required
                value={checkoutForm.customerName}
                onChange={(event) =>
                  setCheckoutForm((current) => ({
                    ...current,
                    customerName: event.target.value,
                  }))
                }
              />
            </label>

            <label>
              Email
              <input
                required
                type="email"
                value={checkoutForm.email}
                onChange={(event) =>
                  setCheckoutForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
              />
            </label>

            <label>
              Address
              <textarea
                required
                rows={4}
                value={checkoutForm.address}
                onChange={(event) =>
                  setCheckoutForm((current) => ({
                    ...current,
                    address: event.target.value,
                  }))
                }
              />
            </label>

            <button disabled={isSubmittingOrder} type="submit">
              {isSubmittingOrder
                ? 'Placing order...'
                : `Place order (${formatPrice(cartTotal)})`}
            </button>
          </form>
        </div>
      )}

      {(isCartOpen || isCheckoutOpen) && (
        <div
          className="backdrop"
          onClick={() => {
            setIsCartOpen(false)
            setIsCheckoutOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default App
