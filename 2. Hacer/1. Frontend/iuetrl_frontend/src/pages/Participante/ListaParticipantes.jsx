// src/components/Participante/ListaParticipantes.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import EliminarParticipante from './EliminarParticipante';


const ListaParticipantes = () => {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* ─────────────── Obtener datos ─────────────── */
  useEffect(() => {
    const obtenerParticipantes = async () => {
      try {
        const res = await axios.get('http://localhost:8067/getParticipantes');
        setParticipantes(res.data);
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
        <div className="alert alert-warning text-center">
          No hay participantes activos en el sistema.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle shadow-sm">
            <thead className="table-dark text-center">
              <tr>
                <th>Nombre</th>
                <th>Identificación</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Institución</th>
                <th>Especialidad</th>
                <th>Opciones</th> {/* Nueva columna */}
              </tr>
            </thead>
            <tbody>
              {participantes.map((p) => (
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
