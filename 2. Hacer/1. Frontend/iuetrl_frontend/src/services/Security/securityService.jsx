
import axios from 'axios';
import CryptoJS from 'crypto-js';

const API_BASE_URL = 'https://localhost:8067';

import SecurityModel from '../../models/Security/securityModel'

// AES
export const encryptPassword = (password) => {
  console.log('encryptPassword component loaded');
  //const secretKey = 'TRLIUE'; 
  //return CryptoJS.AES.encrypt(password, secretKey).toString();
  return CryptoJS.AES.encrypt(password, password).toString();
};

export const registerUser = async (userData) => {
  console.log('registerUser component loaded');
  const { nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo  } = userData;
  
  //const encryptedPassword = encryptPassword(clave); 
  
	const securityInstancia = new SecurityModel(
		nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo
	); 	  

  try {
    const response = await axios.post(`${API_BASE_URL}/postregister`, {
      nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo
    });
    return response.data;
  } catch (error) {
    throw new Error('Error al registrar usuario');
  }
};

export const loginUser = async (usuario, clave) => {
  console.log('loginUser component loaded');
  //const encryptedPassword = encryptPassword(clave); 

  try {
    const response = await axios.post(`${API_BASE_URL}/postlogin`, { usuario, clave });
    return response.data;
  } catch (error) {
    throw new Error('Error al autenticar usuario');
  }
};

export const checkAuthentication = async () => {
  console.log('checkAuthentication component loaded');
  try {
    const response = await axios.get(`${API_BASE_URL}/user`);
    return response.data;
  } catch (error) {
    return null; 
  }
};

export default { encryptPassword, registerUser, loginUser, checkAuthentication };
