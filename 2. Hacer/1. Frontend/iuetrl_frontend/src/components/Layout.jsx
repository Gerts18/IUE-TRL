//import React from 'react';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { checkAuthorization } from "../services/Security/securityService";

const Layout = ({ children, title = "Panel de Administración TRL" }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      //console.log(token);
      if (token == null) {
        navigate('/login');
      }
      else{
        const user = await checkAuthorization(token);
        if (user != null) {
          navigate('/home'); 
        }        
      }
    };
    checkUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleHome = () => {
    navigate('/home');
  };

  return (
    <>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <div className='container-fluid'>
          <span className='navbar-brand d-flex align-items-center'>
            <img
              src="/apple-touch-icon.png"
              alt="Logo empresa"
              style={{ height: '40px', marginRight: '12px' }}
            />
            {title}
          </span>
          <div className='d-flex ms-auto'>
            <button 
              type='button' 
              onClick={handleHome} 
              className='btn btn-outline-light me-2'
            >
              <i className='fas fa-home'></i> Inicio
            </button>
            <button 
              type='button' 
              onClick={handleLogout} 
              className='btn btn-outline-light'
            >
              <i className='fas fa-sign-out-alt'></i> Cerrar sesión
            </button>
          </div>
        </div>
      </nav>

      <div className='main-container'>
        {children}
      </div>
    </>
  );
};

export default Layout;