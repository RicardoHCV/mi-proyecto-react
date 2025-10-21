import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Autenticación básica (en una app real esto iría al backend)
    if (username === 'admin' && password === '1234') {
      onLogin(true);
      navigate('/admin');
      setError('');
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>🔐 Iniciar Sesión</h2>
        <p>Para acceder al área administrativa</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu usuario"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="login-submit-btn">
            Ingresar
          </button>
        </form>
        
        <div className="login-hint">
          <p><strong>Credenciales de prueba:</strong></p>
          <p>Usuario: <code>admin</code></p>
          <p>Contraseña: <code>1234</code></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
