import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import './styles/registrarMascota.css'; 
import backgroundImage from '../img/cachorro.jpg'; 

export default function RegisterMascota(){
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('');
  const [raza, setRaza] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [edad, setEdad] = useState('');
  const [contactoEmail, setContactoEmail] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagenFile, setImagenFile] = useState(null); 
  
  // 👇 ESTADOS DE ERROR PARA CADA CAMPO REQUERIDO
  const [nombreError, setNombreError] = useState('');
  const [tipoError, setTipoError] = useState('');
  const [contactoEmailError, setContactoEmailError] = useState('');
  const [descripcionError, setDescripcionError] = useState('');
  // 👆 ESTADOS DE ERROR

  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    
    // 1. VALIDACIÓN
    let formIsValid = true;
    const requiredMessage = 'Error: Este campo es obligatorio.';

    // Nombre
    if (nombre.trim() === '') {
        setNombreError(requiredMessage);
        formIsValid = false;
    } else {
        setNombreError('');
    }

    // Tipo
    if (tipo === '') {
        setTipoError(requiredMessage);
        formIsValid = false;
    } else {
        setTipoError('');
    }

    // Email de Contacto (incluye validación de formato básico)
    // Usamos una expresión regular simple para verificar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (contactoEmail.trim() === '') {
        setContactoEmailError(requiredMessage);
        formIsValid = false;
    } else if (!emailRegex.test(contactoEmail)) {
        setContactoEmailError('Error: Ingrese un formato de correo válido.');
        formIsValid = false;
    } else {
        setContactoEmailError('');
    }

    // Descripción
    if (descripcion.trim() === '') {
        setDescripcionError(requiredMessage);
        formIsValid = false;
    } else {
        setDescripcionError('');
    }

    if (!formIsValid) {
        // Detener el envío si hay errores
        return; 
    }

    // 2. Si la validación pasa, crear FormData
    const formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('tipo', tipo);
    formData.append('raza', raza);
    formData.append('fechaNacimiento', fechaNacimiento);
    formData.append('edad', edad);
    formData.append('contactoEmail', contactoEmail);
    formData.append('descripcion', descripcion);
    
    if (imagenFile) {
      formData.append('imagen', imagenFile);
    }

    try{
      await API.post('/mascotas', formData, {
        headers: {
          'Content-Type': 'multipart/form-data' 
        }
      });

      alert('Mascota registrada exitosamente con imagen.');
      nav('/mascotas');
    }catch(err){
      alert(err.response?.data?.message || 'Error al registrar mascota. Verifica la configuración del backend para la subida de archivos.');
    }
  };

  return (
    <>
      <NavBar />
      <div 
        className="form-background"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="form-overlay"></div>
        
        <form onSubmit={submit} className="form-container">
          <h2>Registrar Nueva Mascota</h2>
          
          {/* NOMBRE */}
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input 
              id="nombre"
              value={nombre} 
              onChange={e => setNombre(e.target.value)} 
              placeholder="Nombre de la mascota" 
              className={nombreError ? 'input-error' : ''} // APLICA CLASE DE ERROR
            />
            {nombreError && <div className="error-message">{nombreError}</div>} {/* MUESTRA MENSAJE */}
          </div>
          
          {/* TIPO */}
          <div className="form-group">
            <label htmlFor="tipo">Tipo de Mascota</label>
            <select
              id="tipo"
              value={tipo}
              onChange={e => setTipo(e.target.value)}
              className={tipoError ? 'input-error' : ''} // APLICA CLASE DE ERROR
            >
              <option value="">Seleccione...</option>
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Otro">Otro</option>
            </select>
            {tipoError && <div className="error-message">{tipoError}</div>} {/* MUESTRA MENSAJE */}
          </div>
          
          {/* RAZA */}
          <div className="form-group">
            <label htmlFor="raza">Raza</label>
            <input 
              id="raza"
              value={raza} 
              onChange={e => setRaza(e.target.value)} 
              placeholder="Ej: Golden Retriever, Siamés" 
            />
          </div>
          
          {/* FECHA NACIMIENTO */}
          <div className="form-group">
            <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
            <input 
              id="fechaNacimiento"
              value={fechaNacimiento} 
              onChange={e => setFechaNacimiento(e.target.value)} 
              type="date" 
            />
          </div>

          {/* EDAD */}
          <div className="form-group">
            <label htmlFor="edad">Edad (Ej: '2 años')</label>
            <input 
              id="edad"
              value={edad} 
              onChange={e => setEdad(e.target.value)} 
              placeholder="Ej: 2 años, 6 meses" 
            />
          </div>
          
          {/* EMAIL CONTACTO */}
          <div className="form-group">
            <label htmlFor="contactoEmail">Email de Contacto</label>
            <input 
              id="contactoEmail"
              value={contactoEmail} 
              onChange={e => setContactoEmail(e.target.value)} 
              placeholder="Email del contacto de la mascota" 
              type="email" 
              className={contactoEmailError ? 'input-error' : ''} // APLICA CLASE DE ERROR
            />
            {contactoEmailError && <div className="error-message">{contactoEmailError}</div>} {/* MUESTRA MENSAJE */}
          </div>
          
          {/* DESCRIPCIÓN */}
          <div className="form-group">
            <label htmlFor="descripcion">Descripción</label>
            <textarea 
              id="descripcion"
              value={descripcion} 
              onChange={e => setDescripcion(e.target.value)} 
              placeholder="Describe la personalidad y características de la mascota" 
              rows="4"
              className={descripcionError ? 'input-error' : ''} // APLICA CLASE DE ERROR
            ></textarea>
            {descripcionError && <div className="error-message">{descripcionError}</div>} {/* MUESTRA MENSAJE */}
          </div>
          
          {/* IMAGEN */}
          <div className="form-group">
            <label htmlFor="imagen">Foto de la Mascota</label>
            <input 
              id="imagen"
              type="file" 
              accept="image/*"
              onChange={e => setImagenFile(e.target.files[0])} 
            />
          </div>
          
          <button type="submit" className="submit-button">Registrar Mascota</button>
        </form>
      </div>
    </>
  );
}