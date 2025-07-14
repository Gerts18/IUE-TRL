import React, { useState, useEffect } from 'react';
import Layout from './Layout';
import { useNavigate } from 'react-router-dom';

import { checkAuthorization } from "../services/Security/securityService";

import { getOrganizacionesTotal } from '../services/Organizacion/organizacionservice';
import { getNivelesTotal } from '../services/NivelesTLR/nivelesTLRService';
import { getGeografiasTotal } from '../services/Geografia/geografiaService';
import { getInvestigacionTotal } from '../services/Investigacion/investigacionService';
import { getParticipantesTotal } from '../services/Participante/participanteService';
import { getTrazabilidadesTotal } from '../services/Trazabilidad/trazabilidadService';
import '../App.css';

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [totals, setTotals] = useState({
    organizaciones: 0,
    participantes: 0,
    geografia: 0,
    investigacion: 0,
    niveles: 0, 
    trazabilidades: 0
  });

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

  const navigateTo = (path) => {
    navigate(path);
  };

  const fetchTotals = async () => {
    try {
      setLoading(true);

      const [
        orgTotal, 
        partTotal, 
        geoTotal, 
        invTotal, 
        nivTotal,
        traTotal
      ] = await Promise.all([
        getOrganizacionesTotal(),
        getParticipantesTotal(),
        getGeografiasTotal(),
        getInvestigacionTotal(),
        getNivelesTotal(),
        getTrazabilidadesTotal()
      ]);

      setTotals({
        organizaciones: orgTotal,
        participantes: partTotal,
        geografia: geoTotal,
        investigacion: invTotal,
        niveles: nivTotal,
        trazabilidades: traTotal,
      });

    } catch (error) {
      console.error('Error obteniendo datos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTotals();
  }, []);

  const handleOrganizacion = () => {
    navigate('/organizaciones');
  };

  const handleParticipante = () => {
    navigate('/participantes');
  };

  const handleGeografia = () => {
    navigate('/geografias');
  };

  const handleInvestigacion = () => {
    navigate('/investigacion');
  };

  const handleNiveles = () => {
    navigate('/niveles-tlr');
  };

  const handleReportes = () => {
    navigate('/reportes');
  };

  const handleTrazabilidad = () => {
    navigate('/trazabilidad');
  };

  return (
    <Layout title="Panel de Administración TRL - Inicio"> 
      <div className="container-fluid ">
        <h2 className='text-center mb-4'>Administración de la Investigación.</h2>

        {loading ? (
          <div className="loading-container text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-2">Cargando datos...</p>
          </div>
        ) : (
          <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4'>
            {/* Tarjeta para Trazabilidad */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-dark text-white'>
                  <h5 className='card-title'>
                    <i className='fas fa-route'></i> Trazabilidad
                  </h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.trazabilidades}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleTrazabilidad} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                      type='button'
                      onClick={() => navigateTo('/registrar-trazabilidad')}
                      className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Organizaciones */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-primary text-white'>
                  <h5 className='card-title'><i className='fas fa-users'></i> Organizaciones</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.organizaciones}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleOrganizacion} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                    type='button'
                    onClick={() => navigateTo('/registrar-organizacion')}
                    className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Participantes */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-success text-white'>
                  <h5 className='card-title'><i className='fas fa-user-friends'></i> Participantes</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.participantes}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleParticipante} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                    type='button'
                    onClick={() => navigateTo('/participantes/nuevo')}
                    className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Geografía */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-info text-white'>
                  <h5 className='card-title'><i className='fas fa-globe-americas'></i> Geografía</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.geografia}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleGeografia} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                    type='button'
                    onClick={() => navigateTo('/geografia/registrar-geografia')}
                    className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Investigación */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-warning text-dark'>
                  <h5 className='card-title'><i className='fas fa-flask'></i> Investigación</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.investigacion}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleInvestigacion} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                    type='button'
                    onClick={() => navigateTo('/registrar-investigacion')}
                    className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Niveles TLR */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-danger text-white'>
                  <h5 className='card-title'><i className='fas fa-chart-line'></i> Niveles TLR</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>{totals.niveles}</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleNiveles} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-list'></i> Listar
                    </button>
                    <button
                    type='button'
                    onClick={() => navigateTo('/registrar-nivel-tlr')}
                    className='btn btn-sm btn-success action-btn'
                    >
                      <i className='fas fa-plus'></i> Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta para Reportes */}
            <div className='col'>
              <div className='dashboard-card card text-center shadow h-100'>
                <div className='card-header bg-secondary text-white'>
                  <h5 className='card-title'><i className='fas fa-chart-bar'></i> Reportes</h5>
                </div>
                <div className='card-body'>
                  <p className='display-6'>📊</p>
                  <div className='d-flex flex-wrap justify-content-center'>
                    <button 
                      type='button' 
                      onClick={handleReportes} 
                      className='btn btn-sm btn-primary action-btn'
                    >
                      <i className='fas fa-boxes'></i> Inventario
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>  
  );
};

export default Home;