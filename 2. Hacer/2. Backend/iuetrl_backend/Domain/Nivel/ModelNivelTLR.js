//Domain/ModelNivelTLR.js

class ModelNivelTLR {
    constructor(
        _id,
        NombreNivel,
        Descripcion,
        TipoEntorno,
        TipoNivel,
        activo
    ) {
        this._id = _id;
        this.NombreNivel = NombreNivel;
        this.Descripcion = Descripcion;
        this.TipoEntorno = TipoEntorno;
        this.TipoNivel = TipoNivel;
        this.activo = activo;
    }
}

module.exports = { ModelNivelTLR }
