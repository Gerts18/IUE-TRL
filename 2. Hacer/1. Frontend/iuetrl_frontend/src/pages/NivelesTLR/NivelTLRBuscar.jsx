import React, { useState } from "react";
import Layout from "../../components/Layout";
import { getNivelesTLR } from "../../services/NivelesTLR/nivelesTLRService";
import NivelTLRCard from "../../components/NivelesTLR/NivelTLRCard";
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaArrowLeft } from 'react-icons/fa';

const NivelTLRBuscar = () => {
  const [nivel, setNivel] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje(""); 
    setIsLoading(true);

    try {
      const data = await getNivelesTLR();
      const filtrados = data.filter(item => 
        item.nivel.toLowerCase().includes(nivel.trim().toLowerCase()) ||
        item.tipoNivel.toLowerCase().includes(nivel.trim().toLowerCase()) ||
        item.tipoEntorno.toLowerCase().includes(nivel.trim().toLowerCase())
      );
      
      if (filtrados.length === 0) {
        setMensaje("No se encontraron niveles TLR con ese criterio.");
        setResultados([]);
      } else {
        setResultados(filtrados);
      }
    } catch (error) {
      setMensaje("Ocurrió un error al buscar los niveles TLR.");
      console.error(error);
      setResultados([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout title="-IUETRL-">
      <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
        <div className="w-100" style={{ maxWidth: '800px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0 fw-normal text-gray-800">Buscar nivel TLR</h2>
            <button
              className="btn btn-outline-secondary d-flex align-items-center"
              onClick={() => navigate('/niveles-tlr')}
            >
              <FaArrowLeft className="me-1" /> Volver
            </button>
          </div>

          <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
            <form onSubmit={handleBuscar}>
              <div className="mb-3">
                <label htmlFor="nivel" className="form-label fw-medium text-gray-700">
                  Nivel, tipo de nivel o tipo de entorno
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control border-end-0"
                    id="nivel"
                    placeholder="Ingrese el nivel TLR, tipo de nivel o entorno"
                    value={nivel}
                    onChange={(e) => setNivel(e.target.value)}
                    required
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary d-flex align-items-center"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    ) : (
                      <FaSearch className="me-2" />
                    )}
                    Buscar
                  </button>
                </div>
              </div>
            </form>
          </div>

          {mensaje && (
            <div className="alert alert-info rounded-3 shadow-sm mb-4">
              {mensaje}
            </div>
          )}

          <div className="bg-white rounded-3 shadow-sm p-4">
            <h3 className="mb-3 fw-normal text-gray-800">Resultados de búsqueda</h3>
            
            {resultados.length > 0 ? (
              <div className="mt-3">
                {resultados.map((nivel) => (
                  <div key={nivel._id} className="mb-3">
                    <NivelTLRCard nivelTLR={nivel} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                  <FaSearch size={40} className="text-muted" />
                </div>
                <p className="text-muted">Ingresa un criterio de búsqueda para comenzar</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NivelTLRBuscar;
