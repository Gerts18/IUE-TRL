import { useNavigate } from "react-router-dom";
import OrganizacionLista from "../../components/Organizacion/OrganizacionLista";

const OrganizacionPage = () => {
    const navigate = useNavigate();

    const irARegistrar = () => {
        navigate('/registrar-organizacion');
    };

    const irABusqueda = () => {
        navigate('/busqueda-organizacion');
    };

    
    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Gestión de organizaciones</h2>
                <button onClick={irARegistrar} className="btn btn-success">
                    Registrar nueva organización
                </button>
                <button onClick={irABusqueda} className="btn btn-success">
                    Busqueda por empresa
                </button>
            </div>
            <OrganizacionLista />
        </div>
    );
};

export default OrganizacionPage;