import axios from '../axiosInstance';

export const getInvestigacion = async () => {
  try {
    const response = await axios.get('/investigacion');
    return response.data;  
  } catch (error) {
    console.error('Error en getNivelesTLR:', error);
    throw error;
  }
};

export const getInvestigacionTotal = async () => {
  const response = await axios.get('/investigacion/total');
  return response.data;
}

export const getInvestigacionbyId = async (id) => {
    const response = await axios.get(`/investigacion/${id}`);
    return response.data;
};

export const postInvestigacion = async (data) => {
    const response = await axios.post('/investigacion', data);
    return response.data;
};

export const updateInvestigacion = async (id, data) => {
    const response = await axios.put(`/investigacion/${id}`, data);
    return response.data;
};

export const deleteInvestigacion = async (id) => {
    const response = await axios.delete(`/investigacion/${id}`);
    return response.data;  
};