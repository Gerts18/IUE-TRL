
// Domain/Security/ModelSecurity.js

class ModelSecurity{
	constructor(
				_id, 
				usuario,
				clave){
		this._id = _id;
		this.usuario = usuario;
		this.clave = clave;
	}
}

module.exports = { ModelSecurity };