// frontend/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api'; 
import './styles/login.css'; 
import backgroundImage from '../img/fondoinicio.jpg'; // Usando la imagen del fondo

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // 👇 ESTADOS DE ERROR
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  // 👆 ESTADOS DE ERROR

  const nav = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // 1. VALIDACIÓN
    let formIsValid = true;
    const requiredMessage = 'Error: Este campo es obligatorio.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Para validar formato de email

    // Validar Email
    if (email.trim() === '') {
      setEmailError(requiredMessage);
      formIsValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError('Error: Ingrese un formato de correo válido.');
      formIsValid = false;
    } else {
      setEmailError('');
    }

    // Validar Contraseña
    if (password.trim() === '') {
      setPasswordError(requiredMessage);
      formIsValid = false;
    } else {
      setPasswordError('');
    }

    if (!formIsValid) {
      return; 
    }
    // 2. FIN DE VALIDACIÓN

    try {
      const response = await API.post('/auth/login', { email, password });
      
      // Manejar el token o la sesión (asumiendo que devuelve un token)
      localStorage.setItem('token', response.data.token);
      alert('Inicio de sesión exitoso!');
      nav('/app'); // Redirigir al dashboard o página principal logueada
    } catch (err) {
      // Manejo de errores de credenciales (backend)
      const backendError = err.response?.data?.message || 'Error de servidor. Intente más tarde.';
      alert(backendError);
    }
  };

  return (
    <div 
      className="login-background"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="login-overlay"></div>
      
      <form onSubmit={handleLogin} className="login-container">
        <h2>Iniciar Sesión</h2>
        
        {/* CAMPO EMAIL */}
        <div className="form-group">
            <input 
                type="email" 
                placeholder="Email"
                value={email}
                onChange={e => {
                    setEmail(e.target.value);
                    setEmailError(''); // Limpiar error al escribir
                }}
                className={emailError ? 'input-error' : ''} // Aplicar clase
            />
            {emailError && <div className="error-message">{emailError}</div>} {/* Mostrar mensaje */}
        </div>

        {/* CAMPO CONTRASEÑA */}
        <div className="form-group">
            <input 
                type="password" 
                placeholder="Contraseña"
                value={password}
                onChange={e => {
                    setPassword(e.target.value);
                    setPasswordError(''); // Limpiar error al escribir
                }}
                className={passwordError ? 'input-error' : ''} // Aplicar clase
            />
            {passwordError && <div className="error-message">{passwordError}</div>} {/* Mostrar mensaje */}
        </div>

        <button type="submit" className="login-button">Iniciar Sesión</button>
        
        <p className="register-link">
          ¿No tienes cuenta? <span onClick={() => nav('/register')}>Regístrate aquí</span>
        </p>
      </form>
    </div>
  );
}