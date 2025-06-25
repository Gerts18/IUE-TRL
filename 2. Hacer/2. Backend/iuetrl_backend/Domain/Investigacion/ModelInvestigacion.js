class ModelInvestigacion {
	constructor(
		_id,
		titulo,
		descripcion,
		proyecto,
		detalleProyecto,
		tipoProyecto,
        activo = true  
	) {
		this._id = _id;
		this.titulo = titulo;
		this.descripcion = descripcion;
		this.proyecto = proyecto;
		this.detalleProyecto = detalleProyecto;
		this.tipoProyecto = tipoProyecto;
        this.activo = activo;
	}
}
module.exports = { ModelInvestigacion };