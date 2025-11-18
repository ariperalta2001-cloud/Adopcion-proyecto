// frontend/src/pages/RegisterAdoptante.jsx (VERSIÓN FINAL Y LIMPIA)
import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import './styles/registrarAdoptante.css'; 
import backgroundImage from '../img/cachorro.jpg'; 

function RegisterAdoptante() {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [cedula, setCedula] = useState('');
  const [email, setEmail] = useState('');
  const [tipoMascota, setTipoMascota] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [queOfreces, setQueOfreces] = useState('');

  // Estados para errores
  const [nombreCompletoError, setNombreCompletoError] = useState('');
  const [cedulaError, setCedulaError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [tipoMascotaError, setTipoMascotaError] = useState('');
  const [descripcionError, setDescripcionError] = useState('');
  const [queOfrecesError, setQueOfrecesError] = useState('');

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    // Validaciones simples
    let valid = true;
    if (!nombreCompleto) {
      setNombreCompletoError('El nombre completo es obligatorio');
      valid = false;
    } else setNombreCompletoError('');

    if (!cedula) {
      setCedulaError('La cédula es obligatoria');
      valid = false;
    } else setCedulaError('');

    if (!email) {
      setEmailError('El email es obligatorio');
      valid = false;
    } else setEmailError('');

    if (!tipoMascota) {
      setTipoMascotaError('Debe seleccionar un tipo de mascota');
      valid = false;
    } else setTipoMascotaError('');

    if (!descripcion) {
      setDescripcionError('La motivación es obligatoria');
      valid = false;
    } else setDescripcionError('');

    if (!queOfreces) {
      setQueOfrecesError('Debe indicar qué ofrece al adoptar');
      valid = false;
    } else setQueOfrecesError('');

    if (!valid) return;

    try {
      await API.post('/adoptantes', {
        nombreCompleto,
        cedula,
        email,
        tipoMascota,
        descripcion,
        queOfreces,
      });
      alert('Adoptante registrado correctamente');
      navigate('/adoptantes');
    } catch (err) {
      alert('Error al registrar adoptante');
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
          <h2>Registrar Adoptante</h2>
          
          {/* NOMBRE COMPLETO */}
          <div className="form-group">
            <label htmlFor="nombreCompleto">Nombre Completo</label>
            <input 
              id="nombreCompleto"
              value={nombreCompleto} 
              onChange={e => setNombreCompleto(e.target.value)} 
              placeholder="Nombre y Apellido" 
              className={nombreCompletoError ? 'input-error' : ''}
            />
            {nombreCompletoError && <div className="error-message">{nombreCompletoError}</div>} 
          </div>
          
          {/* CÉDULA */}
          <div className="form-group">
            <label htmlFor="cedula">Cédula</label>
            <input 
              id="cedula"
              value={cedula} 
              onChange={e => setCedula(e.target.value)} 
              placeholder="Número de Cédula" 
              className={cedulaError ? 'input-error' : ''}
            />
            {cedulaError && <div className="error-message">{cedulaError}</div>} 
          </div>
          
          {/* EMAIL DE CONTACTO */}
          <div className="form-group">
            <label htmlFor="email">Email de Contacto</label>
            <input 
              id="email"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="Email" 
              type="email" 
              className={emailError ? 'input-error' : ''}
            />
            {emailError && <div className="error-message">{emailError}</div>} 
          </div>
          
          {/* TIPO DE MASCOTA QUE DESEA */}
          <div className="form-group">
            <label htmlFor="tipoMascota">Tipo de Mascota que Desea</label>
            <select
              id="tipoMascota"
              value={tipoMascota}
              onChange={e => setTipoMascota(e.target.value)}
              className={tipoMascotaError ? 'input-error' : ''}
            >
              <option value="">Seleccione...</option>
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Otro">Otro</option>
            </select>
            {tipoMascotaError && <div className="error-message">{tipoMascotaError}</div>}
          </div>
          
          {/* MOTIVACIÓN (DESCRIPCIÓN) */}
          <div className="form-group">
            <label htmlFor="descripcion">Motivación (Descripción)</label>
            <textarea 
              id="descripcion"
              value={descripcion} 
              onChange={e => setDescripcion(e.target.value)} 
              placeholder="Cuéntanos por qué quieres adoptar" 
              rows="3"
              className={descripcionError ? 'input-error' : ''}
            ></textarea>
            {descripcionError && <div className="error-message">{descripcionError}</div>}
          </div>

          {/* QUÉ OFRECES */}
          <div className="form-group">
            <label htmlFor="queOfreces">¿Qué Ofreces al Adoptar?</label>
            <textarea 
              id="queOfreces"
              value={queOfreces} 
              onChange={e => setQueOfreces(e.target.value)} 
              placeholder="Describe el hogar y cuidado que brindarás" 
              rows="3"
              className={queOfrecesError ? 'input-error' : ''}
            ></textarea>
            {queOfrecesError && <div className="error-message">{queOfrecesError}</div>}
          </div>
          
          <button type="submit" className="submit-button">Registrar Adoptante</button>
        </form>
      </div>
    </>
  );
}

export default RegisterAdoptante;
