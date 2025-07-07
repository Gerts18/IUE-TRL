import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import InvestigacionFormulario from "../../components/Investigacion/investigacionFormulario";
import { getInvestigacionbyId, updateInvestigacion } from "../../services/Investigacion/investigacionService";

const InvestigacionEditar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [investigacion, setInvestigacion] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchInvestigacion = async () => {
      try {
        const data = await getInvestigacionbyId(id);
        setInvestigacion(data);
      } catch (error) {
        console.error("Error al obtener la investigación:", error);
      }
    };

    fetchInvestigacion();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateInvestigacion(id, formData);
      setMensaje("Investigación actualizada correctamente");
      setTimeout(() => navigate("/investigacion"), 2000); // Redirige después de 2 segundos
    } catch (error) {
      console.error("Error al actualizar la investigación:", error);
      setMensaje("Error al actualizar la investigación");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Editar Investigación</h2>
      {investigacion ? (
        <InvestigacionFormulario
          initialData={investigacion}
          onSubmit={handleSubmit}
          mensaje={mensaje}
        />
      ) : (
        <p>Cargando investigación...</p>
      )}
    </div>
  );
};

export default InvestigacionEditar;
