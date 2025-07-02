import React, { useState } from "react";
import BuscarNombre from "./BuscarNombre";
import NuevoParticipante from "./NuevoParticipante";
import ListaParticipantes from "./ListaParticipantes";

const ParticipantesPage = () => {
  const [vista, setVista] = useState("mostrar");

  return (
   
    <div className="container mt-4">
      <div className="text-center">
        {/* TÍTULO */}
        <h1 className="fw-bold mb-4">Gestión de Participantes</h1>

        {/* BOTONES */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          <button
            className={`btn ${vista === "mostrar" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setVista("mostrar")}
          >
            Participantes
          </button>
          <button
            className={`btn ${vista === "buscar" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setVista("buscar")}
          >
            Buscar Participante
          </button>
          <button
            className={`btn ${vista === "nuevo" ? "btn-success" : "btn-outline-success"}`}
            onClick={() => setVista("nuevo")}
          >
            Agregar Participante
          </button>
        </div>

        <hr className="w-50 mx-auto" />

        {/* VISTAS DINÁMICAS */}
        <div className="mt-4">
          {vista === "mostrar" && <ListaParticipantes />}
          {vista === "buscar" && <BuscarNombre />}
          {vista === "nuevo" && <NuevoParticipante />}
        </div>
      </div>
    </div>
  );
};

export default ParticipantesPage;
