import { useEffect,useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import InvestigacionCard from "../../components/Investigacion/investigacionCard";
import { getInvestigacionbyId, deleteInvestigacion } from "../../services/Investigacion/investigacionService";

const InvestigacionBorrar = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [investigacion, setInvestigacion] = useState(null);
    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        const fetchInvestigacion = async () => {
            try {
                const data = await getInvestigacionbyId(id);
                setInvestigacion(data);
            } catch (error) {
                console.error("Error al obtener la investigacion: ", error);
            }
        };

        fetchInvestigacion();
    }, [id]);

    const handleDelete = async () => {
        try {
          await deleteInvestigacion(id);
          setMensaje("Investigacion eliminada correctamente");
          setTimeout(() => navigate("/investigacion"), 2000); // Redirige después de 2 segundos
        } catch (error) {
          console.error("Error al eliminar la investigacion:", error);
          setMensaje("Error al eliminar la investigacion");
        }
      };

      return (
        <div className="container mt-4">
            <h2>Confirmar eliminacion de una investigacion</h2>
            {mensaje && <div className="alert alert-info">{mensaje}</div>}

            {investigacion ? (
                <>
                <InvestigacionCard investigacion={investigacion} />
                <div className="mt-3">
                    <button className="btn btn-danger me-2" onClick={handleDelete}>
                    Confirmar Eliminación
                    </button>
                    <button className="btn btn-secondary" onClick={() => navigate("/investigacion")}>
                    Cancelar
                    </button>
                </div>
                </>
            ) : (
                <p>Cargando datos de la investigacion...</p>
            )}

        </div>
      );

};

export default InvestigacionBorrar;