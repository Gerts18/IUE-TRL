import { useNavigate } from "react-router-dom";
import InvestigacionLista from "../../components/Investigacion/investigacionLista";
import Layout from "../../components/Layout";

const investigacionPage = () => {
    const navigate = useNavigate();

    const irARegistrar = () => {
        navigate('/registrar-investigacion');
    };

    const irABusqueda = () => {
        navigate('/busqueda-investigacion');
    };

    return (
        <Layout title="IUETRL-Gestión de Investigaciones">
            <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
                <div className="w-100" style={{ maxWidth: '1200px' }}>
                    {/* Título */}
                    <h2 className="text-center mb-3 fw-bold">Gestión de Investigaciones</h2>

                    {/* Botones de acciones */}
                    <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                        <button 
                            onClick={irARegistrar} 
                            className="btn btn-success px-4 py-2 fw-medium"
                        >
                            Registrar Investigación
                        </button>
                        <button 
                            onClick={irABusqueda} 
                            className="btn btn-outline-primary px-4 py-2 fw-medium"
                        >
                            Búsqueda
                        </button>
                    </div>

                    {/* Lista de investigaciones */}
                    <div className="bg-white rounded-3 shadow-sm p-3">
                        <InvestigacionLista />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default investigacionPage;