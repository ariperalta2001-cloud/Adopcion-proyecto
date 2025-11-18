// frontend/src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RegisterMascota from './pages/RegisterMascota';
import Mascotas from './pages/Mascotas';
import Adoptantes from './pages/Adoptantes';
import RegisterAdoptante from './pages/RegisterAdoptante';

const Protected = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />

      <Route path="/app" element={<Protected><Dashboard/></Protected>}>
        <Route index element={<div style={{padding:20}}>Bienvenido</div>} />
      </Route>

      <Route path="/registrar-mascota" element={<Protected><RegisterMascota/></Protected>} />
      <Route path="/mascotas" element={<Protected><Mascotas/></Protected>} />
      <Route path="/adoptantes" element={<Protected><Adoptantes/></Protected>} />
      <Route path="/registrar-adoptante" element={<Protected><RegisterAdoptante/></Protected>} />
    </Routes>
  );
}

export default App;
