import React, { useState } from "react";
import Layout from "../../components/Layout";
import NivelTLRFormulario from "../../components/NivelesTLR/NivelTLRFormulario";
import { postNivelTLR } from "../../services/NivelesTLR/nivelesTLRService";
import { useNavigate } from "react-router-dom";

const NivelTLRRegistrar = () => {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await postNivelTLR(formData);
      setMensaje("Nivel TLR registrado correctamente");
      setTimeout(() => navigate("/niveles-tlr"), 2000);
    } catch (error) {
      setMensaje("Error al registrar el nivel TLR");
    }
  };

  return (
    <Layout title="-IUETRL-">
      <div className="container mt-4">
        <h2>Registrar Nuevo Nivel TLR</h2>
        <NivelTLRFormulario onSubmit={handleSubmit} mensaje={mensaje} />
      </div>
    </Layout>
  );
};

export default NivelTLRRegistrar;
