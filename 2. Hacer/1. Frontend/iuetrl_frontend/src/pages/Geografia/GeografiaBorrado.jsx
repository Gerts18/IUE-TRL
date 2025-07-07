import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import GeografiaCard from "../../components/Geografia/GeografiaCard";
import {
  getGeografiaById,
  deleteGeografia,
} from "../../services/Geografia/geografiaService";

const GeografiaBorrado = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [geografia, setGeografia] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchGeografia = async () => {
      try {
        const data = await getGeografiaById(id);
        setGeografia(data);
      } catch (error) {
        console.error("Error al obtener la geografía: ", error);
      }
    };

    fetchGeografia();
  }, [id]);

  const handleDelete = async () => {
    try {
      await deleteGeografia(id);
      setMensaje("Geografía eliminada correctamente");
      setTimeout(() => navigate("/geografias"), 2000); // Redirige después de 2 segundos
    } catch (error) {
      console.error("Error al eliminar la geografía:", error);
      setMensaje("Error al eliminar la geografía");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Confirmar eliminación de una geografía</h2>
      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      {geografia ? (
        <>
          <GeografiaCard geografia={geografia} />
          <div className="mt-3">
            <button className="btn btn-danger me-2" onClick={handleDelete}>
              Confirmar Eliminación
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/geografias")}
            >
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <p>Cargando datos de la geografía...</p>
      )}
    </div>
  );
};

export default GeografiaBorrado;
