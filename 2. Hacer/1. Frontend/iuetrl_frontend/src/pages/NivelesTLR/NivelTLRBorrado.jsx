import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import NivelTLRCard from "../../components/NivelesTLR/NivelTLRCard";
import { getNivelTLRById, deactivateNivelTLR } from "../../services/NivelesTLR/nivelesTLRService";

const NivelTLRBorrado = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [nivelTLR, setNivelTLR] = useState(null);
    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        const fetchNivelTLR = async () => {
            try {
                const data = await getNivelTLRById(id);
                setNivelTLR(data);
            } catch (error) {
                console.error("Error al obtener el nivel TLR: ", error);
            }
        };

        fetchNivelTLR();
    }, [id]);

    const handleDelete = async () => {
        try {
          await deactivateNivelTLR(id);
          setMensaje("Nivel TLR desactivado correctamente");
          setTimeout(() => navigate("/niveles-tlr"), 2000);
        } catch (error) {
          console.error("Error al desactivar el nivel TLR:", error);
          setMensaje("Error al desactivar el nivel TLR");
        }
      };

      return (
        <Layout title="-IUETRL-">
          <div className="container mt-4">
              <h2>Confirmar desactivación de nivel TLR</h2>
              {mensaje && <div className="alert alert-info">{mensaje}</div>}

              {nivelTLR ? (
                  <>
                  <NivelTLRCard nivelTLR={nivelTLR} />
                  <div className="mt-3">
                      <button className="btn btn-danger me-2" onClick={handleDelete}>
                      Confirmar Desactivación
                      </button>
                      <button className="btn btn-secondary" onClick={() => navigate("/niveles-tlr")}>
                      Cancelar
                      </button>
                  </div>
                  </>
              ) : (
                  <p>Cargando datos del nivel TLR...</p>
              )}
          </div>
        </Layout>
      );
};

export default NivelTLRBorrado;
