// frontend/src/pages/Adoptantes.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';
import NavBar from '../components/NavBar';
import { useNavigate } from 'react-router-dom';
import './styles/adoptantes.css'; // Importamos el CSS de la página
import backgroundImage from '../img/cachorro.jpg'; // Importar la misma imagen de fondo

export default function Adoptantes(){
  const [adoptantes, setAdoptantes] = useState([]);
  const nav = useNavigate();

  useEffect(() => { fetchAdoptantes(); }, []);

  const fetchAdoptantes = async () => {
    try{
      const res = await API.get('/adoptantes');
      setAdoptantes(res.data);
    }catch(err){
      alert('Error al obtener adoptantes');
    }
  };

  return (
    <>
      <NavBar />
      <div 
        className="adoptantes-background" // Nueva clase para el fondo
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="adoptantes-overlay"></div> {/* Overlay para oscurecer la imagen */}
        
        <div className="adoptantes-container">
          <div className="adoptantes-header">
            <h2 className="adoptantes-title">Personas Interesadas en Adoptar</h2>
            <button 
              className="btn-nuevo-adoptante" 
              onClick={() => nav('/registrar-adoptante')}
            >
              + Nuevo Adoptante
            </button>
          </div>
          
          <div className="adoptantes-grid">
            {adoptantes.map(a => (
              <div key={a._id} className="adoptante-card">
                <div className="card-header">
                  <span className="adoptante-icon">👤</span>
                  <h3>{a.nombreCompleto}</h3>
                  <span className="tipo-mascota-tag">{a.tipoMascota}</span>
                </div>
                <div className="card-details">
                  <p><strong>Contacto:</strong> {a.email}</p>
                  <p><strong>Cédula:</strong> {a.cedula}</p>
                  <p><strong>Descripción:</strong> {a.descripcion}</p>
                  <p><strong>Ofrece:</strong> {a.queOfreces}</p>
                  <p><small>Registrado el: {new Date(a.createdAt).toLocaleDateString()}</small></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}