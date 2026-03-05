import NavBar from './Componentes/Header';
import Tech from './Componentes/Searchbar';
import ProductCard from './Componentes/MainContent';
import Footer from './Componentes/Footer';
import HeroBanner from './Componentes/HeroBanner';
import CategoryBar from './Componentes/CategoryBar';
import ScrollToTop from './Componentes/ScrollToTop';
import AuthModal from './Componentes/AuthModal';
import { ToastContainer } from './Componentes/Toast';
import logo from './assets/logo.png';
import Picture from './assets/ai-image.png';
import products from './data.js';

import './App.css';
import { useState, useCallback } from 'react';

function App() {
  // Get unique brands from products
  const allBrands = [...new Set(products.map(p => p.brand))];

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItem, setCartItem] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [wishlist, setWishlist] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('mstech_session');
    return saved ? JSON.parse(saved) : null;
  });
  const [showAuth, setShowAuth] = useState(false);

  // Auth handlers
  function handleSignIn(userData) {
    setUser(userData);
    setShowAuth(false);
    addToast(`Welcome, ${userData.name}! 🎉`, "success");
  }

  function handleSignOut() {
    setUser(null);
    setCartItem([]);
    setWishlist([]);
    localStorage.removeItem('mstech_session');
    addToast('Signed out successfully', 'info');
  }

  // Toast system
  const addToast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Add to cart (requires login)
  function addCart(product) {
    if (!user) {
      addToast('Please sign in to add items to cart', 'info');
      setShowAuth(true);
      return;
    }
    const existingItem = cartItem.find(item => item.id === product.id);
    if (existingItem) {
      setCartItem(cartItem.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      addToast(`${product.name} quantity updated!`, "cart");
    } else {
      setCartItem([...cartItem, { ...product, quantity: 1 }]);
      addToast(`${product.name} added to cart!`, "cart");
    }
  }

  // Remove from cart
  function removeFromCart(productId) {
    const item = cartItem.find(i => i.id === productId);
    setCartItem(cartItem.filter(item => item.id !== productId));
    if (item) addToast(`${item.name} removed from cart`, "remove");
  }

  // Update quantity
  function updateQuantity(productId, newQty) {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItem(cartItem.map(item =>
      item.id === productId ? { ...item, quantity: newQty } : item
    ));
  }

  // Cart calculations
  const itemCount = cartItem.reduce((total, item) => total + item.quantity, 0);
  const priceCount = cartItem.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Toggle wishlist
  function toggleWishlist(product) {
    if (wishlist.includes(product.id)) {
      setWishlist(wishlist.filter(id => id !== product.id));
      addToast(`Removed from wishlist`, "remove");
    } else {
      setWishlist([...wishlist, product.id]);
      addToast(`${product.name} added to wishlist!`, "wishlist");
    }
  }

  // Handle category change
  function handleCategoryChange(cat) {
    setSelectedCategory(cat);
    setSelectedBrand("All");
  }

  // Filter products by search term, brand AND category
  let filteredProducts = products.filter(product => {
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchBrand = selectedBrand === "All" || product.brand === selectedBrand;
    const matchCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchSearch && matchBrand && matchCategory;
  });

  // Sort products
  if (sortBy === "price-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "name-az") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "name-za") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.name.localeCompare(a.name));
  }

  // Deals section - products with biggest discounts
  const dealProducts = [...products]
    .filter(p => p.originalPrice > 0)
    .sort((a, b) => {
      const discA = ((a.originalPrice - a.price) / a.originalPrice) * 100;
      const discB = ((b.originalPrice - b.price) / b.originalPrice) * 100;
      return discB - discA;
    })
    .slice(0, 4);

  // Bestsellers
  const bestSellers = products.filter(p => p.isBestseller).slice(0, 4);

  // Wishlist count
  const wishlistCount = wishlist.length;

  return (
    <div className="app-container">
      <NavBar
        Picture={Picture}
        cartCount={itemCount}
        cartTotal={priceCount}
        cartItems={cartItem}
        wishlistCount={wishlistCount}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        user={user}
        onSignInClick={() => setShowAuth(true)}
        onSignOut={handleSignOut}
      />

      <HeroBanner />

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">{products.length}+</span>
          <span className="stat-label">Products</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{allBrands.length}+</span>
          <span className="stat-label">Brands</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Support</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">Free</span>
          <span className="stat-label">Delivery</span>
        </div>
      </section>

      <Tech
        user={user}
        brands={allBrands}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedBrand={selectedBrand}
        onBrandChange={setSelectedBrand}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* When searching: show results immediately below search bar */}
      {searchTerm.trim() ? (
        <section className="product-section search-results-section" id="products">
          <div className="section-header">
            <h2 className="section-title">🔍 Search Results</h2>
            <p className="results-count">
              Found {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for &quot;<span className="active-filter">{searchTerm}</span>&quot;
            </p>
          </div>
          <div className="product-slides">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((data) => (
                <ProductCard
                  key={data.id}
                  id={data.id}
                  image={data.image}
                  name={data.name}
                  price={data.price}
                  originalPrice={data.originalPrice}
                  discount={data.discount}
                  rating={data.rating}
                  isBestseller={data.isBestseller}
                  brand={data.brand}
                  category={data.category}
                  description={data.description}
                  isWishlist={wishlist.includes(data.id)}
                  onToggleWishlist={() => toggleWishlist(data)}
                  onAddToCart={() => addCart(data)}
                />
              ))
            ) : (
              <div className="no-results">
                <span className="no-results-icon">🔍</span>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
                <button className="reset-filters-btn" onClick={() => {
                  setSearchTerm("");
                  setSelectedBrand("All");
                  setSelectedCategory("All");
                  setSortBy("default");
                }}>
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          <CategoryBar
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />

          <section className="featured-section" id="deals">
            <div className="section-header">
              <h2 className="section-title">🏆 Bestsellers</h2>
              <p className="section-subtitle">Top-rated products loved by our customers</p>
            </div>
            <div className="featured-scroll">
              {bestSellers.map(data => (
                <ProductCard
                  key={data.id}
                  id={data.id}
                  image={data.image}
                  name={data.name}
                  price={data.price}
                  originalPrice={data.originalPrice}
                  discount={data.discount}
                  rating={data.rating}
                  isBestseller={data.isBestseller}
                  brand={data.brand}
                  category={data.category}
                  description={data.description}
                  isWishlist={wishlist.includes(data.id)}
                  onToggleWishlist={() => toggleWishlist(data)}
                  onAddToCart={() => addCart(data)}
                />
              ))}
            </div>
          </section>

          <section className="featured-section deals-section">
            <div className="section-header">
              <h2 className="section-title">🔥 Hot Deals</h2>
              <p className="section-subtitle">Biggest savings on premium electronics</p>
            </div>
            <div className="featured-scroll">
              {dealProducts.map(data => (
                <ProductCard
                  key={data.id}
                  id={data.id}
                  image={data.image}
                  name={data.name}
                  price={data.price}
                  originalPrice={data.originalPrice}
                  discount={data.discount}
                  rating={data.rating}
                  isBestseller={data.isBestseller}
                  brand={data.brand}
                  category={data.category}
                  description={data.description}
                  isWishlist={wishlist.includes(data.id)}
                  onToggleWishlist={() => toggleWishlist(data)}
                  onAddToCart={() => addCart(data)}
                />
              ))}
            </div>
          </section>

          <section className="product-section" id="products">
            <div className="section-header">
              <h2 className="section-title">🛍️ All Products</h2>
              <p className="section-subtitle">Browse our complete collection of premium electronics</p>
              <p className="results-count">
                Showing {filteredProducts.length} of {products.length} products
                {selectedCategory !== "All" && <span className="active-filter"> in {selectedCategory}</span>}
                {selectedBrand !== "All" && <span className="active-filter"> by {selectedBrand}</span>}
              </p>
            </div>
            <div className="product-slides">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((data) => (
                  <ProductCard
                    key={data.id}
                    id={data.id}
                    image={data.image}
                    name={data.name}
                    price={data.price}
                    originalPrice={data.originalPrice}
                    discount={data.discount}
                    rating={data.rating}
                    isBestseller={data.isBestseller}
                    brand={data.brand}
                    category={data.category}
                    description={data.description}
                    isWishlist={wishlist.includes(data.id)}
                    onToggleWishlist={() => toggleWishlist(data)}
                    onAddToCart={() => addCart(data)}
                  />
                ))
              ) : (
                <div className="no-results">
                  <span className="no-results-icon">🔍</span>
                  <h3>No products found</h3>
                  <p>Try adjusting your search or filters</p>
                  <button className="reset-filters-btn" onClick={() => {
                    setSearchTerm("");
                    setSelectedBrand("All");
                    setSelectedCategory("All");
                    setSortBy("default");
                  }}>
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <Footer logo={logo} />
      <ScrollToTop />
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onSignIn={handleSignIn}
        />
      )}
    </div>
  );
}

export default App;
