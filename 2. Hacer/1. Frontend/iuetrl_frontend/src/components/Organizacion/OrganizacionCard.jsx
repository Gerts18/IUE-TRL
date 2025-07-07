
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const OrganizacionCard = ({ organizacion }) => {
  if (!organizacion) return null;

  return (
    <div className="card mb-3">
      <div className="card-header">
        <h5>{organizacion.empresa}</h5>
        <small className="text-muted">{organizacion.tipoempresa}</small>
      </div>
      <div className="card-body">
        <p><strong>Sede:</strong> {organizacion.sede}</p>
        <p><strong>Dirección sede:</strong> {organizacion.direccionsede}</p>
        <p><strong>Área:</strong> {organizacion.area}</p>
        <p><strong>NIT:</strong> {organizacion.nit}</p>
        <p><strong>Ciudad:</strong> {organizacion.ciudad}</p>
        <p><strong>Región:</strong> {organizacion.region}</p>
        <p><strong>Descripción tipo:</strong> {organizacion.descripciontipo}</p>
      </div>
    </div>
  );
};

export default OrganizacionCard;
