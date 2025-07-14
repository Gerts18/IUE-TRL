import React, { useEffect, useState } from "react";
import { getInvestigacion } from "../../services/Investigacion/investigacionService";
import { getOrganizaciones } from "../../services/Organizacion/organizacionservice";
import { getParticipantes } from "../../services/Participante/participanteService";

const ResumenGeneral = () => {
  const [conteos, setConteos] = useState({
    investigaciones: 0,
    empresas: 0,
    participantes: 0,
  });

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [invests, orgs, parts] = await Promise.all([
          getInvestigacion(),
          getOrganizaciones(),
          getParticipantes(),
        ]);

        setConteos({
          investigaciones: invests.length,
          empresas: orgs.filter(org => org.activo !== false).length,
          participantes: parts.filter(p => p.activo !== false).length,
        });
      } catch (error) {
        console.error("Error al cargar conteos generales:", error);
      }
    };

    cargarDatos();
  }, []);

  return (
    <div className="row g-4 mb-5">
      <div className="col-md-4">
        <div className="card shadow-sm text-center py-4">
          <h5 className="mb-2 fw-semibold">Investigaciones</h5>
          <h2 className="text-primary">{conteos.investigaciones}</h2>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm text-center py-4">
          <h5 className="mb-2 fw-semibold">Empresas</h5>
          <h2 className="text-success">{conteos.empresas}</h2>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm text-center py-4">
          <h5 className="mb-2 fw-semibold">Participantes</h5>
          <h2 className="text-danger">{conteos.participantes}</h2>
        </div>
      </div>
    </div>
  );
};

export default ResumenGeneral;
