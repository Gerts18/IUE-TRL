import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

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
    await onSubmit(formData); // le pasas los datos al componente padre
  }

  // Solo limpiar si el formulario está en modo registro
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

  return (
    <div className="container mt-4">
      <h3>{initialData._id ? "Ingresa los datos a modificar. " : "Ingresa los datos a registrar."}</h3>
      {mensaje && <div className="alert alert-info">{mensaje}</div>}
      <form onSubmit={handleSubmit} className="row g-3">
        {[ // Generador dinámico de inputs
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
        ].map(({ name, label }) => (
          <div className="col-md-6" key={name}>
            <label htmlFor={name} className="form-label">{label}</label>
            <input
              type="text"
              className="form-control"
              id={name}
              name={name}
              value={formData[name] || ""}
              onChange={handleChange}
              required
            />
          </div>
        ))}

        <div className="col-12">
          <button type="submit" className="btn btn-success me-2">
            {initialData._id ? "Actualizar" : "Registrar"}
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
    </div>
  );
};

export default OrganizacionFormulario;
