import React from 'react';
import { useNavigate } from 'react-router-dom';

const Admin = ({ isAuthenticated, onLogout }) => {
  const navigate = useNavigate();

  // Redirigir si no está autenticado
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>🛠️ Panel Administrativo</h1>
        <button onClick={onLogout} className="logout-btn">
          Cerrar Sesión
        </button>
      </div>
      
      <div className="admin-stats">
        <div className="stat-card">
          <h3>📦 Total Productos</h3>
          <p>20 productos activos</p>
        </div>
        <div className="stat-card">
          <h3>👥 Usuarios Registrados</h3>
          <p>150 usuarios</p>
        </div>
        <div className="stat-card">
          <h3>💰 Ventas del Mes</h3>
          <p>$15,230</p>
        </div>
      </div>
      
      <div className="admin-actions">
        <h2>Acciones Rápidas</h2>
        <div className="action-buttons">
          <button className="action-btn">Agregar Producto</button>
          <button className="action-btn">Ver Pedidos</button>
          <button className="action-btn">Gestionar Usuarios</button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
