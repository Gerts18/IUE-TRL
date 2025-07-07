import React, { useState } from 'react';
import { getParticipanteNombre } from "../../services/Participante/participanteService.js";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import ParticipantesCard from "../../components/Participante/ParticipanteCard.jsx";

const BuscarNombre = () => {
  const [nombre, setNombre] = useState('');
  const [participantes, setParticipantes] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje(""); 
    setIsLoading(true);
    setParticipantes([]);

    try {
      const data = await getParticipanteNombre(nombre.trim());
      if (data.length === 0) {
        setMensaje("No se encontró ningún participante con ese nombre.");
      } else {
        setParticipantes(data);
      }
    } catch (error) {
      console.error("Error al obtener participantes:", error);
      setMensaje("Ocurrió un error al buscar el participante.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        
        {/* Encabezado */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0 fw-normal text-gray-800">Buscar participante</h2>
          <button
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => navigate('/participantes')}
          >
            <FaArrowLeft className="me-1" /> Volver
          </button>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <form onSubmit={handleBuscar}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-medium text-gray-700">
                Nombre o coincidencias del participante
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control border-end-0"
                  id="nombre"
                  placeholder="Ingrese el nombre del participante"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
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

        {/* Mensaje */}
        {mensaje && (
          <div className="alert alert-info rounded-3 shadow-sm mb-4 text-center">
            {mensaje}
          </div>
        )}

        {/* Resultados */}
        <div className="bg-white rounded-3 shadow-sm p-4">
          <h3 className="mb-3 fw-normal text-gray-800">Resultados de búsqueda</h3>

          {participantes.length > 0 ? (
            <div className="mt-3">
              {participantes
                .filter(p => p.activo === true)
                .map(participante => (
                  <div key={participante._id} className="mb-3">
                    <ParticipantesCard participante={participante} />
                  </div>
              ))}
            </div>
          ) : (
            !isLoading && nombre === "" && (
              <div className="text-center py-5">
                <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                  <FaSearch size={40} className="text-muted" />
                </div>
                <p className="text-muted">Ingresa un nombre para comenzar la búsqueda</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default BuscarNombre;
