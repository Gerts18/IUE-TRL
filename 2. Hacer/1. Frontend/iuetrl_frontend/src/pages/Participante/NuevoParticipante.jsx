import React from 'react';
import Layout from "../../components/Layout";
import VistaParticipantes from '../../components/Participante/VistaParticipantes';

const NuevoParticipante = () => {
  const handleExito = (participanteCreado) => {
    console.log('✅ Participante creado:', participanteCreado);
    alert('Participante registrado con éxito');
    // Aquí puedes redirigir si quieres
  };

  return (
    <Layout title="-IUETRL-">
      <div className="container mt-4">
        <h2>Registrar Nuevo Participante</h2>
        <VistaParticipantes
          modo="crear"
          datosIniciales={{}} // vacío para nuevo
          onSubmitExitoso={handleExito}
        />
      </div>
    </Layout>
  );
};

export default NuevoParticipante;
