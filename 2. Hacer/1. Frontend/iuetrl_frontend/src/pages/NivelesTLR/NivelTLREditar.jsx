import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import NivelTLRFormulario from "../../components/NivelesTLR/NivelTLRFormulario";
import { getNivelTLRById, updateNivelTLR } from "../../services/NivelesTLR/nivelesTLRService";

const NivelTLREditar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nivelTLR, setNivelTLR] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNivelTLR = async () => {
      try {
        setLoading(true);
        console.log("Fetching nivel TLR with ID:", id);
        const data = await getNivelTLRById(id);
        console.log("Received data:", data);
        setNivelTLR(data);
        setError(null);
      } catch (error) {
        console.error("Error al obtener el nivel TLR:", error);
        setError("Error al cargar el nivel TLR. Por favor, intenta nuevamente.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNivelTLR();
    }
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateNivelTLR(id, formData);
      setMensaje("Nivel TLR actualizado correctamente");
      setTimeout(() => navigate("/niveles-tlr"), 2000);
    } catch (error) {
      console.error("Error al actualizar el nivel TLR:", error);
      setMensaje("Error al actualizar el nivel TLR");
    }
  };

  if (loading) {
    return (
      <Layout title="-IUETRL-">
        <div className="container mt-4">
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '300px' }}>
            <div className="text-center">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Cargando...</span>
              </div>
              <p>Cargando nivel TLR...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="-IUETRL-">
        <div className="container mt-4">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Error</h4>
            <p>{error}</p>
            <hr />
            <div className="d-flex gap-2">
              <button 
                className="btn btn-outline-primary"
                onClick={() => window.location.reload()}
              >
                Reintentar
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => navigate("/niveles-tlr")}
              >
                Volver a la lista
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="-IUETRL-">
      {nivelTLR ? (
        <NivelTLRFormulario
          initialData={nivelTLR}
          onSubmit={handleSubmit}
          mensaje={mensaje}
        />
      ) : (
        <div className="container mt-4">
          <div className="alert alert-warning" role="alert">
            <h4 className="alert-heading">Nivel TLR no encontrado</h4>
            <p>No se pudo encontrar el nivel TLR solicitado.</p>
            <hr />
            <button 
              className="btn btn-secondary"
              onClick={() => navigate("/niveles-tlr")}
            >
              Volver a la lista
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default NivelTLREditar;
