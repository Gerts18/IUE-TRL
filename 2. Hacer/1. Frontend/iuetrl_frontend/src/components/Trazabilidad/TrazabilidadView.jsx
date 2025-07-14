import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Layout from "../Layout";
import { 
  getTrazabilidades, 
  deletetrazabilidad, 
  activateTrazabilidad 
} from '../../services/Trazabilidad/trazabilidadService';
import TrazabilidadCard from './TrazabilidadCard';
import './TrazabilidadView.css';

const TrazabilidadView = () => {
  const navigate = useNavigate();
  const [trazabilidades, setTrazabilidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar trazabilidades al montar el componente
  useEffect(() => {
    cargarTrazabilidades();
  }, []);

  const cargarTrazabilidades = async () => {
    try {
      setLoading(true);
      const data = await getTrazabilidades();
      setTrazabilidades(data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las trazabilidades');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas desactivar esta trazabilidad?')) {
      try {
        await deletetrazabilidad(id);
        await cargarTrazabilidades();
        alert('Trazabilidad desactivada correctamente');
      } catch (err) {
        alert('Error al desactivar la trazabilidad');
        console.error('Error:', err);
      }
    }
  };

  const handleActivar = async (id) => {
    try {
      await activateTrazabilidad(id);
      await cargarTrazabilidades();
      alert('Trazabilidad activada correctamente');
    } catch (err) {
      alert('Error al activar la trazabilidad');
      console.error('Error:', err);
    }
  };

  const handleEditar = (id) => {
    navigate(`/editar-trazabilidad/${id}`);
  };

  const irARegistrar = () => {
    navigate('/registrar-trazabilidad');
  };


  if (loading) return <div className="loading">Cargando trazabilidades...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <Layout title="IUETRL-Gestión de Trazabilidades">
      <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
        <div className="w-100" style={{ maxWidth: '1200px' }}>
          {/* Título */}
          <h2 className="text-center mb-3 fw-bold">Gestión de Trazabilidades</h2>

          {/* Botones de acciones */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
            <button 
              onClick={irARegistrar} 
              className="btn btn-success px-4 py-2 fw-medium"
            >
              Registrar nueva trazabilidad
            </button>

          </div>

          {/* Estadísticas */}
          <div className="bg-white rounded-3 shadow-sm p-3 mb-4">
            <div className="d-flex flex-wrap justify-content-around text-center">
              <div className="p-2">
                <h5 className="mb-1">{trazabilidades.length}</h5>
                <small className="text-muted">Total</small>
              </div>
              <div className="p-2">
                <h5 className="mb-1 text-success">{trazabilidades.filter(t => t.activo).length}</h5>
                <small className="text-muted">Activas</small>
              </div>
              <div className="p-2">
                <h5 className="mb-1 text-danger">{trazabilidades.filter(t => !t.activo).length}</h5>
                <small className="text-muted">Inactivas</small>
              </div>
            </div>
          </div>

          {/* Lista de trazabilidades */}
          <div className="bg-white rounded-3 shadow-sm p-3">
            {trazabilidades.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-muted">No hay trazabilidades registradas</p>
              </div>
            ) : (
              <div className="trazabilidades-grid">
                {trazabilidades.map((trazabilidad) => (
                  <TrazabilidadCard
                    key={trazabilidad._id}
                    trazabilidad={trazabilidad}
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                    onActivar={handleActivar}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrazabilidadView;