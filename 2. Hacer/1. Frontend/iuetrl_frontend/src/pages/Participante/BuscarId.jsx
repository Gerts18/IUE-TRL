import React, { useState } from 'react';

import { getParticipanteId } from "../../services/Participante/participanteService.js";


import axios from 'axios';

const BuscarId = () => {
  const [id, setId] = useState('');
  const [participante, setParticipante] = useState(null);
  const [loading, setLoading] = useState(false); //

  const handleBuscar = async (e) => {
    e.preventDefault();
    setLoading(true);
    setParticipante(null);

    try {
            const data = await getParticipanteId(id);
      setParticipante(data[0]); 

    } catch (err) {
      console.error("Error al obtener participante:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Buscar Participante por ID</h2>

      <form onSubmit={handleBuscar} className="mb-3">
        <div className="mb-2">
          <label htmlFor="id" className="form-label">ID del Participante:</label>
          <input
            type="text"
            className="form-control"
            id="id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Buscar</button>
      </form>

      {loading ? (
        <p>Cargando...</p>
      ) : participante ? (
        <div className="card p-3 shadow">
          <h5>{participante.nombres} {participante.apellidos}</h5>
          <p><strong>ID:</strong> {participante.identificacion}</p>
          <p><strong>Correo:</strong> {participante.correo}</p>
          <p><strong>Teléfono:</strong> {participante.telefono}</p>
        </div>
      ) : id !== ''  ?(
        <p>No se encontró el participante.</p>
      ) : null}
    </div>
  );
};

export default BuscarId;
