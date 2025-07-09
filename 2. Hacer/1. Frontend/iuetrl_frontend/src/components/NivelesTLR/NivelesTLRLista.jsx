import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { getNivelesTLR, activateNivelTLR } from "../../services/NivelesTLR/nivelesTLRService";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaEdit, FaToggleOff, FaToggleOn } from 'react-icons/fa';

const NivelesTLRLista = () => {
    const [niveles, setNiveles] = useState([]);
    const [isLoading, setIsLoading] = useState(true); 
    const [filtroActivos, setFiltroActivos] = useState('todos');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true); 
            try {
                const data = await getNivelesTLR();
                setNiveles(data);
            } catch (error) {
                console.error('Error al obtener los niveles TLR: ', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleActivate = async (id) => {
        if (window.confirm('¿Está seguro de que desea activar este nivel TLR?')) {
            try {
                await activateNivelTLR(id);
                const data = await getNivelesTLR();
                setNiveles(data);
            } catch (error) {
                console.error('Error al activar el nivel TLR:', error);
            }
        }
    };

    const nivelesFiltrados = niveles.filter(nivel => {
        if (filtroActivos === 'activos') return nivel.activo;
        if (filtroActivos === 'inactivos') return !nivel.activo;
        return true; // todos
    });

    return (
        <div className="border rounded-3 border-dark-subtle shadow-sm p-3 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="mb-0 fw-normal text-gray-800">Lista de Niveles TLR</h3>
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
            
            {isLoading ? (
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-hover border-top border-dark-subtle">
                        <thead className="bg-light">
                            <tr>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Nivel</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Descripción</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Tipo Entorno</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Tipo Nivel</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Estado</th>
                                <th className="fw-medium text-gray-700 text-center" style={{ width: '120px' }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {nivelesFiltrados.map((nivel) => (
                                <tr key={nivel._id} className={`border-top border-dark-subtle ${!nivel.activo ? 'table-secondary' : ''}`}>
                                    <td className="border-end border-dark-subtle">
                                        <span className="fw-medium text-gray-800">{nivel.nivel}</span>
                                    </td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{nivel.descripcion}</td>
                                    <td className="border-end border-dark-subtle">
                                        <span className="badge bg-info">{nivel.tipoEntorno}</span>
                                    </td>
                                    <td className="border-end border-dark-subtle">
                                        <span className="badge bg-secondary">{nivel.tipoNivel}</span>
                                    </td>
                                    <td className="border-end border-dark-subtle">
                                        <span className={`badge ${nivel.activo ? 'bg-success' : 'bg-danger'}`}>
                                            {nivel.activo ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="d-flex flex-column gap-2 align-items-center">
                                            <button
                                                className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center w-100"
                                                onClick={() => navigate(`/editar-nivel-tlr/${nivel._id}`)}
                                            >
                                                <FaEdit className="me-1" size={12} />
                                                <span>Editar</span>
                                            </button>
                                            {nivel.activo ? (
                                                <button 
                                                    className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center w-100"
                                                    onClick={() => navigate(`/eliminar-nivel-tlr/${nivel._id}`)}
                                                >
                                                    <FaToggleOn className="me-1" size={12} />
                                                    <span>Desactivar</span>
                                                </button>
                                            ) : (
                                                <button 
                                                    className="btn btn-outline-success btn-sm d-flex align-items-center justify-content-center w-100"
                                                    onClick={() => handleActivate(nivel._id)}
                                                >
                                                    <FaToggleOff className="me-1" size={12} />
                                                    <span>Activar</span>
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
    );
};

export default NivelesTLRLista;
