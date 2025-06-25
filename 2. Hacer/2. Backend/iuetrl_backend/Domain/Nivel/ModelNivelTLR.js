//Domain/ModelNivelTLR.js

class ModelNivelTLR {
    constructor(
        _id,
        nivel,
        descripcion,
        tipoEntorno,
        tipoNivel,
        activo
    ) {
        this._id = _id;
        this.nivel = nivel;
        this.descripcion = descripcion;
        this.tipoEntorno = tipoEntorno;
        this.tipoNivel = tipoNivel;
        this.activo = activo;
    }
}

module.exports = { ModelNivelTLR }
