
// src/pages/Participante/EliminarParticipantePage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ParticipanteCard from "../../components/Participante/ParticipanteCard.jsx";
import {
  getParticipanteId,
  deleteParticipante,
} from "../../services/Participante/participanteService.js";

const EliminarParticipantePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [participante, setParticipante] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);

  // ─────── Obtener el participante ───────
  useEffect(() => {
    const fetchParticipante = async () => {
      try {
        const data = await getParticipanteId(id);
        const participanteObtenido = Array.isArray(data) ? data[0] : data;
        setParticipante(participanteObtenido);
        console.log("✅ Participante recibido:", participanteObtenido);
      } catch (error) {
        console.error("❌ Error al obtener el participante:", error);
        setMensaje("No se pudo obtener el participante.");
      } finally {
        setCargando(false);
      }
    };

    fetchParticipante();
  }, [id]);

  // ─────── Eliminar participante ───────
  const handleDelete = async () => {
    try {
      await deleteParticipante(id); // ya lanza error si falla
      setMensaje("✅ Participante eliminado correctamente.");
      setTimeout(() => navigate("/participantes"), 2000);
    } catch (error) {
      console.error("❌ Error al eliminar el participante:", error);
      setMensaje("❌ Error al eliminar el participante.");
    }
  };

  // ─────── UI ───────
  return (
    <div className="container mt-4">
      <h2>Confirmar eliminación de un participante</h2>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      {cargando ? (
        <p>Cargando datos del participante…</p>
      ) : participante ? (
        <>
          <ParticipanteCard participante={participante} />

          <div className="mt-3">
            <button className="btn btn-danger me-2" onClick={handleDelete}>
              Confirmar Eliminación
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/participantes")}
            >
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <div className="alert alert-warning">Participante no encontrado.</div>
      )}
    </div>
  );
};

export default EliminarParticipantePage;

