import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getGeografias } from "../../services/Geografia/geografiaService";
import "bootstrap/dist/css/bootstrap.min.css";
import { Popover } from "bootstrap";
import { FaEdit, FaTrash, FaInfoCircle } from "react-icons/fa";

const GeografiaLista = () => {
  const [geografias, setGeografias] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const popoverInitialized = useRef(false);
  const navigate = useNavigate();

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getGeografias();
      console.log("Raw API response:", data); // Debug log
      console.log("First item structure:", data[0]); // Debug log
      // Ensure data is always an array
      setGeografias(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error al obtener las geografías: ", error);
      setError(error.message || "Error al cargar las geografías");
      setGeografias([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (geografias.length > 0 && !popoverInitialized.current) {
      const popoverTriggerList = document.querySelectorAll(
        '[data-bs-toggle="popover"]'
      );

      [...popoverTriggerList].forEach((popoverTriggerEl) => {
        new Popover(popoverTriggerEl, {
          trigger: "hover focus",
          customClass: "custom-popover",
        });
      });

      popoverInitialized.current = true;

      return () => {
        popoverTriggerList.forEach((el) => {
          const popover = Popover.getInstance(el);
          if (popover) popover.dispose();
        });
        popoverInitialized.current = false;
      };
    }
  }, [geografias]);

  return (
    <div className="border rounded-3 border-dark-subtle shadow-sm p-3 bg-white">
      <h3 className="mb-3 fw-normal text-gray-800">Lista de Geografías</h3>

      {isLoading ? (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          <strong>Error:</strong> {error}
        </div>
      ) : geografias.length === 0 ? (
        <div className="alert alert-info" role="alert">
          No se encontraron geografías registradas.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover border-top border-dark-subtle">
            <thead className="bg-light">
              <tr>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">
                  País
                </th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">
                  Estado
                </th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">
                  Ciudad
                </th>
                <th className="fw-medium text-gray-700 border-end border-dark-subtle">
                  Región
                </th>
                <th
                  className="fw-medium text-gray-700 text-center"
                  style={{ width: "120px" }}
                >
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {geografias.map((geo) => (
                <tr key={geo._id} className="border-top border-dark-subtle">
                  <td className="text-gray-700 border-end border-dark-subtle">
                    {geo.pais}
                  </td>
                  <td className="text-gray-700 border-end border-dark-subtle">
                    {geo.estado}
                  </td>
                  <td className="text-gray-700 border-end border-dark-subtle">
                    {geo.ciudad}
                  </td>
                  <td className="text-gray-700 border-end border-dark-subtle">
                    {geo.region}
                  </td>
                  <td>
                    <div className="d-flex flex-column gap-2 align-items-center">
                      <button
                        className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center w-100"
                        onClick={() =>
                          navigate(`/geografia/editar/${geo._id}`)
                        }
                      >
                        <FaEdit className="me-1" size={12} />
                        <span>Editar</span>
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center w-100"
                        onClick={() =>
                          navigate(`/geografia/eliminar/${geo._id}`)
                        }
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

export default GeografiaLista;
