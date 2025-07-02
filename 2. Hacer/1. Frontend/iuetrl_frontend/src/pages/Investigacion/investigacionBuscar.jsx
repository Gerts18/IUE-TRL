import React, { useState, useEffect } from "react";
import { getInvestigacion } from "../../services/Investigacion/investigacionService";
import InvestigacionCard from "../../components/Investigacion/investigacionCard";
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaArrowLeft } from 'react-icons/fa';

const InvestigacionBuscar = () => {
  const [termino, setTermino] = useState("");
  const [todas, setTodas] = useState([]);
  const [filtradas, setFiltradas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarInvestigaciones = async () => {
      try {
        const data = await getInvestigacion();
        setTodas(data);
        setFiltradas(data); 
      } catch (error) {
        console.error("Error al obtener las investigaciones:", error);
      } finally {
        setIsLoading(false);
      }
    };

    cargarInvestigaciones();
  }, []);

  useEffect(() => {
    const filtro = termino.trim().toLowerCase();

    if (filtro === "") {
      setFiltradas(todas);
    } else {
      const resultados = todas.filter((inv) =>
        inv.titulo?.toLowerCase().includes(filtro) ||
        inv.proyecto?.toLowerCase().includes(filtro) ||
        inv.descripcion?.toLowerCase().includes(filtro)
      );
      setFiltradas(resultados);
    }
  }, [termino, todas]);

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0 fw-normal text-gray-800">Buscar Investigación</h2>
          <button
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => navigate('/investigacion')}
          >
            <FaArrowLeft className="me-1" /> Volver
          </button>
        </div>

        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <div className="mb-3">
            <label htmlFor="termino" className="form-label fw-medium text-gray-700">
              Título, Proyecto o Palabras Clave
            </label>
            <div className="input-group">
              <input
                type="text"
                className="form-control border-end-0"
                id="termino"
                placeholder="Escribe para buscar..."
                value={termino}
                onChange={(e) => setTermino(e.target.value)}
                disabled={isLoading}
              />
              <span className="input-group-text bg-white border-start-0">
                <FaSearch className="text-muted" />
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3 shadow-sm p-4">
          <h3 className="mb-3 fw-normal text-gray-800">Resultados</h3>

          {isLoading ? (
            <div className="text-center py-5">Cargando investigaciones...</div>
          ) : filtradas.length > 0 ? (
            <div className="mt-3">
              {filtradas.map((inv) => (
                <div key={inv._id} className="mb-3">
                  <InvestigacionCard investigacion={inv} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                <FaSearch size={40} className="text-muted" />
              </div>
              <p className="text-muted">No se encontraron investigaciones</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvestigacionBuscar;
