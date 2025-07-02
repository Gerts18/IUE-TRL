import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { FaFlask, FaSave, FaArrowLeft } from 'react-icons/fa';

const InvestigacionFormulario = ({ initialData = {}, onSubmit, mensaje }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    titulo: initialData.titulo || "",
    inicio: initialData.inicio || "",
    fin: initialData.fin || "",
    nivel: initialData.nivel || "",
    resultadoEsperado: initialData.resultadoEsperado || "",
    tipoEtapa: initialData.tipoEtapa || "",
    descripcion: initialData.descripcion || "",
    proyecto: initialData.proyecto || "",
    detalleProyecto: initialData.detalleProyecto || "",
    tipoProyecto: initialData.tipoProyecto || "",
    detalleInvestigacion: initialData.detalleInvestigacion || "",
    empresa: initialData.empresa || ""
  });

  useEffect(() => {
    if (Object.keys(initialData).length > 0) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (onSubmit) {
      await onSubmit(formData);
    }

    if (!initialData._id) {
      setFormData({
        titulo: "",
        inicio: "",
        fin: "",
        nivel: "",
        resultadoEsperado: "",
        tipoEtapa: "",
        descripcion: "",
        proyecto: "",
        detalleProyecto: "",
        tipoProyecto: "",
        detalleInvestigacion: "",
        empresa: ""
      });
    }
  };

  const formFields = [
    { name: "titulo", label: "Título" },
    { name: "inicio", label: "Fecha de Inicio", type: "date" },
    { name: "fin", label: "Fecha de Fin", type: "date" },
    { name: "nivel", label: "Nivel" },
    { name: "resultadoEsperado", label: "Resultado Esperado" },
    { name: "tipoEtapa", label: "Tipo de Etapa" },
    { name: "descripcion", label: "Descripción" },
    { name: "proyecto", label: "Proyecto" },
    { name: "detalleProyecto", label: "Detalle del Proyecto" },
    { name: "tipoProyecto", label: "Tipo de Proyecto" },
    { name: "detalleInvestigacion", label: "Detalle de la Investigación" },
    { name: "empresa", label: "Empresa / Universidad" }
  ];

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle me-3">
              <FaFlask size={24} />
            </div>
            <div>
              <h3 className="mb-0 fw-normal text-gray-800">
                {initialData._id ? "Editar Investigación" : "Registrar Nueva Investigación"}
              </h3>
              <p className="text-muted mb-0">
                {initialData._id ? "Actualiza los datos de la investigación" : "Completa todos los campos requeridos"}
              </p>
            </div>
          </div>

          {mensaje && (
            <div className={`alert ${mensaje.includes('éxito') ? 'alert-success' : 'alert-info'} rounded-3 mb-4`}>
              {mensaje}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {formFields.map(({ name, label, type = "text" }) => (
                <div className="col-md-6" key={name}>
                  <label htmlFor={name} className="form-label fw-medium text-gray-700">
                    {label}
                  </label>
                  <input
                    type={type}
                    className="form-control border-gray-300"
                    id={name}
                    name={name}
                    value={formData[name] || ""}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-outline-secondary d-flex align-items-center"
                onClick={() => navigate('/investigacion')}
              >
                <FaArrowLeft className="me-2" /> Volver
              </button>
              <button 
                type="submit" 
                className="btn btn-primary d-flex align-items-center"
              >
                <FaSave className="me-2" />
                {initialData._id ? "Actualizar" : "Registrar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InvestigacionFormulario;
