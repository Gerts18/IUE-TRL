//Domain/ModelOrganizacion.js

class ModelOrganizacion {
    constructor (
        _id,
        empresa,
        sede,
        direccionsede,
        area,
        tipoempresa,
        descripciontipo,
        nit,
        direccionmatriz,
        ciudad,
        region,
        activo
    ) {
        this._id = _id;
        this.empresa = empresa;
        this.sede = sede;
        this.direccionsede = direccionsede;
        this.area = area;
        this.tipoempresa = tipoempresa;
        this.descripciontipo = descripciontipo;
        this.nit = nit;
        this.direccionmatriz = direccionmatriz;
        this.ciudad = ciudad;
        this.region = region;
        this.activo = activo;
    }
}

module.exports = {ModelOrganizacion}