import React, { useState } from "react";
import Layout from "../../components/Layout";
import InvestigacionFormulario from "../../components/Investigacion/investigacionFormulario"; 
import { postInvestigacion } from "../../services/Investigacion/investigacionService";
import { useNavigate } from "react-router-dom";

const InvestigacionRegistrar = () => {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      const datosConActivo = {
        ...formData,
        activo: true  
      };
      await postInvestigacion(datosConActivo);
      setMensaje("Investigación registrada correctamente");
      setTimeout(() => navigate("/investigacion"), 2000); // Redirige después de 2 segundos
    } catch (error) {
      console.error("Error al registrar la investigación:", error);
      setMensaje("Error al registrar la investigación");
    }
  };

  return (
    <Layout title="-IUETRL-">
      <div className="container mt-4">
        <h2>Registrar Nueva Investigación</h2>
        <InvestigacionFormulario onSubmit={handleSubmit} mensaje={mensaje} />
      </div>
    </Layout>
  );
};

export default InvestigacionRegistrar;
