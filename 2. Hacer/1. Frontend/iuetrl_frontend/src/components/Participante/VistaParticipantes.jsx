
// src/components/Participante/VistaParticipante.jsx
import React, { useState, useEffect } from "react";
import { newParticipante, updateParticipante } from "../../services/Participante/participanteService.js";
import { useNavigate } from "react-router-dom";
import { FaUserTie, FaSave, FaArrowLeft } from "react-icons/fa";

import axios from "axios";

const VistaParticipante = ({
  modo = "crear",
  datosIniciales = {},
  onSubmitExitoso,
  onSubmitError,
  redirectTo = "/participantes",
  delayRedirectMs = 1500,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    identificacion: "",
    usuario: "",
    clave: "",
    correo: "",
    telefono: "",
    tipousuario: "",
    institucion: "",
    especialidad: "",
    empresa: "",
  });

  const [mensaje, setMensaje] = useState(null);
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [mostrarClave, setMostrarClave] = useState(false);

  const toggleMostrarClave = () => setMostrarClave(!mostrarClave);

  useEffect(() => {
    if (modo === "editar" && datosIniciales) {
      setFormData({
        nombres: datosIniciales.nombres || "",
        apellidos: datosIniciales.apellidos || "",
        identificacion: datosIniciales.identificacion || "",
        usuario: datosIniciales.usuario || "",
        clave: datosIniciales.clave,
        correo: datosIniciales.correo || "",
        telefono: datosIniciales.telefono || "",
        tipousuario: datosIniciales.tipousuario || "",
        institucion: datosIniciales.institucion || "",
        especialidad: datosIniciales.especialidad || "",
        empresa: datosIniciales.empresa || "",
      });
    }
  }, [modo, datosIniciales]);

  const mostrarMensajeYRedirigir = (texto, tipo = "success") => {
    setMensaje(texto);
    setTipoMensaje(tipo);
    setTimeout(() => {
      setMensaje(null);
      navigate(redirectTo);
    }, delayRedirectMs);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ---------- enviar ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modo === "crear") {
        const data = await newParticipante(formData);
        onSubmitExitoso?.(data);
        mostrarMensajeYRedirigir("Participante creado exitosamente");
        setFormData({
          nombres: "", apellidos: "", identificacion: "", usuario: "", clave: "",
          correo: "", telefono: "", tipousuario: "", institucion: "", especialidad: "", empresa: "",
          
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (modo === "crear") {
        const res = await axios.post("http://localhost:8067/newParticipante", formData);
        onSubmitExitoso?.(res.data);
        mostrarMensajeYRedirigir("Participante creado exitosamente");
        setFormData({
          nombres: "",
          apellidos: "",
          identificacion: "",
          usuario: "",
          clave: "",
          correo: "",
          telefono: "",
          tipousuario: "",
          institucion: "",
          especialidad: "",
          empresa: "",
        });
      } else {
        const datosAEnviar = { ...formData };
        if (!datosAEnviar.clave) delete datosAEnviar.clave;

        const data = await updateParticipante(datosIniciales._id, datosAEnviar);
        onSubmitExitoso?.(data);

        const res = await axios.put(
          `http://localhost:8067/updateParticipante/${datosIniciales._id}`,
          datosAEnviar
        );
        onSubmitExitoso?.(res.data);

        mostrarMensajeYRedirigir("Participante actualizado correctamente");
      }
    } catch (error) {
      console.error(error);
      onSubmitError?.(error);
      mostrarMensajeYRedirigir("Error al enviar los datos", "danger");
    }
  };

  /* ---------- campos del formulario ---------- */
  const campos = [
    ["nombres", "Nombres", true],
    ["apellidos", "Apellidos", true],
    ["identificacion", "Identificación", true],
    ["correo", "Correo electrónico", true],
    ["telefono", "Teléfono", false],
    ["tipousuario", "Tipo de usuario", false],
    ["institucion", "Institución", false],
    ["especialidad", "Especialidad", false],
    ["empresa", "Empresa", false],
  ];

  /* ---------- UI ---------- */
  return (
    <div className="min-vh-100 d-flex flex-column align-items-center py-4 bg-light">
      <div className="w-100" style={{ maxWidth: "800px" }}>
        <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
          {/* encabezado */}
          <div className="d-flex align-items-center mb-4">
            <div className="bg-primary text-white p-3 rounded-circle me-3">
              <FaUserTie size={24} />
            </div>
            <div>
              <h3 className="mb-0 fw-normal text-gray-800">
                {modo === "crear" ? "Registrar Participante" : "Editar Participante"}
              </h3>
              <p className="text-muted mb-0">
                {modo === "crear"
                  ? "Completa todos los campos requeridos"
                  : "Actualiza los datos del participante"}
              </p>
            </div>
          </div>

          {/* alertas */}
          {mensaje && (
            <div className={`alert alert-${tipoMensaje} rounded-3 mb-4 text-center`}>
              {mensaje}
            </div>
          )}

          {modo === "editar" && datosIniciales.clave !== formData.clave && (
            <div className="alert alert-danger rounded-3 mb-4 text-center">
              La contraseña ha cambiado respecto a la original.
            </div>
          )}

          {/* formulario */}
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {/* usuario */}
              <div className="col-md-6">
                <label htmlFor="usuario" className="form-label fw-medium text-gray-700">
                  Usuario
                </label>

  return (
    <div className="container mt-4">
      {mensaje && (
        <div className={`alert alert-${tipoMensaje} text-center`} role="alert">
          {mensaje}
        </div>
      )}

          

      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-center mb-4">
            {modo === "crear" ? "Crear Participante" : "Editar Participante"}
          </h3>

          
        {modo === "editar" && datosIniciales.clave !== formData.clave && (
            <div className="alert alert-danger text-center "role="alert">
              La contraseña ha cambiado respecto a la original.
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="usuario" className="form-label">Usuario</label>

                <input
                  type="text"
                  name="usuario"
                  id="usuario"
                  className="form-control"
                  value={formData.usuario}
                  onChange={handleChange}
                  required
                />
              </div>


              {/* clave */}
              <div className="col-md-6">
                <label htmlFor="clave" className="form-label fw-medium text-gray-700">
                  {modo === "crear" ? "Clave" : "Nueva clave (opcional)"}
                </label>

                 <div className="col-md-6">
                <label htmlFor="clave" className="form-label">
                  {modo === "crear" ? "Clave" : "Nueva clave (opcional)"}
                </label>

                <div className="input-group">
                  <input
                    type={mostrarClave ? "text" : "password"}
                    name="clave"
                    id="clave"
                    className="form-control"
                    value={formData.clave}
                    onChange={handleChange}
                    required={modo === "crear"}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={toggleMostrarClave}
                    tabIndex={-1}
                  >

                    <i className={`bi ${mostrarClave ? "bi-eye-slash-fill" : "bi-eye-fill"}`}></i>

                  </button>
                </div>
              </div>

              {/* resto de campos */}
              {campos.map(([name, label, requerido]) => (
                <div className="col-md-6" key={name}>
                  <label htmlFor={name} className="form-label fw-medium text-gray-700">
                    {label}
                  </label>

              {[
                ["nombres", "Nombres", true],
                ["apellidos", "Apellidos", true],
                ["identificacion", "Identificación", true],
                ["correo", "Correo electrónico", true],
                ["telefono", "Teléfono", false],
                ["tipousuario", "Tipo de usuario", false],
                ["institucion", "Institución", false],
                ["especialidad", "Especialidad", false],
                ["empresa", "Empresa", false],
              ].map(([name, label, requerido]) => (
                <div className="col-md-6" key={name}>
                  <label htmlFor={name} className="form-label">{label}</label>

                  <input
                    type="text"
                    name={name}
                    id={name}
                    className="form-control"
                    value={formData[name]}
                    onChange={handleChange}
                    required={requerido}
                  />
                </div>
              ))}
            </div>

            {/* acciones */}
            <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-outline-secondary d-flex align-items-center"
                onClick={() => navigate(redirectTo)}
              >
                <FaArrowLeft className="me-2" /> Volver
              </button>
              <button type="submit" className="btn btn-primary d-flex align-items-center">
                <FaSave className="me-2" />
                {modo === "crear" ? "Registrar" : "Actualizar"}
              </button>

            <div className="mt-4 text-center d-flex justify-content-center gap-3">
              <button type="submit" className="btn btn-primary px-4">
                {modo === "crear" ? "Crear" : "Actualizar"}
              </button>
              

              {modo== "crear" && (
              <button
                type="button"
                className="btn btn-secondary px-4"
                onClick={() => navigate(redirectTo)}
              >
                Volver
              </button>
              )}

            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VistaParticipante;
