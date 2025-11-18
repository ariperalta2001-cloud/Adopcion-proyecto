// frontend/src/pages/Dashboard.jsx
import React from 'react';
import NavBar from '../components/NavBar';
import { useNavigate } from 'react-router-dom';
import './styles/home.css'; 
// 👇 1. IMPORTAR la imagen. Vite/Webpack la procesará.
import backgroundImage from "../img/cachorro.jpg";

export default function Dashboard(){
  const nav = useNavigate();
  return (
    <>
      <NavBar />
      {/* 👇 2. APLICAR la imagen importada como fondo inline */}
      <div 
        className="home-container"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Este div es el cuadro central oscuro de la imagen */}
        <div className="hero-content">
          <h1>¡Encuentra un hogar para mascotas!</h1>
          <p>Registra mascotas en adopción o encuentra tu compañero ideal.</p>
          
          {/* Botones */}
          <div className="home-buttons">
            {/* ... Tus botones ... */}
            <button className="btn-register" onClick={() => nav('/registrar-mascota')}>
              + Registrar Mascota
            </button>
            <button className="btn-view" onClick={() => nav('/mascotas')}>
              🔍 Ver Mascotas
            </button>
          </div>
        </div>
      </div>
    </>
  );
}