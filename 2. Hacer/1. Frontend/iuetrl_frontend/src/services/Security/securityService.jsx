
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
  
  /*
	const securityInstancia = new SecurityModel(
		nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo
	);
  */ 	  

  try {
    const response = await axios.post(`${API_BASE_URL}/postregister`, {
      nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo
    });
    return response.data;
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    throw error;    
  }
};

export const loginUser = async (identificacion, clave) => {
  console.log('loginUser component loaded');
  //const encryptedPassword = encryptPassword(clave); 
  try {
    const response = await axios.post(`${API_BASE_URL}/postlogin`, { identificacion, clave });
    console.error(response);
    return response.data.respuestasecurity;
  } catch (error) {
    console.error('Error al autenticar usuario:', error);
    throw error;
  }
};

export const checkAuthorization = async (token) => {
  console.log('checkAuthorization component loaded');
  try {
    //console.log(token);
    const response = await axios.post(`${API_BASE_URL}/postauthorization`, { token });
    //console.log(response.data.identificacion);
    return response.data;
  } catch (error) {
    console.error('Error al autorizar usuario:', error);
    throw error;
  }
};

export default { encryptPassword, registerUser, loginUser, checkAuthorization };
