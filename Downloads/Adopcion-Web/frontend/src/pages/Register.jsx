// frontend/src/pages/Register.jsx
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import './styles/register.css'; 
import fondoInicio from '../img/fondoinicio.jpg'; 

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  // 👇 ESTADOS PARA MANEJAR ERRORES
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  // 👆 ESTADOS PARA MANEJAR ERRORES
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    // --- LÓGICA DE VALIDACIÓN ---
    let formIsValid = true;
    const requiredMessage = 'El campo es obligatorio';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Validar Nombre
    if (name.trim() === '') {
        setNameError(requiredMessage);
        formIsValid = false;
    } else { setNameError(''); }

    // Validar Email
    if (email.trim() === '') {
        setEmailError(requiredMessage);
        formIsValid = false;
    } else if (!emailRegex.test(email)) {
        setEmailError('Ingrese un formato de correo válido.');
        formIsValid = false;
    } else { setEmailError(''); }

    // Validar Contraseña
    if (password.trim() === '') {
        setPasswordError(requiredMessage);
        formIsValid = false;
    } else if (password.length < 6) { 
        setPasswordError('La contraseña debe tener al menos 6 caracteres.');
        formIsValid = false;
    } else { setPasswordError(''); }
    
    if (!formIsValid) {
        return;
    }
    // --- FIN LÓGICA DE VALIDACIÓN ---

    try{
      await API.post('/auth/register', { name, email, password });
      alert('¡Registro exitoso! Ahora inicia sesión.');
      nav('/login');
    }catch(err){
      alert(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div 
      className="register-background"
      style={{ backgroundImage: `url(${fondoInicio})` }}
    >
      <div className="register-overlay"></div>
      
      <form onSubmit={submit} className="register-container">
        <h2>Registrarse</h2>
        
        {/* CAMPO NOMBRE */}
        <div className="form-group">
            <input 
              value={name} 
              onChange={e=>setName(e.target.value)} 
              placeholder="Nombre" 
              className={nameError ? 'input-error' : ''}
            />
            {nameError && <div className="error-message">{nameError}</div>}
        </div>
        
        {/* CAMPO EMAIL */}
        <div className="form-group">
            <input 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder="Email" 
              type="email" 
              className={emailError ? 'input-error' : ''}
            />
            {emailError && <div className="error-message">{emailError}</div>}
        </div>
        
        {/* CAMPO CONTRASEÑA */}
        <div className="form-group">
            <input 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              placeholder="Contraseña" 
              type="password" 
              className={passwordError ? 'input-error' : ''}
            />
            {passwordError && <div className="error-message">{passwordError}</div>}
        </div>
        
        <button type="submit" className="register-button">Crear Cuenta</button>
        <p className="login-link">
          ¿Ya tienes cuenta? <span onClick={() => nav('/login')}>Inicia sesión aquí</span>
        </p>
      </form>
    </div>
  );
}