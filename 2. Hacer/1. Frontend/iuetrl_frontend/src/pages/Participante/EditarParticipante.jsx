import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getParticipanteId } from "../../services/Participante/participanteService.js";
import VistaParticipantes from "../../components/Participante/VistaParticipantes";

const EditarParticipante = () => {
  const { id } = useParams();
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarParticipante = async () => {
      try {
        const data = await getParticipanteId(id);
        console.log("📦 Participante que viene de la API:", data);
       
        const participante = Array.isArray(data) ? data[0] : data;
        setDatos(participante);
      } catch (error) {
        console.error("❌ Error al cargar participante:", error);
      } finally {
        setCargando(false);
      }
    };

    if (id) cargarParticipante();
  }, [id]);

  const handleExito = (actualizado) => {
    console.log("✅ Participante actualizado:", actualizado);
   
  };

  if (cargando) return <p>Cargando participante...</p>;
  if (!datos) return <p>No se encontró el participante.</p>;

  return (
    <VistaParticipantes
      modo="editar"
      datosIniciales={datos}
      onSubmitExitoso={handleExito}
    />
  );
};

export default EditarParticipante;
