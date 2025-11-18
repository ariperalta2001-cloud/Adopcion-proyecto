// frontend/src/pages/Mascotas.jsx
import React, { useEffect, useState } from 'react';
import API from '../services/api';
import NavBar from '../components/NavBar';
import './styles/mascotas.css'; // Importamos el CSS de la página
import backgroundImage from '../img/cachorro.jpg'; // Importar la misma imagen de fondo

export default function Mascotas(){
  const [mascotas, setMascotas] = useState([]);

  useEffect(() => {
    fetchMascotas();
  }, []);

  const fetchMascotas = async () => {
    try{
      const res = await API.get('/mascotas');
      setMascotas(res.data);
    }catch(err){
      alert('Error al obtener mascotas');
    }
  };

  return (
    <>
      <NavBar />
      <div 
        className="mascotas-background" // Nueva clase para el fondo
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="mascotas-overlay"></div> {/* Overlay para oscurecer la imagen */}
        
        <div className="mascotas-container">
          <h2 className="mascotas-title">Mascotas Disponibles para Adopción</h2>
          
          <div className="mascotas-grid">
            {mascotas.map(m => (
              <div key={m._id} className="mascota-card">
                {m.imagenUrl && (
                  <img 
                    src={`http://localhost:5000${m.imagenUrl}`} 
                    alt={m.nombre} 
                    className="mascota-image" // Clase para la imagen
                  />
                )}
                <div className="mascota-details">
                  <h3>{m.nombre}</h3>
                  <p className="mascota-type">{m.tipo}</p> {/* Clase para el tipo de mascota */}
                  <p>{m.descripcion}</p>
                  <p><strong>Fecha:</strong> {new Date(m.fecha).toLocaleDateString()}</p>
                  <p><strong>Contacto:</strong> {m.contactoEmail}</p>
                  <p><small>Registrado en: {new Date(m.createdAt).toLocaleDateString()}</small></p>
                  <button className="contact-button">✉️ Contactar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}