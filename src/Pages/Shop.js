import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import './Shop.css';

const defaultCategories = [
  'Wallet',
  "Women's Shoes",
  "Men's Shoe",
  'Premium Sunglass',
  'Shorts And 3/4ths',
  'Track Pants',
  'Sweatshirts',
  'Hoodies',
  'Formal Trousers'
];

const normalizeText = (str) =>
  (str || '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .trim();

const Shop = ({ addToCart, wishlist = [], toggleWishlist }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  const [catSearch, setCatSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sortBy, setSortBy] = useState('featured');
  const [showSize, setShowSize] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://https://ecommercereviewbackend.vercel.app//products')
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching products:', error);
        setLoading(false);
      });
  }, []);

  const handleDeleteProduct = (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    axios
      .delete(`http://https://ecommercereviewbackend.vercel.app//products/${id}`)
      .then(() => {
        setProducts((prev) => prev.filter((item) => item._id !== id));
      })
      .catch((error) => {
        console.error('Error deleting product:', error);
        alert(`Delete Error: ${error.response?.status || error.message}`);
      });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = products
    .filter((item) => {
      const itemPrice = Number(item.discountedPrice || item.price || 0);
      const cleanItemName = normalizeText(item.name);
      const cleanItemCat = normalizeText(item.category);
      const cleanSearch = normalizeText(searchQuery);

      const matchesSearch =
        cleanItemName.includes(cleanSearch) ||
        cleanItemCat.includes(cleanSearch);

           const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.some((cat) => {
          const cleanCat = normalizeText(cat);
          return cleanItemCat === cleanCat;
        });


      const matchesPrice = itemPrice <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      const priceA = Number(a.discountedPrice || a.price || 0);
      const priceB = Number(b.discountedPrice || b.price || 0);
      if (sortBy === 'low-to-high') return priceA - priceB;
      if (sortBy === 'high-to-low') return priceB - priceA;
      return 0;
    });

  const visibleCategories = defaultCategories.filter((cat) =>
    normalizeText(cat).includes(normalizeText(catSearch))
  );

  return (
    <div className="sz-shop-wrapper">
      <div className="sz-shop-container">
        <aside className="sz-sidebar">
          <h2 className="sz-filter-heading">FILTER</h2>
          <hr className="sz-divider" />

          <div className="sz-filter-section">
            <h4 className="sz-filter-subtitle">CATEGORIES</h4>
            <div className="sz-cat-search">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search categories"
                value={catSearch}
                onChange={(e) => setCatSearch(e.target.value)}
              />
            </div>

            <div className="sz-cat-list">
              {visibleCategories.map((cat) => (
                <label key={cat} className="sz-checkbox-item">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryChange(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <hr className="sz-divider" />

          <div className="sz-filter-section">
            <div
              className="sz-accordion-header"
              onClick={() => setShowSize(!showSize)}
            >
              <h4 className="sz-filter-subtitle" style={{ margin: 0 }}>SIZE</h4>
              <span className="sz-plus-icon">{showSize ? '−' : '+'}</span>
            </div>

            {showSize && (
              <div className="sz-size-filter-options">
                {['40', '41', '42', '43', '44', '45', 'S', 'M', 'L', 'XL'].map((sz) => (
                  <button
                    key={sz}
                    className={`sz-size-chip ${selectedSize === sz ? 'active' : ''}`}
                    onClick={() => setSelectedSize(selectedSize === sz ? '' : sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}
          </div>

          <hr className="sz-divider" />

          <div className="sz-filter-section">
            <h4 className="sz-filter-subtitle">PRICE</h4>
            <input
              type="range"
              min="0"
              max="20000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="sz-price-slider"
            />
            <p className="sz-price-range-text">
              ₹0.00 to ₹{maxPrice.toFixed(2)}
            </p>
          </div>
        </aside>

        <main className="sz-main-content">
          <div className="sz-topbar">
            <div className="sz-search-box">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="sz-search-btn">🔍</button>
            </div>

            <div className="sz-product-count">
              {filteredProducts.length} Products
            </div>

            <div className="sz-sort-box">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p className="sz-status">Loading products...</p>
          ) : filteredProducts.length === 0 ? (
            <p className="sz-status">No products match your filter.</p>
          ) : (
            <div className="sz-products-grid">
              {filteredProducts.map((item) => {
                const sizes =
                  item.sizes ||
                  (normalizeText(item.category).includes('shoe')
                    ? ['41', '42', '43', '44', '45']
                    : []);
                const isLiked = wishlist.some((w) => w._id === item._id);

                return (
                  <div key={item._id} className="sz-product-card">
                    <div className="sz-img-container">
                      <img src={item.image} alt={item.name} />

                      <button
                        onClick={() => handleDeleteProduct(item._id)}
                        title="Delete Product"
                        style={{
                          position: 'absolute',
                          top: '10px',
                          left: '10px',
                          width: '30px',
                          height: '30px',
                          borderRadius: '50%',
                          background: 'rgba(220, 38, 38, 0.85)',
                          color: '#fff',
                          border: 'none',
                          cursor: 'pointer',
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        🗑️
                      </button>

                      <button
                        className={`sz-wishlist-btn ${isLiked ? 'liked' : ''}`}
                        onClick={() => toggleWishlist && toggleWishlist(item)}
                        title="Add to Wishlist"
                      >
                        {isLiked ? '♥' : '♡'}
                      </button>
                    </div>

                    <div className="sz-card-body">
                      <h3 className="sz-prod-title" title={item.name}>
                        {item.name}
                      </h3>

                      <div className="sz-price-line">
                        <span className="sz-curr-price">
                          ₹{item.discountedPrice || item.price}
                        </span>
                        {item.discountedPrice && (
                          <span className="sz-old-price">₹{item.price}</span>
                        )}
                      </div>

                                           {sizes.length > 0 && (
                        <div className="sz-card-sizes">
                          {sizes.map((s, idx) => (
                            <span
                              key={s}
                              className={`sz-size-tag ${idx === 0 ? 'selected' : ''}`}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}

                      <button
                        className="sz-buy-btn"
                        onClick={() => addToCart && addToCart(item)}
                      >
                        🛒 Buy Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
