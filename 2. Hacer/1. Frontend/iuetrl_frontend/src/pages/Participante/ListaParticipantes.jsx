// src/components/Participante/ListaParticipantes.jsx

import React, { useEffect, useState } from 'react';
import { getParticipantes } from "../../services/Participante/participanteService.js";
import { useNavigate } from 'react-router-dom';
import EliminarParticipante from './EliminarParticipante';
import { FaEdit, FaTrash } from 'react-icons/fa';

import axios from 'axios';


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

  /* ─────────────── Handlers de opciones ─────────────── */
  const handleEditar = (id) => {
    navigate(`/participantes/editar/${id}`);
     console.log('Editar participante', id);
  };

 const handleEliminar = async (id) => {
  // 1. Confirmación nativa del navegador
  const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este participante?");

  if (!confirmar) return; // Si cancela, salir

  // 2. Llamar a la función que desactiva (activo = false)
  const resultado = await EliminarParticipante(id);

  // 3. Mostrar alerta de resultado
  if (resultado.success) {
    window.alert("✅ Participante eliminado correctamente");
     window.location.reload();
  } else {
    window.alert("❌ Ocurrió un error al eliminar el participante");
  }
};
 
  return (
    <div className="container mt-5">
      <h2 className="mb-4 fw-semibold text-center">
        📋 Lista de Participantes Activos
      </h2>

      {loading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: '150px' }}
        >
          <div
            className="spinner-border text-primary"
            role="status"
            style={{ width: '3rem', height: '3rem' }}
          >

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
=======
                <tr key={p._id}>
                  <td>{p.nombres} {p.apellidos}</td>
                  <td>{p.identificacion}</td>
                  <td>{p.correo}</td>
                  <td>{p.telefono}</td>
                  <td>{p.institucion}</td>
                  <td>{p.especialidad}</td>
                  <td className="text-center">
                    {/* Botón editar */}
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      title="Editar"
                      onClick={() => handleEditar(p._id)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>
                    {/* Botón eliminar */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      title="Eliminar"
                      onClick={() => handleEliminar(p._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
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
