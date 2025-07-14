class NivelTLRResponseDTO {
    constructor(model) {
        this._id = model._id ? model._id.toString() : model._id;
        this.nivel = model.nivel;
        this.descripcion = model.descripcion;
        this.tipoEntorno = model.tipoEntorno;
        this.tipoNivel = model.tipoNivel;
        this.activo = model.activo;
    }

    static fromModel(model) {
        return new NivelTLRResponseDTO(model);
    }

    static fromModelArray(models) {
        return models.map(model => new NivelTLRResponseDTO(model));
    }
}

module.exports = { NivelTLRResponseDTO };
