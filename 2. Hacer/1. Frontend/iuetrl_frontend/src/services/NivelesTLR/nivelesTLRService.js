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
    try {
        console.log('Requesting nivel TLR with ID:', id);
        const response = await axios.get(`/getniveltlr/${id}`);
        console.log('Response from server:', response);
        return response.data;
    } catch (error) {
        console.error('Error in getNivelTLRById:', error);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        }
        throw error;
    }
};

export const postNivelTLR = async (data) => {
    try {
        const response = await axios.post('/postniveltlr', data);
        return response.data;
    } catch (error) {
        console.error('Error in postNivelTLR:', error);
        throw error;
    }
};

export const updateNivelTLR = async (id, data) => {
    try {
        const response = await axios.put(`/updateniveltlr/${id}`, data);
        return response.data;
    } catch (error) {
        console.error('Error in updateNivelTLR:', error);
        throw error;
    }
};

export const deactivateNivelTLR = async (id) => {
    try {
        const response = await axios.put(`/deactivateniveltlr/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error in deactivateNivelTLR:', error);
        throw error;
    }
};

export const activateNivelTLR = async (id) => {
    try {
        const response = await axios.put(`/activateniveltlr/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error in activateNivelTLR:', error);
        throw error;
    }
};
