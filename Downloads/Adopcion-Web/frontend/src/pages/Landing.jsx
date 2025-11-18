// frontend/src/pages/Landing.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/landing.css'; // Importamos el CSS específico
// 👇 Importar la imagen de fondo desde la carpeta 'img'
import fondoInicio from '../img/fondoinicio.jpg'; // O .png, según sea el formato de tu imagen

export default function Landing(){
  const nav = useNavigate();
  return (
    // Aplicamos la imagen de fondo directamente aquí
    <div 
      className="landing-page" 
      style={{ backgroundImage: `url(${fondoInicio})` }}
    >
      
      {/* Tarjeta de Iniciar sesión */}
      <div className="landing-card">
        <span className="card-icon">🐶</span> {/* Icono de perro */}
        <h2>Iniciar sesión</h2>
        <p>Si ya eres un usuario registrado, accede a tu cuenta aquí.</p>
        <button className="login-button" onClick={() => nav('/login')}>Ir a Login</button>
      </div>

      {/* Tarjeta de Registrarse */}
      <div className="landing-card">
        <span className="card-icon">🐱</span> {/* Icono de gato */}
        <h2>Registrarse</h2>
        <p>Crea una cuenta nueva para empezar a gestionar adopciones.</p>
        <button className="register-button" onClick={() => nav('/register')}>Ir a Registro</button>
      </div>
      
    </div>
  );
}