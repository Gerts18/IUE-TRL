import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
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
        <Layout title="IUETRL-Gestión de Organizaciones">
            <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
                <div className="w-100" style={{ maxWidth: '1200px' }}>
                    {/* Título */}
                    <h2 className="text-center mb-3 fw-bold">Gestión de Organizaciones</h2>

                    {/* Botones de acciones */}
                    <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                        <button 
                            onClick={irARegistrar} 
                            className="btn btn-success px-4 py-2 fw-medium"
                        >
                            Registrar nueva organización
                        </button>
                        <button 
                            onClick={irABusqueda} 
                            className="btn btn-outline-primary px-4 py-2 fw-medium"
                        >
                            Búsqueda por empresa
                        </button>
                    </div>

                    {/* Lista de organizaciones */}
                    <div className="bg-white rounded-3 shadow-sm p-3">
                        <OrganizacionLista />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default OrganizacionPage;