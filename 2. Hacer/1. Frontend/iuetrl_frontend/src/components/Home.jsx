
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

import { Tab, Nav, Container, Row, Col } from 'react-bootstrap';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';

const Tab1 = () => <div>Pestaña 1: Información de la primera pestaña</div>;
const Tab2 = () => <div>Pestaña 2: Información de la segunda pestaña</div>;
const Tab3 = () => <div>Pestaña 3: Información de la tercera pestaña</div>;

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div>
      <h2>Bienvenido a la página principal</h2>
	  
		<p></p>
		
	  <h2>TRL</h2>

      <p></p>
	  
      <button type="button" onClick={handleLogout} className="register-button">
        Cierra Sesion aquí
      </button>	 
    </div>
  );
};

export default Home;
