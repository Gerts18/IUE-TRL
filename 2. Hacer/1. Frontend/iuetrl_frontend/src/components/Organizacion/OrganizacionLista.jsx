import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { getOrganizaciones } from "../../services/Organizacion/organizacionservice";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Popover } from 'bootstrap';
import { FaEdit, FaTrash, FaInfoCircle } from 'react-icons/fa';

const OrganizacionLista = () => {
    const [organizaciones, setOrganizaciones] = useState([]);
    const [isLoading, setIsLoading] = useState(true); 
    const popoverInitialized = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true); 
            try {
                const data = await getOrganizaciones();
                setOrganizaciones(data);
            } catch (error) {
                console.error('Error al obtener las organizaciones: ', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (organizaciones.length > 0 && !popoverInitialized.current) {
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
    }, [organizaciones]);

    return (
        <div className="border rounded-3 border-dark-subtle shadow-sm p-3 bg-white">
            <h3 className="mb-3 fw-normal text-gray-800">Lista de Organizaciones</h3>
            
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
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Empresa</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Sede</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Ciudad</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Región</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Área</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">NIT</th>
                                <th className="fw-medium text-gray-700 border-end border-dark-subtle">Dirección matriz</th>
                                <th className="fw-medium text-gray-700 text-center" style={{ width: '120px' }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {organizaciones.map((org) => (
                                <tr key={org._id} className="border-top border-dark-subtle">
                                    <td className="border-end border-dark-subtle">
                                        <div className="d-flex align-items-center">
                                            <span className="fw-medium text-gray-800">{org.empresa}</span>
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 ms-1 text-gray-600"
                                                data-bs-toggle="popover"
                                                data-bs-trigger="hover" 
                                                title={org.tipoempresa || "Tipo de empresa"}
                                                data-bs-content={org.descripciontipo || "Descripción no disponible"}
                                            >
                                                <FaInfoCircle size={14} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="border-end border-dark-subtle">
                                        <div className="d-flex align-items-center">
                                            <span className="text-gray-700">{org.sede}</span>
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 ms-1 text-gray-600"
                                                data-bs-toggle="popover"
                                                data-bs-trigger="hover" 
                                                title={"Dirección de la sede"}
                                                data-bs-content={org.direccionsede || "Dirección no disponible"}
                                            >
                                                <FaInfoCircle size={14} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{org.ciudad}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{org.region}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{org.area}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{org.nit}</td>
                                    <td className="text-gray-700 border-end border-dark-subtle">{org.direccionmatriz}</td>
                                    <td>
                                        <div className="d-flex flex-column gap-2 align-items-center">
                                            <button
                                                className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center w-100"
                                                onClick={() => navigate(`/editar-organizacion/${org._id}`)}
                                            >
                                                <FaEdit className="me-1" size={12} />
                                                <span>Editar</span>
                                            </button>
                                            <button 
                                                className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center w-100"
                                                onClick={() => navigate(`/eliminar-organizacion/${org._id}`)}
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

export default OrganizacionLista;