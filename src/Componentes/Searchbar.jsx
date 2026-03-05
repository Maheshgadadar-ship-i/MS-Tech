export default function Tech({ user, brands, searchTerm, onSearchChange, selectedBrand, onBrandChange, sortBy, onSortChange }) {
  return (
    <div>
      <div className="search-bar">
        <div className="search">
          <h1 id="username">
            {user
              ? <>Hi <span className="user-name-display">{user.name}</span>, Welcome to <span className="highlight-text">MS Tech</span></>
              : <>Welcome to <span className="highlight-text">MS Tech</span></>
            }
          </h1>
          <p className="search-tagline">
            {user
              ? 'Discover premium electronics from world-class brands'
              : 'Sign in to start shopping premium electronics'}
          </p>

          {/* Search Input */}
          <div className="search-container">
            <span className="search-input-icon">🔍</span>
            <input
              type="text"
              name="search"
              id="search-item"
              placeholder="Search products by name or brand..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchTerm && (
              <button className="search-clear-btn" onClick={() => onSearchChange("")}>✕</button>
            )}
          </div>

          {/* Filters Row */}
          <div className="filters-row">
            {/* Brand Filter */}
            <div className="filter-group">
              <label className="filter-label">Brand</label>
              <select
                className="filter-select"
                value={selectedBrand}
                onChange={(e) => onBrandChange(e.target.value)}
              >
                <option value="All">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="filter-group">
              <label className="filter-label">Sort By</label>
              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rating</option>
                <option value="name-az">Name: A → Z</option>
                <option value="name-za">Name: Z → A</option>
              </select>
            </div>

            {/* Quick Brand Buttons */}
            <div className="brand-chips">
              <button
                className={`brand-chip ${selectedBrand === "All" ? "active" : ""}`}
                onClick={() => onBrandChange("All")}
              >
                All
              </button>
              {brands.map((brand) => (
                <button
                  key={brand}
                  className={`brand-chip ${selectedBrand === brand ? "active" : ""}`}
                  onClick={() => onBrandChange(brand)}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}