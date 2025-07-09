import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const NivelTLRCard = ({ nivelTLR }) => {
  if (!nivelTLR) return null;

  return (
    <div className="card mb-3">
      <div className="card-header">
        <h5>{nivelTLR.nivel}</h5>
        <small className="text-muted">{nivelTLR.tipoNivel}</small>
      </div>
      <div className="card-body">
        <p><strong>Descripción:</strong> {nivelTLR.descripcion}</p>
        <p><strong>Tipo de Entorno:</strong> 
          <span className="badge bg-info ms-2">{nivelTLR.tipoEntorno}</span>
        </p>
        <p><strong>Tipo de Nivel:</strong> 
          <span className="badge bg-secondary ms-2">{nivelTLR.tipoNivel}</span>
        </p>
        <p><strong>Estado:</strong> 
          <span className={`badge ms-2 ${nivelTLR.activo ? 'bg-success' : 'bg-danger'}`}>
            {nivelTLR.activo ? 'Activo' : 'Inactivo'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default NivelTLRCard;
