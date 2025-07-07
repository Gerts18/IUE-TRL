/**
 * @typedef {Object} Security
 * @property {string} nombres
 * @property {string} apellidos
 * @property {string} identificacion
 * @property {string} usuario
 * @property {string} clave
 * @property {string} correo
 * @property {string} telefono
 * @property {string} tipousuario
 * @property {string} institucion
 * @property {string} especialidad
 * @property {string} empresa
 * @property {string} activo
 */

  export default class SecurityModel {
    constructor(nombres, apellidos, identificacion, usuario, clave, correo, telefono, tipousuario, institucion, especialidad, empresa, activo) {
      this.nombres = nombres;      
      this.apellidos = apellidos;      
      this.identificacion = identificacion;          
      this.usuario = usuario;      
      this.clave = clave;         
      this.correo = correo;   
      this.telefono = telefono;   
      this.tipousuario = tipousuario;   
      this.institucion = institucion;   
      this.especialidad = especialidad;   
      this.empresa = empresa;   
      this.activo = activo;   	  
    }
  }