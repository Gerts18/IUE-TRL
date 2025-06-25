
// Domain/Geografia/ModelGeografia.js

class ModelGeografia{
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

module.exports = { ModelGeografia };