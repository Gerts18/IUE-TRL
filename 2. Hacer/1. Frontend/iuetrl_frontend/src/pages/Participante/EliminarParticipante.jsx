// src/utils/EliminarParticipante.js
import axios from "axios";

const EliminarParticipante = async (id) => {
  try {
    await axios.put(`http://localhost:8067/deleteParticipante/${id}`, { activo: false });
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
};

export default EliminarParticipante;