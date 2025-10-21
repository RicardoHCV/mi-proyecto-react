import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
        setError(null);
      } catch (err) {
        setError('Error al cargar el producto');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="loading">🔄 Cargando producto...</div>;
  }

  if (error) {
    return <div className="error">❌ {error}</div>;
  }

  if (!product) {
    return <div className="error">Producto no encontrado</div>;
  }

  return (
    <div className="product-detail">
      <Link to="/productos" className="back-link">← Volver a productos</Link>
      
      <div className="product-detail-content">
        <div className="product-detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="product-detail-info">
          <h1>{product.title}</h1>
          <div className="product-category">{product.category}</div>
          <div className="product-price">${product.price}</div>
          <div className="product-rating">
            ⭐ {product.rating?.rate} ({product.rating?.count} reseñas)
          </div>
          
          <p className="product-description">{product.description}</p>
          
          <button 
            className="add-to-cart-btn large"
            onClick={() => onAddToCart({
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.image
            })}
          >
            Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;