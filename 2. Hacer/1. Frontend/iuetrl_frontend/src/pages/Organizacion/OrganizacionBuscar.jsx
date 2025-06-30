import React, { useState } from "react";
import { getOrganizacionEmpresa } from "../../services/Organizacion/organizacionservice";
import OrganizacionCard from "../../components/Organizacion/OrganizacionCard";
import { useNavigate } from 'react-router-dom';

const OrganizacionBuscar = () => {
  const [empresa, setEmpresa] = useState("");
  const [resultados, setResultados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje(""); 

    try {
      const data = await getOrganizacionEmpresa(empresa.trim());
      if (data.length === 0) {
        setMensaje("No se encontraron organizaciones con ese nombre.");
        setResultados([]);
      } else {
        setResultados(data);
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
            setMensaje("No se encontraron organizaciones con ese nombre.");
        } else {
            setMensaje("Ocurrió un error al buscar la organización.");
            console.error(error);
        }
        setResultados([]);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Buscar organización por empresa</h2>
      <form onSubmit={handleBuscar} className="mb-4 row g-2 align-items-center">
        <div className="col-auto">
          <input
            type="text"
            className="form-control"
            placeholder="Nombre exacto de la empresa"
            value={empresa}
            style={{width: '300px'}}
            onChange={(e) => setEmpresa(e.target.value)}
            required
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary me-2">
            Buscar
          </button>
          <button
            type="button"
            className="btn btn-danger me-2"
            onClick={() => navigate('/organizaciones')}
          >
            Volver
          </button>
        </div>
      </form>

      {mensaje && <div className="alert alert-info">{mensaje}</div>}

      <div className="mt-3">
        {resultados.map((org) => (
          <div key={org._id} className="mb-3">
            <OrganizacionCard organizacion={org} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganizacionBuscar;
