class ModelInvestigacion {
	constructor(
		_id, 
		titulo,
		inicio,
		fin,		
		descripcion,
		proyecto,
		detalleProyecto,
		tipoProyecto,
		nivel,
		resultadoEsperado,
		tipoEtapa,
		empresa,
		detalleInvestigacion,
		empresa,
        activo = true  
	) {
		this._id = _id;
		this.titulo = titulo;
		this.inicio = inicio;
		this.fin = fin;
		this.nivel = nivel;
		this.resultadoEsperado = resultadoEsperado;	
		this.tipoEtapa = tipoEtapa;
		this.descripcion = descripcion;
		this.proyecto = proyecto;
		this.detalleProyecto = detalleProyecto;
		this.tipoProyecto = tipoProyecto;
        this.detalleInvestigacion = detalleInvestigacion;
		this.empresa = empresa;
		this.empresa = empresa;
		this.activo = activo;
	}
}
module.exports = { ModelInvestigacion };