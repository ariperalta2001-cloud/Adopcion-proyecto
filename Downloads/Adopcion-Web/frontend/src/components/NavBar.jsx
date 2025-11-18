// frontend/src/components/NavBar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './styles/navbar.css'; // Importamos el CSS específico de la barra

export default function NavBar(){
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    nav('/');
  };

  return (
    // Aplicamos la clase 'navbar'
    <nav className="navbar">
      {/* Lado Izquierdo: Título y Navegación Principal */}
      <div className="navbar-left">
        <div className="app-title">🐶 Adopciones App</div>
        <ul className="nav-links">
          <li><Link to="/app">Inicio</Link></li>
          <li><Link to="/mascotas">Mascotas</Link></li>
          <li><Link to="/adoptantes">Adoptantes</Link></li>
        </ul>
      </div>

      {/* Lado Derecho: Botones de Acción */}
      <div className="navbar-right">
        {/* Botón Registrar Mascota (similar al de la imagen) */}
        <button className="btn-register-nav" onClick={() => nav('/registrar-mascota')}>
          + Registrar Mascota
        </button>
        {/* Botón de Cerrar Sesión */}
        <button className="btn-logout" onClick={logout}>Cerrar sesión</button>
      </div>
    </nav>
  );
}