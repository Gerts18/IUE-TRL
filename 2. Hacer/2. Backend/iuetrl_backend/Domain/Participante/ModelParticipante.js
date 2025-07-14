// Domain/ModelParticipante.js

class ModelParticipante {
	constructor(
		_id,
		nombres,
		apellidos,
		identificacion,				
		usuario,
		clave,
		correo,
		telefono,
		tipousuario,
		institucion,
		especialidad,
		empresa,
		activo = true
	) {
		this._id = _id;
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

module.exports = { ModelParticipante };
