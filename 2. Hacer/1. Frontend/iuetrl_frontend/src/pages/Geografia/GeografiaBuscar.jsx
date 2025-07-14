import React, { useState } from "react";
import { getGeografiasByPais } from "../../services/Geografia/geografiaService";
import GeografiaCard from "../../components/Geografia/GeografiaCard";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaArrowLeft, FaPlus } from "react-icons/fa";

const GeografiaBuscar = () => {
  const [pais, setPais] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const irARegistrar = () => {
    navigate("/registrar-geografia");
  };

  const irALista = () => {
    navigate("/geografias");
  };

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje("");
    setIsLoading(true);

    try {
      const data = await getGeografiasByPais(pais.trim());
      if (data.length === 0) {
        setMensaje("No se encontraron geografías con ese país.");
        setResultados([]);
      } else {
        setResultados(data);
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setMensaje("No se encontraron geografías con ese país.");
      } else {
        setMensaje("Ocurrió un error al buscar la geografía.");
        console.error(error);
      }
      setResultados([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: "1200px" }}>
        {/* Título */}
        <h2 className="text-center mb-3 fw-bold">Gestión de Geografías</h2>

        {/* Botones de acciones */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
          <button
            onClick={irARegistrar}
            className="btn btn-success px-4 py-2 fw-medium"
          >
            <FaPlus className="me-2" />
            Registrar nueva geografía
          </button>
          <button
            onClick={irALista}
            className="btn btn-outline-primary px-4 py-2 fw-medium"
          >
            <FaArrowLeft className="me-2" />
            Volver a la lista
          </button>
        </div>

        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <form onSubmit={handleBuscar}>
            <div className="mb-3">
              <label
                htmlFor="pais"
                className="form-label fw-medium text-gray-700"
              >
                Nombre del país
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control border-end-0"
                  id="pais"
                  placeholder="Ingrese el nombre del país"
                  value={pais}
                  onChange={(e) => setPais(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                  ) : (
                    <FaSearch className="me-2" />
                  )}
                  Buscar
                </button>
              </div>
            </div>
          </form>
        </div>

        {mensaje && (
          <div className="alert alert-info rounded-3 shadow-sm mb-4">
            {mensaje}
          </div>
        )}

        <div className="bg-white rounded-3 shadow-sm p-4">
          <h3 className="mb-3 fw-normal text-gray-800">
            Resultados de búsqueda
          </h3>

          {resultados.length > 0 ? (
            <div className="mt-3">
              {resultados.map((geo) => (
                <div key={geo._id} className="mb-3">
                  <GeografiaCard geografia={geo} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                <FaSearch size={40} className="text-muted" />
              </div>
              <p className="text-muted">
                Ingresa un nombre de país para comenzar la búsqueda
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeografiaBuscar;
