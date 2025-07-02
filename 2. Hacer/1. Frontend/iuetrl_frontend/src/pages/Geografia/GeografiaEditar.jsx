import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import GeografiaFormulario from "../../components/Geografia/GeografiaFormulario";
import {
  getGeografiaById,
  updateGeografia,
} from "../../services/Geografia/geografiaService";

const GeografiaEditar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [geografia, setGeografia] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchGeografia = async () => {
      try {
        console.log("Fetching geografia with ID:", id);
        const data = await getGeografiaById(id);
        console.log("Received geografia data:", data);
        setGeografia(data);
      } catch (error) {
        console.error("Error al obtener la geografía:", error);
        setMensaje("Error al cargar la geografía: " + error.message);
      }
    };

    fetchGeografia();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      console.log("Updating geografia with ID:", id);
      console.log("Form data:", formData);
      await updateGeografia(id, formData);
      setMensaje("Geografía actualizada correctamente");
      setTimeout(() => navigate("/geografias"), 2000); // Redirige después de 2 segundos
    } catch (error) {
      console.error("Error al actualizar la geografía:", error);
      if (error.response?.status === 404) {
        setMensaje("Error: Endpoint de actualización no encontrado. Verifica que el backend esté funcionando correctamente.");
      } else {
        setMensaje("Error al actualizar la geografía: " + (error.response?.data?.mensaje || error.message));
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Editar Geografía</h2>
      {geografia ? (
        <GeografiaFormulario
          initialData={geografia}
          onSubmit={handleSubmit}
          mensaje={mensaje}
        />
      ) : (
        <p>Cargando geografía...</p>
      )}
    </div>
  );
};

export default GeografiaEditar;
