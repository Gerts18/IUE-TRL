
// Domain/Geografia/ModelGeografia.js

class ModelGeografia{
	constructor(
				_id, 
				pais,
				estado,
				ciudad,
				region,
				activo){
		this._id = _id;
		this.estado = estado;
		this.ciudad = ciudad;
		this.region = region;
		this.activo	= activo;
		this.pais = pais;
	}
}

module.exports = { ModelGeografia };