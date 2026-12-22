import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Category.css';

const categoryList = [
  'All',
  'Wallet',
  "Women's Shoes",
  "Men's Shoe",
  'Premium Sunglass',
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

const Category = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://https://ecommercereviewbackend.vercel.app//products')
      .then((res) => {
        setAllProducts(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching products:', error);
        setLoading(false);
      });
  }, []);

const productList = Array.isArray(allProducts) ? allProducts : [];

const filteredProducts =
  selectedCategory === 'All'
    ? productList
    : productList.filter((item) => {
        const itemCat = normalizeText(item.category);
        const target = normalizeText(selectedCategory);
        return itemCat === target;
      });



  return (
    <div className="shop-page">
      <h2 className="page-heading">Shop by Category</h2>

      <div className="category-tabs">
        {categoryList.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="status-msg">Loading {selectedCategory}...</p>
      ) : filteredProducts.length === 0 ? (
        <p className="status-msg">No products found in "{selectedCategory}".</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((item) => (
            <div key={item._id} className="product-card">
              <div className="product-img-box">
                {item.offerPercentage && (
                  <span className="offer-badge">{item.offerPercentage}% OFF</span>
                )}
                <img src={item.image} alt={item.name} />
              </div>

              <div className="product-details">
                <span className="product-category-tag">{item.category}</span>
                <h3 className="product-title">{item.name}</h3>

                {item.ratings > 0 && (
                  <div className="product-rating">
                    ★ {item.ratings} <span>({item.ratingUsers || 0})</span>
                  </div>
                )}

                <div className="price-row">
                  <span className="discounted-price">
                    ₹{item.discountedPrice || item.price}
                  </span>
                  {item.discountedPrice && (
                    <span className="original-price">₹{item.price}</span>
                  )}
                </div>

                <button
                  className="add-cart-btn"
                  onClick={() => addToCart && addToCart(item)}
                  disabled={item.stock === '0' || item.stock === 'Out of Stock'}
                >
                  {item.stock === '0' || item.stock === 'Out of Stock'
                    ? 'Out of Stock'
                    : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
