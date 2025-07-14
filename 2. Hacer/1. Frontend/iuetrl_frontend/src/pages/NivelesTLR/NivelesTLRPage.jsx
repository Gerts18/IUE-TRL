import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import NivelesTLRLista from "../../components/NivelesTLR/NivelesTLRLista";

const NivelesTLRPage = () => {
    const navigate = useNavigate();

    const irARegistrar = () => {
        navigate('/registrar-nivel-tlr');
    };

    const irABusqueda = () => {
        navigate('/busqueda-nivel-tlr');
    };

    return (
        <Layout title="IUETRL-Gestión de Niveles TLR">
            <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
                <div className="w-100" style={{ maxWidth: '1200px' }}>
                    {/* Título */}
                    <h2 className="text-center mb-3 fw-bold">Gestión de Niveles TLR</h2>

                    {/* Botones de acciones */}
                    <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                        <button 
                            onClick={irARegistrar} 
                            className="btn btn-success px-4 py-2 fw-medium"
                        >
                            Registrar nuevo nivel TLR
                        </button>
                        <button 
                            onClick={irABusqueda} 
                            className="btn btn-outline-primary px-4 py-2 fw-medium"
                        >
                            Búsqueda por nivel
                        </button>
                    </div>

                    {/* Lista de niveles */}
                    <div className="bg-white rounded-3 shadow-sm p-3">
                        <NivelesTLRLista />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default NivelesTLRPage;