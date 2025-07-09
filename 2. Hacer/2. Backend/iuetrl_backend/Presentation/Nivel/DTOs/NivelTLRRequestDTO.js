class NivelTLRRequestDTO {
    constructor(data) {
        this.nivel = data.nivel;
        this.descripcion = data.descripcion;
        this.tipoEntorno = data.tipoEntorno;
        this.tipoNivel = data.tipoNivel;
    }

    validate() {
        const errors = [];
        
        if (!this.nivel || this.nivel.trim() === '') {
            errors.push('El campo nivel es requerido');
        }
        
        if (!this.descripcion || this.descripcion.trim() === '') {
            errors.push('El campo descripción es requerido');
        }
        
        if (!this.tipoEntorno || this.tipoEntorno.trim() === '') {
            errors.push('El campo tipoEntorno es requerido');
        }
        
        if (!this.tipoNivel || this.tipoNivel.trim() === '') {
            errors.push('El campo tipoNivel es requerido');
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    }

    toModel() {
        return {
            nivel: this.nivel.trim(),
            descripcion: this.descripcion.trim(),
            tipoEntorno: this.tipoEntorno.trim(),
            tipoNivel: this.tipoNivel.trim()
        };
    }
}

module.exports = { NivelTLRRequestDTO };
