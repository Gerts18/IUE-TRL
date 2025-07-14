import axios from 'axios';

// Configure base URL with the correct port where your backend is running
const API_BASE_URL = 'https://localhost:8067';

// GET all geografías
export const getGeografias = async () => {
    try {
        console.log('Calling API: GET /getgeografia');
        const response = await axios.get(`${API_BASE_URL}/getgeografia`);
        console.log('API Response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error in getGeografias:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        throw error;
    }
};

export const getGeografiasTotal = async () => {
        const response = await axios.get(`${API_BASE_URL}/getgeografia/total`);
        return response.data;
}


// GET Geografia by ID
export const getGeografiaById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/getgeografia/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error in getGeografiaById:', error);
        throw error;
    }
};

// GET Geografia by country
export const getGeografiasByPais = async (pais) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/getgeografia/pais/${pais}`);
        return response.data;
    } catch (error) {
        console.error('Error in getGeografiasByPais:', error);
        throw error;
    }
};

// POST add new Geografia
export const postGeografia = async (data) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/postgeografia`, data);
        return response.data;
    } catch (error) {
        console.error('Error in postGeografia:', error);
        throw error;
    }
};

// PUT update Geografia by ID
export const updateGeografia = async (id, data) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/updategeografia/${id}`, data);
        return response.data;
    } catch (error) {
        console.error('Error in updateGeografia:', error);
        throw error;
    }
};

// DELETE Geografia by ID (logical delete)
export const deleteGeografia = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/deletegeografia/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error in deleteGeografia:', error);
        throw error;
    }
};
