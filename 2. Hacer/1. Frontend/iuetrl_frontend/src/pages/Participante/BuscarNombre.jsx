import React, { useState } from 'react';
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