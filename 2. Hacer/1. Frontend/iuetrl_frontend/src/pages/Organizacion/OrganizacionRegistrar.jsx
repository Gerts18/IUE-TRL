import React, { useState } from "react";
import Layout from "../../components/Layout";
import OrganizacionFormulario from "../../components/Organizacion/OrganizacionFormulario";
import { postOrganizacion } from "../../services/Organizacion/organizacionservice";
import { useNavigate } from "react-router-dom";

const OrganizacionRegistrar = () => {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await postOrganizacion(formData);
      setMensaje("Organización registrada correctamente");
      setTimeout(() => navigate("/organizaciones"), 2000);
    } catch (error) {
      setMensaje("Error al registrar la organización");
    }
  };

  return (
    <Layout title="-IUETRL-">
      <div className="container mt-4">
        <h2>Registrar Nueva Organización</h2>
        <OrganizacionFormulario onSubmit={handleSubmit} mensaje={mensaje} />
      </div>
    </Layout>
  );
};

export default OrganizacionRegistrar;