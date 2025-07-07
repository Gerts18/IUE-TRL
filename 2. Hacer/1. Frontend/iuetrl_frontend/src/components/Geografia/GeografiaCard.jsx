import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const GeografiaCard = ({ geografia }) => {
  if (!geografia) return null;

  return (
    <div className="card mb-3">
      <div className="card-header">
        <h5>{geografia.pais}</h5>
        <small className="text-muted">Información geográfica</small>
      </div>
      <div className="card-body">
        <p>
          <strong>País:</strong> {geografia.pais}
        </p>
        <p>
          <strong>Estado:</strong> {geografia.estado}
        </p>
        <p>
          <strong>Ciudad:</strong> {geografia.ciudad}
        </p>
        <p>
          <strong>Región:</strong> {geografia.region}
        </p>
      </div>
    </div>
  );
};

export default GeografiaCard;
