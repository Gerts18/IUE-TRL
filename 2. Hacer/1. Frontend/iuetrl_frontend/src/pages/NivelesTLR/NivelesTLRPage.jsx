import { useState, useEffect } from 'react';
import { getNivelesTLR, deactivateNivelTLR, activateNivelTLR } from '../../services/NivelesTLR/nivelesTLRService';
import CrearNivelModal from '../../components/NivelesTLR/CrearNivelModal';
import EditarNivelModal from '../../components/NivelesTLR/EditarNivelModal';
import Layout from '../../components/Layout';

const NivelesTLRPage = () => {
    const [niveles, setNiveles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filtroActivos, setFiltroActivos] = useState('todos');
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedNivel, setSelectedNivel] = useState(null);

    useEffect(() => {
        cargarNiveles();
    }, []);

    const cargarNiveles = async () => {
        try {
            setLoading(true);
            const data = await getNivelesTLR();
            setNiveles(data);
            setError(null);
        } catch (err) {
            setError('Error al cargar los niveles TLR');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeactivate = async (id) => {
        if (window.confirm('¿Está seguro de que desea desactivar este nivel TLR?')) {
            try {
                await deactivateNivelTLR(id);
                cargarNiveles();
            } catch (err) {
                setError('Error al desactivar el nivel TLR');
                console.error('Error:', err);
            }
        }
    };

    const handleActivate = async (id) => {
        if (window.confirm('¿Está seguro de que desea activar este nivel TLR?')) {
            try {
                await activateNivelTLR(id);
                cargarNiveles();
            } catch (err) {
                setError('Error al activar el nivel TLR');
                console.error('Error:', err);
            }
        }
    };

    const handleCreateSuccess = () => {
        cargarNiveles();
    };

    const handleEditSuccess = () => {
        cargarNiveles();
    };

    const handleEdit = (nivel) => {
        setSelectedNivel(nivel);
        setShowEditModal(true);
    };

    const nivelesFiltrados = niveles.filter(nivel => {
        if (filtroActivos === 'activos') return nivel.activo;
        if (filtroActivos === 'inactivos') return !nivel.activo;
        return true; // todos
    });

    if (loading) {
        return (
            <div className="container mt-4">
                <div className="d-flex justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Layout title="IUETRL-Gestión de Niveles TLR">
            <div className="container mt-4">
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h1 className="h2">Niveles TLR</h1>
                            <button 
                                className="btn btn-primary"
                                onClick={() => setShowModal(true)}
                            >
                                <i className="bi bi-plus-circle me-2"></i>
                                Nuevo Nivel
                            </button>
                        </div>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}

                        <div className="card">
                            <div className="card-header">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <h5 className="card-title mb-0">Lista de Niveles TLR</h5>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex justify-content-end">
                                            <select 
                                                className="form-select form-select-sm"
                                                value={filtroActivos}
                                                onChange={(e) => setFiltroActivos(e.target.value)}
                                                style={{maxWidth: '200px'}}
                                            >
                                                <option value="todos">Todos los niveles</option>
                                                <option value="activos">Solo activos</option>
                                                <option value="inactivos">Solo inactivos</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-body">
                                {nivelesFiltrados.length === 0 ? (
                                    <div className="text-center py-4">
                                        <p className="text-muted">No se encontraron niveles TLR</p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead className="table-dark">
                                                <tr>
                                                    <th>Nivel</th>
                                                    <th>Descripción</th>
                                                    <th>Tipo Entorno</th>
                                                    <th>Tipo Nivel</th>
                                                    <th>Estado</th>
                                                    <th>Acciones</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {nivelesFiltrados.map((nivel) => (
                                                    <tr key={nivel._id} className={!nivel.activo ? 'table-secondary' : ''}>
                                                        <td>
                                                            <strong>{nivel.nivel}</strong>
                                                        </td>
                                                        <td>{nivel.descripcion}</td>
                                                        <td>
                                                            <span className="badge bg-info">
                                                                {nivel.tipoEntorno}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className="badge bg-secondary">
                                                                {nivel.tipoNivel}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <span className={`badge ${nivel.activo ? 'bg-success' : 'bg-danger'}`}>
                                                                {nivel.activo ? 'Activo' : 'Inactivo'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="btn-group" role="group">
                                                                <button 
                                                                    className="btn btn-sm btn-outline-primary"
                                                                    title="Editar"
                                                                    onClick={() => handleEdit(nivel)}
                                                                >
                                                                    <i className="bi bi-pencil"></i>
                                                                </button>
                                                                {nivel.activo ? (
                                                                    <button 
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() => handleDeactivate(nivel._id)}
                                                                        title="Desactivar"
                                                                    >
                                                                        <i className="bi bi-toggle-on"></i>
                                                                    </button>
                                                                ) : (
                                                                    <button 
                                                                        className="btn btn-sm btn-outline-success"
                                                                        onClick={() => handleActivate(nivel._id)}
                                                                        title="Activar"
                                                                    >
                                                                        <i className="bi bi-toggle-off"></i>
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>

                        <CrearNivelModal
                            show={showModal}
                            onClose={() => setShowModal(false)}
                            onSuccess={handleCreateSuccess}
                        />

                        <EditarNivelModal
                            show={showEditModal}
                            onClose={() => setShowEditModal(false)}
                            onSuccess={handleEditSuccess}
                            nivel={selectedNivel}
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default NivelesTLRPage;
