import axios from '../axiosInstance';

export const getOrganizaciones = async () => {
  const response = await axios.get('/getorganizacion');
  return response.data;  
};

export const getOrganizacionesTotal = async () => {
    const response = await axios.get('/getorganizacion/total');
    return response.data;
};

export const getOrganizacionEmpresa = async (empresa) => {
    const response = await axios.get(`/getorganizacion/empresa/${empresa}`);
    return response.data;
};

export const getOrganizacionId = async (id) => {
    const response = await axios.get(`/getorganizacion/${id}`);
    return response.data;
};

export const postOrganizacion = async (data) => {
    const response = await axios.post('/postorganizacion', data);
    return response.data;
};

export const updateOrganizacion = async (id, data) => {
    const response = await axios.put(`/updateorganizacion/${id}`, data);
    return response.data;
};

export const deleteOrganizacion = async (id) => {
    const response = await axios.put(`/deleteorganizacion/${id}`);
    return response.data;  
};

export const activateOrganizacion = async (id) => {
    const response = await axios.put(`/activateorganizacion/${id}`);
    return response.data;  
};

