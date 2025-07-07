import React, { useState } from 'react';

import { getParticipanteNombre } from "../../services/Participante/participanteService.js";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import ParticipantesCard from "../../components/Participante/ParticipanteCard.jsx";

const BuscarNombre = () => {
  const [nombre, setNombre] = useState('');
  const [participantes, setParticipantes] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleBuscar = async (e) => {
    e.preventDefault();
    setMensaje(""); 
    setIsLoading(true);
    setParticipantes([]);

    try {
      const data = await getParticipanteNombre(nombre.trim());
      if (data.length === 0) {
        setMensaje("No se encontró ningún participante con ese nombre.");
      } else {
        setParticipantes(data);
      }
    } catch (error) {
      console.error("Error al obtener participantes:", error);
      setMensaje("Ocurrió un error al buscar el participante.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        
        {/* Encabezado */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0 fw-normal text-gray-800">Buscar participante</h2>
          <button
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => navigate('/participantes')}
          >
            <FaArrowLeft className="me-1" /> Volver
          </button>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <form onSubmit={handleBuscar}>
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-medium text-gray-700">
                Nombre o coincidencias del participante
              </label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control border-end-0"
                  id="nombre"
                  placeholder="Ingrese el nombre del participante"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  ) : (
                    <FaSearch className="me-2" />
                  )}
                  Buscar
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Mensaje */}
        {mensaje && (
          <div className="alert alert-info rounded-3 shadow-sm mb-4 text-center">
            {mensaje}
          </div>
        )}

        {/* Resultados */}
        <div className="bg-white rounded-3 shadow-sm p-4">
          <h3 className="mb-3 fw-normal text-gray-800">Resultados de búsqueda</h3>

          {participantes.length > 0 ? (
            <div className="mt-3">
              {participantes
                .filter(p => p.activo === true)
                .map(participante => (
                  <div key={participante._id} className="mb-3">
                    <ParticipantesCard participante={participante} />
                  </div>
              ))}
            </div>
          ) : (
            !isLoading && nombre === "" && (
              <div className="text-center py-5">
                <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                  <FaSearch size={40} className="text-muted" />
                </div>
                <p className="text-muted">Ingresa un nombre para comenzar la búsqueda</p>
              </div>
            )
          )}
        </div>
      </div>
=======
import axios from 'axios'

const BuscarNombre = () => {
    const [nombre, setNombre] = useState(''); //nombre sera un string q nos servira para validar si se encuentra el nombre 
    const [participantes, setParticipantes] = useState([]); // Cambia a plural y es un array
    const [loading, setLoading] = useState(false)// loading sera falso ya q no estara cargando nada
   
    const handleBuscar = async (e) =>{
        e.preventDefault();
        setLoading (true); // aqui comienza la busqueda
        setParticipantes([]); //borra el contenido anterior de los participante
        try {
            const res = await axios.get (`http://localhost:8067/getParticipante/nombre/${nombre}`);
            setParticipantes(res.data); // Guarda el arreglo completo
        } catch (err) {
            console.error("Error al obtener participante:", err);
        }finally{
            setLoading(false); // aqui ya acabo de buscar 
        }
    };

     return ( 
    <div className="container mt-4">
         <h2>Buscar Participante por nombre</h2>
         <form onSubmit={handleBuscar} className="mb-3">
             <div className="mb-2">
                <label htmlFor="nombre" className="form-label">Nombre del participante</label>
                <input 
                type="text" 
                className="form-control"
                id='nombre'
                value={nombre}
                onChange={(e) => setNombre (e.target.value)}
                required
                />
             </div>
             <button type="submit" className="btn btn-primary">Buscar</button>
         </form> 

         {loading ? (
        <p>Cargando...</p>
         ): participantes.length > 0 ?(
            participantes.filter ((p) => p.activo === true)
            .map((participante) => (
                <div className="card p-3 shadow mb-2" key={participante._id}>
                    <h5>{participante.nombres} {participante.apellidos}</h5>
                    <p><strong>ID:</strong> {participante.identificacion}</p>
                    <p><strong>Correo:</strong> {participante.correo}</p>
                    <p><strong>Teléfono:</strong> {participante.telefono}</p>
                </div>
            ))
         ) : !loading && nombre !== '' ? (
                 <p>No se encontró el participante.</p>
            ): null}

    </div>
  );
};


export default BuscarNombre;

