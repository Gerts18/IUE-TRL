import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import {getInvestigacion} from "../../services/Investigacion/investigacionService";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Popover } from 'bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';

const InvestigacionLista = () => {
    const [investigaciones, setInvestigaciones] = useState([]);
    const [isLoading, setIsLoading] = useState(true); 
    const popoverInitialized = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true); 
            try {
                const data = await getInvestigacion();
                setInvestigaciones(data);
            } catch (error) {
                console.error('Error al obtener las investigaciones: ', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (investigaciones.length > 0 && !popoverInitialized.current) {
            const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
            
            [...popoverTriggerList].forEach((popoverTriggerEl) => {
                new Popover(popoverTriggerEl, {
                    trigger: 'hover focus',
                    customClass: 'custom-popover'
                }); 
            });
            
            popoverInitialized.current = true;
            
            return () => {
                popoverTriggerList.forEach(el => {
                    const popover = Popover.getInstance(el);
                    if (popover) popover.dispose();
                });
                popoverInitialized.current = false;
            };
        }
    }, [investigaciones]);

    return (
        <div className="border rounded-3 border-dark-subtle shadow-sm p-3 bg-white">
            <h3 className="mb-3 fw-normal text-gray-800">Lista de Investigaciones</h3>
            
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
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Titulo</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Descripcion</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Empresa</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Inicio</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Fin</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Etapa</th>
                                <th className="fw-medium text-gray-700 text-center" style={{ width: '120px' }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {investigaciones.map((invest) => (
                                <tr key={invest._id} className="border-top border-dark-subtle">
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.titulo}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.descripcion}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.empresa}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.inicio}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.fin}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{invest.etapa}</td>
                                    <td>
                                        <div className="d-flex flex-column gap-2 align-items-center">
                                            <button
                                                className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center w-100"
                                                onClick={() => navigate(`/editar-investigacion/${invest._id}`)}
                                            >
                                                <FaEdit className="me-1" size={12} />
                                                <span>Editar</span>
                                            </button>
                                            <button 
                                                className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center w-100"
                                                onClick={() => navigate(`/eliminar-investigacion/${invest._id}`)}
                                            >
                                                <FaTrash className="me-1" size={12} />
                                                <span>Eliminar</span>
                                            </button>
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

export default InvestigacionLista;