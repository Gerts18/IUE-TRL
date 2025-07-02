import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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

  const toggleMostrarClave = () => {
  setMostrarClave(!mostrarClave);
};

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
