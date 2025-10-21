import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const ProductList = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();

  // Leer parámetros de la URL al cargar
  useEffect(() => {
    const categoryFromURL = searchParams.get('category');
    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
    }
  }, [searchParams]);

  // Cargar productos desde la API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setError(null);
      } catch (err) {
        setError('Error al cargar los productos');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtrar productos cuando cambia searchTerm o selectedCategory
  useEffect(() => {
    let filtered = products;

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product =>
        product.category === selectedCategory
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  // Actualizar URL cuando cambia la categoría
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // Obtener categorías únicas
  const categories = ['all', ...new Set(products.map(product => product.category))];

  // Traducir categorías para mostrar
  const getCategoryDisplayName = (category) => {
    const categoryNames = {
      'all': 'Todas las categorías',
      'electronics': 'Electrónicos',
      'men\'s clothing': 'Ropa Hombre',
      'women\'s clothing': 'Ropa Mujer',
      'jewelery': 'Joyería'
    };
    return categoryNames[category] || category;
  };

  // Mostrar estado de carga
  if (loading) {
    return (
      <div>
        <h1>Productos Disponibles</h1>
        <div className="loading">🔄 Cargando productos...</div>
      </div>
    );
  }

  // Mostrar error
  if (error) {
    return (
      <div>
        <h1>Productos Disponibles</h1>
        <div className="error">❌ {error}</div>
      </div>
    );
  }

  // Mostrar productos
  return (
    <div>
      <h1>
        {selectedCategory !== 'all' 
          ? `Productos de ${getCategoryDisplayName(selectedCategory)}` 
          : 'Productos Disponibles'
        } ({filteredProducts.length})
      </h1>
      
      {/* Filtros y búsqueda */}
      <div className="filters-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="category-filters">
          <label>Filtrar por categoría:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {getCategoryDisplayName(category)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-products">
            No se encontraron productos con los filtros aplicados.
          </div>
        ) : (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="product-img"
                />
              </div>
              <Link to={`/producto/${product.id}`} className="product-name">
                {product.title}
              </Link>
              <div className="product-price">${product.price}</div>
              <div className="product-category">{getCategoryDisplayName(product.category)}</div>
              <button 
                className="add-to-cart-btn"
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
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;
