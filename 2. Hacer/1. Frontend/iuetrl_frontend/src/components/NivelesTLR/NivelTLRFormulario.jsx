import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { FaGraduationCap, FaSave, FaArrowLeft } from 'react-icons/fa';

const NivelTLRFormulario = ({ initialData = {}, onSubmit, mensaje }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nivel: initialData.nivel || "",
    descripcion: initialData.descripcion || "",
    tipoEntorno: initialData.tipoEntorno || "",
    tipoNivel: initialData.tipoNivel || ""
  });

  const tiposEntorno = ['Laboratorio', 'Simulacion', 'Real'];
  const tiposNivel = [
    'Invención',
    'Validación de concepto',
    'Prototipado e incubación',
    'Producto piloto y demostracion',
    'Producción piloto y demostracion',
    'Introducción inicial en el mercado',
    'Expansión de mercado'
  ];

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
        nivel: "",
        descripcion: "",
        tipoEntorno: "",
        tipoNivel: ""
      });
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle me-3">
              <FaGraduationCap size={24} />
            </div>
            <div>
              <h3 className="mb-0 fw-normal text-gray-800">
                {initialData._id ? "Editar Nivel TLR" : "Registrar Nuevo Nivel TLR"}
              </h3>
              <p className="text-muted mb-0">
                {initialData._id ? "Actualiza los datos del nivel TLR" : "Completa todos los campos requeridos"}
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
              <div className="col-md-6">
                <label htmlFor="nivel" className="form-label fw-medium text-gray-700">
                  Nivel <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control border-gray-300"
                  id="nivel"
                  name="nivel"
                  value={formData.nivel || ""}
                  onChange={handleChange}
                  placeholder="Ej: TLR 1"
                  required
                />
              </div>

              <div className="col-md-6">
                <label htmlFor="tipoEntorno" className="form-label fw-medium text-gray-700">
                  Tipo Entorno <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select border-gray-300"
                  id="tipoEntorno"
                  name="tipoEntorno"
                  value={formData.tipoEntorno || ""}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccione un tipo de entorno</option>
                  {tiposEntorno.map((tipo) => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="tipoNivel" className="form-label fw-medium text-gray-700">
                  Tipo Nivel <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select border-gray-300"
                  id="tipoNivel"
                  name="tipoNivel"
                  value={formData.tipoNivel || ""}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccione un tipo de nivel</option>
                  {tiposNivel.map((tipo) => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="descripcion" className="form-label fw-medium text-gray-700">
                  Descripción <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control border-gray-300"
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion || ""}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Descripción del nivel TLR"
                  required
                ></textarea>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-outline-secondary d-flex align-items-center"
                onClick={() => navigate('/niveles-tlr')}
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

export default NivelTLRFormulario;
