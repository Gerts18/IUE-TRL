import axios from '../axiosInstance';

export const getNivelesTLR = async () => {
  try {
    const response = await axios.get('/getallniveltlr');
    return response.data;  
  } catch (error) {
    console.error('Error en getNivelesTLR:', error);
    throw error;
  }
};

export const  getNivelesTotal = async () => {
  const response = await axios.get('/getniveltlr/total');
  return response.data;
}

export const getNivelTLRById = async (id) => {
    const response = await axios.get(`/getniveltlr/${id}`);
    return response.data;
};

export const postNivelTLR = async (data) => {
    const response = await axios.post('/postniveltlr', data);
    return response.data;
};

export const updateNivelTLR = async (id, data) => {
    const response = await axios.put(`/updateniveltlr/${id}`, data);
    return response.data;
};

export const deactivateNivelTLR = async (id) => {
    const response = await axios.put(`/deactivateniveltlr/${id}`);
    return response.data;  
};

export const activateNivelTLR = async (id) => {
    const response = await axios.put(`/activateniveltlr/${id}`);
    return response.data;  
};
