// ModelTrazabilidad.js

class ModelTrazabilidad {
    constructor (
        _id,
        idinvestigacion,
        idgeografia,
        idniveltrl,
        idorganizacion,
        idparticipanteconsultor,
        idparticipanteinvestigador,
        observaciones,
        fecha,
        activo
    ){
        this._id = _id;
        this.idinvestigacion = idinvestigacion;
        this.idgeografia = idgeografia;
        this.idniveltrl = idniveltrl;
        this.idorganizacion = idorganizacion;
        this.idparticipanteconsultor = idparticipanteconsultor;
        this.idparticipanteinvestigador = idparticipanteinvestigador;
        this.observaciones = observaciones;
        this.fecha = fecha;
        this.activo = activo;
    }
}