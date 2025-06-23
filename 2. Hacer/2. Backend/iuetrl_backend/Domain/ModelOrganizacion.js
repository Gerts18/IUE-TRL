//Domain/ModelOrganizacion.js

class ModelOrganizacion {
    constructor (
        _id,
        empresa,
        sede,
        direccionSede,
        area,
        tipoEmpresa,
        descripcionTipo,
        nit,
        direccionMatriz,
        ciudad,
        region,
        activo
    ) {
        this._id = _id;
        this.empresa = empresa;
        this.sede = sede;
        this.direccionSede = direccionSede;
        this.area = area;
        this.tipoEmpresa = tipoEmpresa;
        this.descripcionTipo = descripcionTipo;
        this.nit = nit;
        this.direccionMatriz = direccionMatriz;
        this.ciudad = ciudad;
        this.region = region;
        this.activo = activo;
    }
}

module.exports = {ModelOrganizacion}