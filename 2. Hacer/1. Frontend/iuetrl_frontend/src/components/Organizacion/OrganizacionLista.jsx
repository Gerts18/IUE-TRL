import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { getOrganizaciones } from "../../services/Organizacion/organizacionservice";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Popover } from 'bootstrap';
import { FaEdit, FaTrash, FaInfoCircle } from 'react-icons/fa';

const OrganizacionLista = () => {
    const [organizaciones, setOrganizaciones] = useState([]);
    const popoverInitialized = useRef(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getOrganizaciones();
                setOrganizaciones(data);
            } catch (error) {
                console.error('Error al obtener las organizaciones: ', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        if (organizaciones.length > 0 && !popoverInitialized.current) {
            const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
            
            [...popoverTriggerList].forEach((popoverTriggerEl) => {
                new Popover(popoverTriggerEl); 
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
        <div className="container mt-4">
            <h2 className="mb-4">Lista de Organizaciones</h2>
            <div className="table-responsive">
                <table className="table table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Empresa</th>
                            <th>Sede</th>
                            <th>Ciudad</th>
                            <th>Región</th>
                            <th>Área</th>
                            <th>NIT</th>
                            <th>Dirección matriz</th>
                            <th style={{ width: '110px' }}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {organizaciones.map((org) => (
                            <tr key={org._id}>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <span className="me-2">{org.empresa}</span>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-info p-1"
                                            data-bs-toggle="popover"
                                            data-bs-trigger="hover" 
                                            title={org.tipoempresa || "Tipo de empresa"}
                                            data-bs-content={org.descripciontipo || "Descripción no disponible"}
                                        >
                                            <FaInfoCircle />
                                        </button>
                                    </div>
                                </td>
                                <td>
                                    <div className="d-flex align-items-center">
                                        <span className="me-2">{org.sede}</span>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-info p-1"
                                            data-bs-toggle="popover"
                                            data-bs-trigger="hover" 
                                            title={"Dirección de la sede"}
                                            data-bs-content={org.direccionsede || "Dirección no disponible"}
                                        >
                                            <FaInfoCircle />
                                        </button>
                                    </div>
                                </td>
                                <td>{org.ciudad}</td>
                                <td>{org.region}</td>
                                <td>{org.area}</td>
                                <td>{org.nit}</td>
                                <td>{org.direccionmatriz}</td>
                                <td>
                                    <div className="d-flex flex-column gap-1">
                                        <button
                                            className="btn btn-primary btn-sm d-flex align-items-center justify-content-center"
                                            onClick={() => navigate(`/editar-organizacion/${org._id}`)}
                                            >
                                            <FaEdit className="me-1" /> Editar
                                        </button>
                                        <button className="btn btn-danger btn-sm d-flex align-items-center justify-content-center"
                                        onClick={() => navigate(`/eliminar-organizacion/${org._id}`)}>
                                            <FaTrash className="me-1" /> Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrganizacionLista;