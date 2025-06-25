
// Domain/Organizacion/ModelOrganizacion.js

class ModelOrganizacion{
	constructor(
				_id, 
				pais,
				estado,
				ciudad,
				region){
		this._id = _id;
		this.estado = estado;
		this.ciudad = ciudad;
		this.region = region;
	}
}

module.exports = { ModelOrganizacion };