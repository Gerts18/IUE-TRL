// src/components/Participante/ListaParticipantes.jsx

import React, { useEffect, useState } from 'react';
import { getParticipantes } from "../../services/Participante/participanteService.js";
import { useNavigate } from 'react-router-dom';
import EliminarParticipante from './EliminarParticipante';
import { FaEdit, FaTrash } from 'react-icons/fa';

const ListaParticipantes = () => {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const obtenerParticipantes = async () => {
      try {
        const data = await getParticipantes();
        setParticipantes(data);
      } catch (err) {
        console.error('Error al obtener participantes:', err);
      } finally {
        setLoading(false);
      }
    };
    obtenerParticipantes();
  }, []);

  const handleEditar = (id) => {
    navigate(`/participantes/editar/${id}`);
  };

  const handleEliminar = async (id) => {
    navigate(`/eliminar-participante/${id}`);
  };

  return (
    <div className="border rounded-3 border-dark-subtle shadow-sm p-3 bg-white">
      <h3 className="mb-3 fw-normal text-gray-800">Lista de Participantes</h3>

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      ) : participantes.length === 0 ? (
        <div className="alert alert-warning text-center mb-0">
          No hay participantes activos en el sistema.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover border-top border-dark-subtle">
            <thead className="bg-light">
              <tr>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Nombre</th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Identificación</th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Correo</th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Teléfono</th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Institución</th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Especialidad</th>
                <th className="fw-medium text-gray-700 text-center" style={{ width: '120px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {participantes.map((p) => (
                <tr key={p._id} className="border-top border-dark-subtle">
                  <td className="text-gray-700 border-end border-dark-subtle">
                    {p.nombres} {p.apellidos}
                  </td>
                  <td className="text-gray-700 border-end border-dark-subtle">{p.identificacion}</td>
                  <td className="text-gray-700 border-end border-dark-subtle">{p.correo}</td>
                  <td className="text-gray-700 border-end border-dark-subtle">{p.telefono}</td>
                  <td className="text-gray-700 border-end border-dark-subtle">{p.institucion}</td>
                  <td className="text-gray-700 border-end border-dark-subtle">{p.especialidad}</td>
                  <td>
                    <div className="d-flex flex-column gap-2 align-items-center">
                      <button
                        className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center w-100"
                        onClick={() => handleEditar(p._id)}
                      >
                        <FaEdit className="me-1" size={12} />
                        <span>Editar</span>
                      </button>
                      <button 
                        className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center w-100"
                        onClick={() => handleEliminar(p._id)}
                      >
                        <FaTrash className="me-1" size={12} />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ListaParticipantes;