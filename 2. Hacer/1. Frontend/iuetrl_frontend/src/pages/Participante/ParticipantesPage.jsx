// src/pages/Participante/ParticipantesPage.jsx

import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import ListaParticipantes from "../../pages/Participante/ListaParticipantes";

const ParticipantesPage = () => {
  const navigate = useNavigate();

  const irARegistrar = () => {
    navigate("/participantes/nuevo");
  };

  const irABusqueda = () => {
    navigate("/participantes/buscar");
  };

  return (
    <Layout title="IUETRL-Gestión de Participantes">
      <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
        <div className="w-100" style={{ maxWidth: "1200px" }}>
          {/* Título */}
          <h2 className="text-center mb-3 fw-bold">Gestión de Participantes</h2>

          {/* Botones de acciones */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
            <button
              onClick={irARegistrar}
              className="btn btn-success px-4 py-2 fw-medium"
            >
              Agregar nuevo participante
            </button>
            <button
              onClick={irABusqueda}
              className="btn btn-outline-primary px-4 py-2 fw-medium"
            >
              Buscar participante por nombre
            </button>
          </div>

          {/* Lista de participantes */}
          <div className="bg-white rounded-3 shadow-sm p-3">
            <ListaParticipantes />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ParticipantesPage;
