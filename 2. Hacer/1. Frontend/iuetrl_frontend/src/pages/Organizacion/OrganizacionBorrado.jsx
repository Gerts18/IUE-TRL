import { useEffect,useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import OrganizacionCard from "../../components/Organizacion/OrganizacionCard";
import { getOrganizacionId, deleteOrganizacion } from "../../services/Organizacion/organizacionservice";

const OrganizacionBorrado = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [organizacion, setOrganizacion] = useState(null);
    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        const fetchOrganizacion = async () => {
            try {
                const data = await getOrganizacionId(id);
                setOrganizacion(data);
            } catch (error) {
                console.error("Error al obtener la organizacion: ", error);
            }
        };

        fetchOrganizacion();
    }, [id]);

    const handleDelete = async () => {
        try {
          await deleteOrganizacion(id);
          setMensaje("Organización eliminada correctamente");
          setTimeout(() => navigate("/organizaciones"), 2000); // Redirige después de 2 segundos
        } catch (error) {
          console.error("Error al eliminar la organización:", error);
          setMensaje("Error al eliminar la organización");
        }
      };

      return (
        <div className="container mt-4">
            <h2>Confirmar eliminacion de una organizacion</h2>
            {mensaje && <div className="alert alert-info">{mensaje}</div>}

            {organizacion ? (
                <>
                <OrganizacionCard organizacion={organizacion} />
                <div className="mt-3">
                    <button className="btn btn-danger me-2" onClick={handleDelete}>
                    Confirmar Eliminación
                    </button>
                    <button className="btn btn-secondary" onClick={() => navigate("/organizaciones")}>
                    Cancelar
                    </button>
                </div>
                </>
            ) : (
                <p>Cargando datos de la organización...</p>
            )}

        </div>
      );

};

export default OrganizacionBorrado;