import axios from '../axiosInstance';

export const getParticipantes = async () => {
  const response = await axios.get('/getParticipantes');
  return response.data;  
};

export const getParticipantesTotal = async () => {
    const response = await axios.get('/getParticipantes/total');
    return response.data;
}

export const getParticipanteNombre = async (nombre) => {
    const response = await axios.get(`/getParticipante/nombre/${nombre}`);
    return response.data;
};

export const getParticipanteId = async (id) => {
    const response = await axios.get(`/getParticipante/${id}`);
    return response.data;
}

export const newParticipante = async (data) => {
    const response = await axios.post('/newParticipante', data);
    return response.data;
};

export const updateParticipante = async (id, data) => {
    const response = await axios.put(`/updateParticipante/${id}`, data);
    return response.data;
};

export const deleteParticipante = async (id) => {
    const response = await axios.put(`/deleteParticipante/${id}`);
    return response.data;  
};

// export const activateOrganizacion = async (id) => {
//     const response = await axios.put(`/activateorganizacion/${id}`);
//     return response.data;  
// };

