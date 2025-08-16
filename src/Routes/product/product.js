import { useParams, useNavigate } from 'react-router-dom';
import Products from '../listOfProducts';
import { useState } from 'react';
import Navbar from '../navbar/navbar';
import './product.css';
import CartList from '../cart/cartList';

const ProductPage = () => {
  const { id } = useParams();
  const product = Products.find(val => val.id === parseInt(id));
  const navigate = useNavigate();

  const [mainImage, setMainImage] = useState(product.img);
  const [activeThumbnail, setActiveThumbnail] = useState(0);
  const thumbnails = [product.img, product.img, product.img, product.img];

  const changeMainImage = (img, index) => {
    setMainImage(img);
    setActiveThumbnail(index);
  };

  const addToCart = () => {
    const exists = CartList.find(p => p.id === product.id);
    if (exists) {
      exists.quantity += 1;
    } else {
      CartList.push({ ...product, quantity: 1 });
    }
    navigate('/cart');
  };

  // Placeholder reviewData
  const reviewData = {
    rating: 4,
    reviewCount: 12,
    reviewText: "Excellent product, highly recommend!"
  };

  return (
    <>
      <Navbar />
      <div className="product-page">
        <div className="image-section">
          <div className="main-image-container">
            <img src={mainImage} alt={product.name} className="main-image" />
          </div>
          <div className="thumbnail-gallery">
            {thumbnails.map((thumb, index) => (
              <img
                key={index}
                src={thumb}
                alt={`Thumbnail ${index + 1}`}
                className={`thumbnail ${activeThumbnail === index ? 'active' : ''}`}
                onClick={() => changeMainImage(thumb, index)}
              />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1 className="product-title">{product.name}</h1>
          <div className="luxury-divider"></div>
          <div className="price">${product.price.toFixed(2)}</div>
          <p className="description">{product.description || "Premium quality product with exquisite craftsmanship."}</p>

          <div className="reviews">
            <div className="review-stars">
              {'★'.repeat(Math.floor(reviewData.rating))}
              {'☆'.repeat(5 - Math.floor(reviewData.rating))}
              <span> ({reviewData.reviewCount} reviews)</span>
            </div>
            <p className="review-text">"{reviewData.reviewText}"</p>
          </div>

          <button
            className="add-to-cart"
            onClick={() => {
              addToCart();
              console.log(`id is ${id}`);
            }}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductPage;
