import React from 'react';
import VistaParticipantes from '../../components/Participante/VistaParticipantes';

const NuevoParticipante = () => {
  const handleExito = (participanteCreado) => {
    console.log('✅ Participante creado:', participanteCreado);
    alert('Participante registrado con éxito');
    // Aquí puedes redirigir si quieres
  };

  return (
    <VistaParticipantes
      modo="crear"
      datosIniciales={{}} // vacío para nuevo
      onSubmitExitoso={handleExito}
    />
  );
};

export default NuevoParticipante;
