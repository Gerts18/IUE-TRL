import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../components/Layout';
import { 
  getTrazabilidades, 
  updateTrazabilidad 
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

const TrazabilidadEditar = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Estados para los datos de la trazabilidad
  const [trazabilidad, setTrazabilidad] = useState(null);
  const [formData, setFormData] = useState({
    idgeografia: '',
    idniveltrl: '',
    idparticipanteinvestigador: '',
    observaciones: '',
    fecha: '',
    activo: true
  });

  // Estados para las listas desplegables
  const [organizaciones, setOrganizaciones] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [geografias, setGeografias] = useState([]);
  const [nivelesTRL, setNivelesTRL] = useState([]);

  // Estados para manejar organizaciones y consultores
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
  }, [id]);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      
      // Cargar datos paralelos
      const [
        trazabilidadesData,
        organizacionesData,
        participantesData,
        geografiasData,
        nivelesTRLData
      ] = await Promise.all([
        getTrazabilidades(),
        getOrganizaciones(),
        getParticipantes(),
        getGeografias(),
        getNivelesTLR()
      ]);

      // Encontrar la trazabilidad específica
      const trazabilidadActual = trazabilidadesData.find(t => t._id === id);
      if (!trazabilidadActual) {
        setError('Trazabilidad no encontrada');
        return;
      }

      setTrazabilidad(trazabilidadActual);
      setOrganizaciones(organizacionesData);
      setParticipantes(participantesData);
      setGeografias(geografiasData);
      setNivelesTRL(nivelesTRLData);

      // Configurar el formulario con los datos actuales
      setFormData({
        idgeografia: trazabilidadActual.idgeografia || '',
        idniveltrl: trazabilidadActual.idniveltrl || '',
        idparticipanteinvestigador: trazabilidadActual.idparticipanteinvestigador || '',
        observaciones: trazabilidadActual.observaciones || '',
        fecha: trazabilidadActual.fecha || '',
        activo: trazabilidadActual.activo !== false
      });

      // Configurar organizaciones y consultores actuales
      setOrganizacionesSeleccionadas(trazabilidadActual.organizaciones || []);
      setConsultoresSeleccionados(trazabilidadActual.consultores || []);

    } catch (err) {
      setError('Error al cargar los datos');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
      // Preparar datos para envío - Solo enviar campos que tienen valor
      const datosActualizacion = {};
      
      // Solo agregar campos que no estén vacíos
      Object.keys(formData).forEach(key => {
        if (formData[key] !== "" && formData[key] !== null && formData[key] !== undefined) {
          datosActualizacion[key] = formData[key];
        }
      });

      // Agregar organizaciones si hay cambios
      const organizacionesOriginales = trazabilidad.organizaciones || [];
      const organizacionesActuales = organizacionesSeleccionadas.map(org => org._id);
      
      const organizacionesAgregar = organizacionesActuales.filter(
        id => !organizacionesOriginales.some(org => org._id === id)
      );
      const organizacionesEliminar = organizacionesOriginales
        .filter(org => !organizacionesActuales.includes(org._id))
        .map(org => org._id);

      if (organizacionesAgregar.length > 0) {
        datosActualizacion.agregarOrganizaciones = organizacionesAgregar;
      }
      if (organizacionesEliminar.length > 0) {
        datosActualizacion.eliminarOrganizaciones = organizacionesEliminar;
      }

      // Agregar consultores si hay cambios
      const consultoresOriginales = trazabilidad.consultores || [];
      const consultoresActuales = consultoresSeleccionados.map(cons => cons._id);
      
      const consultoresAgregar = consultoresActuales.filter(
        id => !consultoresOriginales.some(cons => cons._id === id)
      );
      const consultoresEliminar = consultoresOriginales
        .filter(cons => !consultoresActuales.includes(cons._id))
        .map(cons => cons._id);

      if (consultoresAgregar.length > 0) {
        datosActualizacion.agregarConsultores = consultoresAgregar;
      }
      if (consultoresEliminar.length > 0) {
        datosActualizacion.eliminarConsultores = consultoresEliminar;
      }

      await updateTrazabilidad(id, datosActualizacion);
      alert('Trazabilidad actualizada correctamente');
      navigate('/trazabilidad');
    } catch (err) {
      alert('Error al actualizar la trazabilidad');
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
    <Layout title="Editar Trazabilidad">
      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="card">
              <div className="card-header">
                <h3 className="mb-0">Editar Trazabilidad</h3>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  {/* Campos básicos */}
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

                  {/* Organizaciones */}
                  <div className="mb-3">
                    <label className="form-label">Organizaciones</label>
                    <div className="row">
                      <div className="col-md-8">
                        <select
                          value={nuevaOrganizacion}
                          onChange={(e) => setNuevaOrganizacion(e.target.value)}
                          className="form-select"
                        >
                          <option value="">Agregar organización</option>
                          {organizaciones.map(org => (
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
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                    <div className="mt-2">
                      {organizacionesSeleccionadas.map(org => (
                        <span key={org._id} className="badge bg-secondary me-2 mb-1">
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

                  {/* Consultores */}
                  <div className="mb-3">
                    <label className="form-label">Consultores</label>
                    <div className="row">
                      <div className="col-md-8">
                        <select
                          value={nuevoConsultor}
                          onChange={(e) => setNuevoConsultor(e.target.value)}
                          className="form-select"
                        >
                          <option value="">Agregar consultor</option>
                          {participantes.map(part => (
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
                          className="btn btn-outline-primary w-100"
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
                      placeholder="Ingrese observaciones..."
                    ></textarea>
                  </div>

                  {/* Estado activo */}
                  <div className="mb-3">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        name="activo"
                        checked={formData.activo}
                        onChange={handleInputChange}
                        className="form-check-input"
                        id="activoCheck"
                      />
                      <label className="form-check-label" htmlFor="activoCheck">
                        Trazabilidad activa
                      </label>
                    </div>
                  </div>

                  {/* Botones */}
                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      disabled={guardando}
                      className="btn btn-primary"
                    >
                      {guardando ? 'Guardando...' : 'Actualizar Trazabilidad'}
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

export default TrazabilidadEditar;