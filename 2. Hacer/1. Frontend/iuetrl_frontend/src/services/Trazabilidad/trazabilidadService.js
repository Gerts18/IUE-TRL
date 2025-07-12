import axios from '../axiosInstance';

export const getTrazabilidades = async () => {
    const response = await axios.get('/gettrazabilidad');
    return response.data;
};

export const getTrazabilidadesTotal = async () => {
    const response = await axios.get('/gettrazabilidad/total');
    return response.data;
};

export const postTrazabilidad = async (data) => {
    const response = await axios.post('/posttrazabilidad', data);
    return response.data;
};

export const updateTrazabilidad = async (id, data) => {
    const response = await axios.put(`/puttrazabilidad/${id}`, data);
    return response.data;
};

export const activateTrazabilidad = async (id) => {
    const response = await axios.put(`/activatetrazabilidad/${id}`);
    return response.data;  
};

export const deletetrazabilidad = async (id) => {
    const response = await axios.put(`/deactivatetrazabilidad/${id}`);
    return response.data;  
};