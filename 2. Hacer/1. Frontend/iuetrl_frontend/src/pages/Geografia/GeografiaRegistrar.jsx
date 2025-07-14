import React, { useState } from "react";
import Layout from "../../components/Layout";
import GeografiaFormulario from "../../components/Geografia/GeografiaFormulario";
import { postGeografia } from "../../services/Geografia/geografiaService";
import { useNavigate } from "react-router-dom";

const GeografiaRegistrar = () => {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await postGeografia(formData);
      setMensaje("Geografía registrada correctamente");
      setTimeout(() => navigate("/geografias"), 2000);
    } catch (error) {
      setMensaje("Error al registrar la geografía");
    }
  };

  return (
    <Layout title="-IUETRL-">
      <div className="container mt-4">
        <h2>Registrar Nueva Geografía</h2>
        <GeografiaFormulario onSubmit={handleSubmit} mensaje={mensaje} />
      </div>
    </Layout>
  );
};

export default GeografiaRegistrar;
