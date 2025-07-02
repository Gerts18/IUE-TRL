import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import OrganizacionFormulario from "../../components/Organizacion/OrganizacionFormulario";
import { getOrganizacionId, updateOrganizacion } from "../../services/Organizacion/organizacionservice";

const OrganizacionEditar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [organizacion, setOrganizacion] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchOrganizacion = async () => {
      try {
        const data = await getOrganizacionId(id); 
        setOrganizacion(data);
      } catch (error) {
        console.error("Error al obtener la organización:", error);
      }
    };

    fetchOrganizacion();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateOrganizacion(id, formData);
      setMensaje("Organización actualizada correctamente");
      setTimeout(() => navigate("/organizaciones"), 2000); // Redirige después de 2 segundos
    } catch (error) {
      console.error("Error al actualizar la organización:", error);
      setMensaje("Error al actualizar la organización");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Editar Organización</h2>
      {organizacion ? (
        <OrganizacionFormulario
          initialData={organizacion}
          onSubmit={handleSubmit}
          mensaje={mensaje}
        />
      ) : (
        <p>Cargando organización...</p>
      )}
    </div>
  );
};

export default OrganizacionEditar;
