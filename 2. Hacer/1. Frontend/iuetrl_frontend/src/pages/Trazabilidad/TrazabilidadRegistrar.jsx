import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { 
  postTrazabilidad 
} from '../../services/Trazabilidad/trazabilidadService';
import { 
  getOrganizaciones 
} from '../../services/Organizacion/organizacionservice';
import { 
  getParticipantes 
} from '../../services/Participante/participanteService';
import { 
  getGeografias 
} from '../../services/Geografia/geografiaService';
import { 
  getNivelesTLR 
} from '../../services/NivelesTLR/nivelesTLRService';
import {
  getInvestigacion
} from '../../services/Investigacion/investigacionService';

const TrazabilidadRegistrar = () => {
  const navigate = useNavigate();
  
  // Estado del formulario
  const [formData, setFormData] = useState({
    idinvestigacion: '',
    idgeografia: '',
    idniveltrl: '',
    idparticipanteinvestigador: '',
    observaciones: '',
    fecha: ''
  });

  // Estados para las listas desplegables
  const [investigaciones, setInvestigaciones] = useState([]);
  const [organizaciones, setOrganizaciones] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [geografias, setGeografias] = useState([]);
  const [nivelesTRL, setNivelesTRL] = useState([]);

  // Estados para manejar organizaciones y consultores seleccionados
  const [organizacionesSeleccionadas, setOrganizacionesSeleccionadas] = useState([]);
  const [consultoresSeleccionados, setConsultoresSeleccionados] = useState([]);
  const [nuevaOrganizacion, setNuevaOrganizacion] = useState('');
  const [nuevoConsultor, setNuevoConsultor] = useState('');

  // Estados de control
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      
      // Cargar todos los datos necesarios en paralelo
      const [
        investigacionesData,
        organizacionesData,
        participantesData,
        geografiasData,
        nivelesTRLData
      ] = await Promise.all([
        getInvestigacion(),
        getOrganizaciones(),
        getParticipantes(),
        getGeografias(),
        getNivelesTLR()
      ]);

      setInvestigaciones(investigacionesData);
      setOrganizaciones(organizacionesData);
      setParticipantes(participantesData);
      setGeografias(geografiasData);
      setNivelesTRL(nivelesTRLData);

      // Establecer fecha actual por defecto
      const fechaHoy = new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).replace(/\//g, '-');
      
      setFormData(prev => ({
        ...prev,
        fecha: fechaHoy
      }));

    } catch (err) {
      setError('Error al cargar los datos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const agregarOrganizacion = () => {
    if (nuevaOrganizacion && !organizacionesSeleccionadas.some(org => org._id === nuevaOrganizacion)) {
      const organizacion = organizaciones.find(o => o._id === nuevaOrganizacion);
      if (organizacion) {
        setOrganizacionesSeleccionadas(prev => [...prev, organizacion]);
        setNuevaOrganizacion('');
      }
    }
  };

  const eliminarOrganizacion = (idOrg) => {
    setOrganizacionesSeleccionadas(prev => prev.filter(org => org._id !== idOrg));
  };

  const agregarConsultor = () => {
    if (nuevoConsultor && !consultoresSeleccionados.some(cons => cons._id === nuevoConsultor)) {
      const consultor = participantes.find(p => p._id === nuevoConsultor);
      if (consultor) {
        setConsultoresSeleccionados(prev => [...prev, consultor]);
        setNuevoConsultor('');
      }
    }
  };

  const eliminarConsultor = (idCons) => {
    setConsultoresSeleccionados(prev => prev.filter(cons => cons._id !== idCons));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGuardando(true);

    try {
      // Validaciones básicas
      if (!formData.idinvestigacion) {
        alert('Debe seleccionar una investigación');
        return;
      }

      if (organizacionesSeleccionadas.length === 0) {
        alert('Debe agregar al menos una organización');
        return;
      }

      // Preparar datos según el formato que espera el backend
      const datosEnvio = {
        ...formData,
        // Extraer solo los IDs de las organizaciones seleccionadas
        idorganizacion: organizacionesSeleccionadas.map(org => org._id),
        // Extraer solo los IDs de los consultores seleccionados
        idparticipanteconsultor: consultoresSeleccionados.map(cons => cons._id)
      };

      // Si no hay consultores, enviar array vacío
      if (datosEnvio.idparticipanteconsultor.length === 0) {
        datosEnvio.idparticipanteconsultor = [];
      }

      console.log('Datos a enviar:', datosEnvio);

      await postTrazabilidad(datosEnvio);
      alert('Trazabilidad registrada correctamente');
      navigate('/trazabilidad');
    } catch (err) {
      alert('Error al registrar la trazabilidad');
      console.error('Error:', err);
    } finally {
      setGuardando(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Cargando...">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Error">
        <div className="container mt-4">
          <div className="alert alert-danger">{error}</div>
          <button 
            className="btn btn-secondary" 
            onClick={() => navigate('/trazabilidad')}
          >
            Volver a Trazabilidades
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Registrar Nueva Trazabilidad">
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="card">
              <div className="card-header">
                <h3 className="mb-0">Registrar Nueva Trazabilidad</h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Investigación - Campo requerido */}
                  <div className="row mb-3">
                    <div className="col-md-12">
                      <label className="form-label">
                        Investigación <span className="text-danger">*</span>
                      </label>
                      <select
                        name="idinvestigacion"
                        value={formData.idinvestigacion}
                        onChange={handleInputChange}
                        className="form-select"
                        required
                      >
                        <option value="">Seleccionar investigación</option>
                        {investigaciones.map(inv => (
                          <option key={inv._id} value={inv._id}>
                            {inv.titulo}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Geografía y Nivel TRL */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Geografía</label>
                      <select
                        name="idgeografia"
                        value={formData.idgeografia}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option value="">Seleccionar geografía</option>
                        {geografias.map(geo => (
                          <option key={geo._id} value={geo._id}>
                            {geo.ciudad}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Nivel TRL</label>
                      <select
                        name="idniveltrl"
                        value={formData.idniveltrl}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option value="">Seleccionar nivel TRL</option>
                        {nivelesTRL.map(nivel => (
                          <option key={nivel._id} value={nivel._id}>
                            {nivel.nivel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Investigador Principal y Fecha */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Investigador Principal</label>
                      <select
                        name="idparticipanteinvestigador"
                        value={formData.idparticipanteinvestigador}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option value="">Seleccionar investigador</option>
                        {participantes.map(part => (
                          <option key={part._id} value={part._id}>
                            {part.nombres} {part.apellidos}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Fecha</label>
                      <input
                        type="text"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleInputChange}
                        className="form-control"
                        placeholder="DD-MM-YYYY"
                      />
                    </div>
                  </div>

                  {/* Organizaciones - Campo requerido */}
                  <div className="mb-3">
                    <label className="form-label">
                      Organizaciones <span className="text-danger">*</span>
                    </label>
                    <div className="row">
                      <div className="col-md-8">
                        <select
                          value={nuevaOrganizacion}
                          onChange={(e) => setNuevaOrganizacion(e.target.value)}
                          className="form-select"
                        >
                          <option value="">Seleccionar organización</option>
                          {organizaciones
                            .filter(org => !organizacionesSeleccionadas.some(selected => selected._id === org._id))
                            .map(org => (
                            <option key={org._id} value={org._id}>
                              {org.empresa}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-4">
                        <button
                          type="button"
                          onClick={agregarOrganizacion}
                          className="btn btn-outline-primary w-100"
                          disabled={!nuevaOrganizacion}
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                    <div className="mt-2">
                      {organizacionesSeleccionadas.map(org => (
                        <span key={org._id} className="badge bg-primary me-2 mb-1">
                          {org.empresa}
                          <button
                            type="button"
                            className="btn-close btn-close-white ms-1"
                            onClick={() => eliminarOrganizacion(org._id)}
                            style={{ fontSize: '0.7em' }}
                          ></button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Consultores - Campo opcional */}
                  <div className="mb-3">
                    <label className="form-label">Consultores</label>
                    <div className="row">
                      <div className="col-md-8">
                        <select
                          value={nuevoConsultor}
                          onChange={(e) => setNuevoConsultor(e.target.value)}
                          className="form-select"
                        >
                          <option value="">Seleccionar consultor</option>
                          {participantes
                            .filter(part => !consultoresSeleccionados.some(selected => selected._id === part._id))
                            .map(part => (
                            <option key={part._id} value={part._id}>
                              {part.nombres} {part.apellidos}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-4">
                        <button
                          type="button"
                          onClick={agregarConsultor}
                          className="btn btn-outline-secondary w-100"
                          disabled={!nuevoConsultor}
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                    <div className="mt-2">
                      {consultoresSeleccionados.map(cons => (
                        <span key={cons._id} className="badge bg-secondary me-2 mb-1">
                          {cons.nombres} {cons.apellidos}
                          <button
                            type="button"
                            className="btn-close btn-close-white ms-1"
                            onClick={() => eliminarConsultor(cons._id)}
                            style={{ fontSize: '0.7em' }}
                          ></button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Observaciones */}
                  <div className="mb-3">
                    <label className="form-label">Observaciones</label>
                    <textarea
                      name="observaciones"
                      value={formData.observaciones}
                      onChange={handleInputChange}
                      className="form-control"
                      rows="3"
                      placeholder="Ingrese observaciones adicionales..."
                    ></textarea>
                  </div>

                  {/* Botones */}
                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      disabled={guardando}
                      className="btn btn-success"
                    >
                      {guardando ? 'Registrando...' : 'Registrar Trazabilidad'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/trazabilidad')}
                      className="btn btn-secondary"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrazabilidadRegistrar;