import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const ParticipanteCard = ({ participante }) => {
  if (!participante) return null;

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">{participante.nombres} {participante.apellidos}</h5>
        <small className="text-light">{participante.tipousuario || "Tipo de usuario no especificado"}</small>
      </div>
      <div className="card-body">
        <p><strong>Identificación:</strong> {participante.identificacion}</p>
        <p><strong>Usuario:</strong> {participante.usuario}</p>
        <p><strong>Correo:</strong> {participante.correo}</p>
        <p><strong>Teléfono:</strong> {participante.telefono}</p>
        <p><strong>Institución:</strong> {participante.institucion}</p>
        <p><strong>Especialidad:</strong> {participante.especialidad}</p>
        <p><strong>Empresa:</strong> {participante.empresa}</p>
      </div>
    </div>
  );
};

export default ParticipanteCard;
