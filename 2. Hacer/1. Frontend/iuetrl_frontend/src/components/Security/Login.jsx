
import React, { useState, useEffect } from 'react';
import { loginUser, checkAuthentication } from "../../services/Security/securityService";

import { useNavigate } from 'react-router-dom';

const Login = () => {
  console.log('Login component loaded');
  const [formData, setFormData] = useState({
    usuario: '',
    clave: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const user = await checkAuthentication();
      if (user) {
        navigate('/home'); 
      }
    };
    checkUser();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser(formData.usuario, formData.clave);
      //localStorage.setItem('token', user.data.token); 
      navigate('/home'); 
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleRegister = () => {
    navigate('/register');
  };  

  return (
    <div>
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="usuario" placeholder="Usuario" onChange={handleChange} required />
        <input type="password" name="clave" placeholder="Clave" onChange={handleChange} required />
        <button type="submit">Inicia Sesion aquí</button>
      </form>
      <p></p>
      <button type="button" onClick={handleRegister} className="register-button">
        Regístrate aquí
      </button>	  
    </div>
  );
};

export default Login;
