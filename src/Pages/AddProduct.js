import React, { useState } from 'react';
import axios from 'axios';
import './AddProduct.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
const AddProduct = () => {
  const [product, setProduct] = useState({
    name: sessionStorage.getItem('name') || '',
    category: sessionStorage.getItem('category') || '',
    price: sessionStorage.getItem('price') || '',
    discountedPrice: sessionStorage.getItem('discountedPrice') || '',
    offerPercentage: sessionStorage.getItem('offerPercentage') || '',
    ratings: sessionStorage.getItem('ratings') || '',
    ratingUsers: sessionStorage.getItem('ratingUsers') || '',
    image: sessionStorage.getItem('image') || '',
    description: sessionStorage.getItem('description') || '',
    stock: sessionStorage.getItem('stock') || ''
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };
  const handleSubmit = async () => {
    try {
      const payload = {
        ...product,
        ratings: Number(product.ratings) || 0,
        ratingUsers: Number(product.ratingUsers) || 0
      };

      const res = await axios.post('http://https://ecommercereviewbackend.vercel.app//addProducts', payload);

      if (res.data.success) {
        alert('Product Added Successfully!');
        Object.keys(product).forEach((key) => sessionStorage.removeItem(key));
        setProduct({
          name: '',
          category: '',
          price: '',
          discountedPrice: '',
          offerPercentage: '',
          ratings: '',
          ratingUsers: '',
          image: '',
          description: '',
          stock: ''
        });
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product!');
    }
  };

  return (
    <div className="addProductContainer">
      <div className="textField">
        <TextField
          onChange={handleChange}
          name="name"
          value={product.name}
          label="Product Name"
        />
        <TextField
          onChange={handleChange}
          name="category"
          value={product.category}
          label="Category"
        />
        <TextField
          onChange={handleChange}
          name="price"
          value={product.price}
          label="Price"
        />
        <TextField
          onChange={handleChange}
          name="discountedPrice"
          value={product.discountedPrice}
          label="Discounted Price"
        />
        <TextField
          onChange={handleChange}
          name="offerPercentage"
          value={product.offerPercentage}
          label="Offer Percentage"
        />
      </div>

      <div className="textField">
        <TextField
          onChange={handleChange}
          name="ratings"
          value={product.ratings}
          label="Ratings"
        />
        <TextField
          onChange={handleChange}
          name="ratingUsers"
          value={product.ratingUsers}
          label="Rating Users"
        />
        <TextField
          onChange={handleChange}
          name="image"
          value={product.image}
          label="Image URL"
        />
        <TextField
          onChange={handleChange}
          name="description"
          value={product.description}
          label="Description"
        />
        <TextField
          onChange={handleChange}
          name="stock"
          value={product.stock}
          label="Stock"
        />
      </div>

      <div className="buttonTextField">
        <Button variant="contained" onClick={handleSubmit}>
          Add Product
        </Button>
      </div>
    </div>
  );
};

export default AddProduct;
