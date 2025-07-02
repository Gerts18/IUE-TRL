import React from "react";

const InvestigacionCard = ({ investigacion }) => {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{investigacion.titulo}</h5>
        <p><strong>Fecha de Inicio:</strong> {investigacion.inicio}</p>
        <p><strong>Fecha de Fin:</strong> {investigacion.fin}</p>
        <p><strong>Nivel:</strong> {investigacion.nivel}</p>
        <p><strong>Resultado Esperado:</strong> {investigacion.resultadoEsperado}</p>
        <p><strong>Tipo de Etapa:</strong> {investigacion.tipoEtapa}</p>
        <p><strong>Descripción:</strong> {investigacion.descripcion}</p>
        <p><strong>Proyecto:</strong> {investigacion.proyecto}</p>
        <p><strong>Detalle del Proyecto:</strong> {investigacion.detalleProyecto}</p>
        <p><strong>Tipo de Proyecto:</strong> {investigacion.tipoProyecto}</p>
        <p><strong>Detalle de la Investigación:</strong> {investigacion.detalleInvestigacion}</p>
        <p><strong>Empresa / Universidad:</strong> {investigacion.empresa}</p>
      </div>
    </div>
  );
};

export default InvestigacionCard;
