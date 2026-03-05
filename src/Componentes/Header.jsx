import { useState, useEffect } from 'react';
import './Style.css';

export default function NavBar({ Picture, cartCount, cartTotal, cartItems, wishlistCount, removeFromCart, updateQuantity, user, onSignInClick, onSignOut }) {
  const [showCart, setShowCart] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      <nav className={`nav-bar ${scrolled ? "nav-scrolled" : ""}`}>
        <div className="nav-container">
          <a href="#" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="logo-icon">
              <img className="App-logo" src={Picture} alt="MS Tech Logo" />
            </span>
            <b>MS Tech</b>
          </a>
        </div>

        {/* Desktop Nav Links */}
        <div className="list-continer">
          <ul className="click">
            <li className="list-card"><a className="red" href="#products">Products</a></li>
            <li className="list-card"><a className="red" href="#categories">Categories</a></li>
            <li className="list-card"><a className="red" href="#deals">Deals</a></li>
            <li className="list-card"><a className="red" href="#footer">About</a></li>
          </ul>
        </div>

        <div className="nav-actions">
          {/* Auth */}
          {user ? (
            <div className="nav-user-area">
              <div className="nav-user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <span className="nav-user-name">{user.name}</span>
              <button className="nav-signout-btn" onClick={onSignOut}>Sign Out</button>
            </div>
          ) : (
            <button className="nav-signin-btn" onClick={onSignInClick}>Sign In</button>
          )}

          {/* Wishlist */}
          <div className="nav-icon-btn" title="Wishlist">
            <span className="nav-emoji">❤️</span>
            {wishlistCount > 0 && <span className="nav-badge wishlist-badge">{wishlistCount}</span>}
          </div>

          {/* Cart */}
          <div className="nav-icon-btn cart-btn" title="Cart" onClick={() => setShowCart(!showCart)}>
            <span className="nav-emoji">🛒</span>
            {cartCount > 0 && <span className="nav-badge cart-badge">{cartCount}</span>}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
            <span className={`hamburger ${mobileMenu ? "open" : ""}`}>
              <span></span><span></span><span></span>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="mobile-nav-overlay" onClick={() => setMobileMenu(false)}>
          <div className="mobile-nav-menu" onClick={e => e.stopPropagation()}>
            <a href="#products" onClick={() => setMobileMenu(false)}>Products</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
            <a href="#deals" onClick={() => setMobileMenu(false)}>Deals</a>
            <a href="#footer" onClick={() => setMobileMenu(false)}>About</a>
            <div className="mobile-auth-area">
              {user ? (
                <button className="mobile-signout-btn" onClick={() => { onSignOut(); setMobileMenu(false); }}>Sign Out ({user.name})</button>
              ) : (
                <button className="mobile-signin-btn" onClick={() => { onSignInClick(); setMobileMenu(false); }}>Sign In</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-dropdown" onClick={(e) => e.stopPropagation()}>
            <div className="cart-dropdown-header">
              <h3>🛒 Shopping Cart</h3>
              <button className="cart-close-btn" onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-icon">🛒</span>
                <p>Your cart is empty</p>
                <span className="cart-empty-sub">Start adding products!</span>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <p className="cart-item-name">{item.name}</p>
                        <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                        <div className="cart-item-qty">
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                          <span className="qty-value">{item.quantity}</span>
                          <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                          <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-summary-row">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="cart-summary-row">
                    <span>Delivery</span>
                    <span className="free-delivery">FREE</span>
                  </div>
                  <div className="cart-divider"></div>
                  <div className="cart-total">
                    <span>Total ({cartCount} items)</span>
                    <span className="cart-total-price">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="checkout-btn">
                    <span>Checkout</span>
                    <span>→</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}