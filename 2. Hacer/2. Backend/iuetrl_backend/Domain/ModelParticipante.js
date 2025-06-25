// Domain/ModelParticipante.js
 
class ModelParticipante{
    constructor(
				_id, 
				nombre, 
				correo, 
				telefono, 
				tipo_usuario_nombre, 
				institucion, 
				especialidad,
				empresa,
				activo = true){
		this._id = _id;
		this.nombre = nombre;
		this.correo = correo;
		this.telefono = telefono;
		this.tipo_usuario_nombre = tipo_usuario_nombre;
		this.institucion = institucion;
		this.especialidad = especialidad;
    	this.empresa = empresa;
		this.activo = activo;
    }
}
module.exports = {ModelParticipante};