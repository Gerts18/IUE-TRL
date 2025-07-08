import React from "react";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import GeografiaLista from "../../components/Geografia/GeografiaLista";

const GeografiaPage = () => {
  const navigate = useNavigate();

  const irARegistrar = () => {
    navigate("/geografia/registrar-geografia");
  };

  const irABusqueda = () => {
    navigate("/geografia/busqueda-geografia");
  };

  return (
    <Layout title="IUETRL-Gestión de Geografías">
      <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
        <div className="w-100" style={{ maxWidth: "1200px" }}>
          {/* Título */}
          <h2 className="text-center mb-3 fw-bold">Gestión de Geografías</h2>

          {/* Botones de acciones */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
            <button
              onClick={irARegistrar}
              className="btn btn-success px-4 py-2 fw-medium"
            >
              Registrar nueva geografía
            </button>
            <button
              onClick={irABusqueda}
              className="btn btn-outline-primary px-4 py-2 fw-medium"
            >
              Búsqueda por país
            </button>
          </div>

          {/* Lista de geografías */}
          <div className="bg-white rounded-3 shadow-sm p-3">
            <GeografiaLista />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GeografiaPage;
