import React, { useState } from "react";
import { getOrganizacionEmpresa } from "../../services/Organizacion/organizacionservice";
import OrganizacionCard from "../../components/Organizacion/OrganizacionCard";
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaArrowLeft } from 'react-icons/fa';

const OrganizacionBuscar = () => {
  const [empresa, setEmpresa] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje(""); 
    setIsLoading(true);

    try {
      const data = await getOrganizacionEmpresa(empresa.trim());
      if (data.length === 0) {
        setMensaje("No se encontraron organizaciones con ese nombre.");
        setResultados([]);
      } else {
        setResultados(data);
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setMensaje("No se encontraron organizaciones con ese nombre.");
      } else {
        setMensaje("Ocurrió un error al buscar la organización.");
        console.error(error);
      }
      setResultados([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0 fw-normal text-gray-800">Buscar organización</h2>
          <button
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => navigate('/organizaciones')}
          >
            <FaArrowLeft className="me-1" /> Volver
          </button>
        </div>

        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <form onSubmit={handleBuscar}>
            <div className="mb-3">
              <label htmlFor="empresa" className="form-label fw-medium text-gray-700">
                Nombre o coincidencias de la empresa
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control border-end-0"
                  id="empresa"
                  placeholder="Ingrese el nombre de la empresa o similitudes"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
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
              {resultados.map((org) => (
                <div key={org._id} className="mb-3">
                  <OrganizacionCard organizacion={org} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                <FaSearch size={40} className="text-muted" />
              </div>
              <p className="text-muted">Ingresa un nombre de empresa para comenzar la búsqueda</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizacionBuscar;