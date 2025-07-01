import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { FaBuilding, FaSave, FaArrowLeft } from 'react-icons/fa';

const OrganizacionFormulario = ({ initialData = {}, onSubmit, mensaje }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ...initialData,
    empresa: initialData.empresa || "",
    sede: initialData.sede || "",
    direccionsede: initialData.direccionsede || "",
    area: initialData.area || "",
    tipoempresa: initialData.tipoempresa || "",
    descripciontipo: initialData.descripciontipo || "",
    nit: initialData.nit || "",
    direccionmatriz: initialData.direccionmatriz || "",
    ciudad: initialData.ciudad || "",
    region: initialData.region || ""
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
        empresa: "",
        sede: "",
        direccionsede: "",
        area: "",
        tipoempresa: "",
        descripciontipo: "",
        nit: "",
        direccionmatriz: "",
        ciudad: "",
        region: ""
      });
    }
  };

  const formFields = [
    { name: "empresa", label: "Empresa" },
    { name: "sede", label: "Sede" },
    { name: "direccionsede", label: "Dirección de la Sede" },
    { name: "area", label: "Área" },
    { name: "tipoempresa", label: "Tipo de Empresa" },
    { name: "descripciontipo", label: "Descripción del Tipo" },
    { name: "nit", label: "NIT" },
    { name: "direccionmatriz", label: "Dirección Matriz" },
    { name: "ciudad", label: "Ciudad" },
    { name: "region", label: "Región" },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: '800px' }}>
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle me-3">
              <FaBuilding size={24} />
            </div>
            <div>
              <h3 className="mb-0 fw-normal text-gray-800">
                {initialData._id ? "Editar Organización" : "Registrar Nueva Organización"}
              </h3>
              <p className="text-muted mb-0">
                {initialData._id ? "Actualiza los datos de la organización" : "Completa todos los campos requeridos"}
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
              {formFields.map(({ name, label }) => (
                <div className="col-md-6" key={name}>
                  <label htmlFor={name} className="form-label fw-medium text-gray-700">
                    {label}
                  </label>
                  <input
                    type="text"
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
                onClick={() => navigate('/organizaciones')}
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

export default OrganizacionFormulario;