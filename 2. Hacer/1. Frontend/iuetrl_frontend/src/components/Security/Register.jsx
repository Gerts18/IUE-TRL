
import React, { useState } from 'react';
import { registerUser } from "../../services/Security/securityService";

import { useNavigate } from 'react-router-dom';

const Register = () => {
  console.log('Register component loaded');
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    identificacion: '',	
    usuario: '',
    clave: '',
    correo: '',
    telefono: '',
	tipousuario: '',
	institucion: '',
	especialidad: '',
	empresa: '',
	activo: true
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      navigate('/login'); 
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleLogin = () => {
    navigate('/login');
  };    

  return (
    <div>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="nombres" placeholder="Nombres" onChange={handleChange} required />
        <input type="text" name="apellidos" placeholder="Apellidos" onChange={handleChange} required />
        <input type="text" name="identificacion" placeholder="Identificación" onChange={handleChange} required />		
        <input type="text" name="usuario" placeholder="Usuario" onChange={handleChange} required />
        <input type="password" name="clave" placeholder="Clave" onChange={handleChange} required />
        <input type="email" name="correo" placeholder="Correo Electrónico" onChange={handleChange} required />		
        <input type="text" name="telefono" placeholder="Telefono" onChange={handleChange} required />
        <input type="text" name="tipousuario" placeholder="Tipo Usuario" onChange={handleChange} required />
        <input type="text" name="institucion" placeholder="Institucion" onChange={handleChange} required />
        <input type="text" name="especialidad" placeholder="Especialidad" onChange={handleChange} required />		
        <input type="text" name="empresa" placeholder="Empresa" onChange={handleChange} required />
        <button type="submit">Registrate Aqui</button>
      </form>
      <p></p>
      <button type="button" onClick={handleLogin} className="register-button">
        Autenticate Aqui
      </button>	 	  
    </div>
  );
};

export default Register;
