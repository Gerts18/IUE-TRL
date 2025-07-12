// Componente para cada tarjeta de trazabilidad
const TrazabilidadCard = ({ trazabilidad, onEditar, onEliminar, onActivar }) => {
  return (
    <div className={`trazabilidad-card ${!trazabilidad.activo ? 'inactiva' : ''}`}>
      <div className="card-header">
        <h3>{trazabilidad.investigacion || 'Sin título'}</h3>
        <span className={`status ${trazabilidad.activo ? 'activo' : 'inactivo'}`}>
          {trazabilidad.activo ? 'Activa' : 'Inactiva'}
        </span>
      </div>

      <div className="card-body">
        <div className="info-row">
          <strong>Investigador:</strong>
          <span>{trazabilidad.investigador || 'No asignado'}</span>
        </div>

        <div className="info-row">
          <strong>Geografía:</strong>
          <span>{trazabilidad.geografia || 'No especificada'}</span>
        </div>

        <div className="info-row">
          <strong>Nivel TRL:</strong>
          <span>{trazabilidad.nivelTRL || 'No definido'}</span>
        </div>

        <div className="info-row">
          <strong>Fecha:</strong>
          <span>{trazabilidad.fecha}</span>
        </div>

        <div className="info-section">
          <strong>Organizaciones:</strong>
          <div className="tags">
            {trazabilidad.organizaciones?.length > 0 ? (
              trazabilidad.organizaciones.map((org, index) => (
                <span key={index} className="tag">{org}</span>
              ))
            ) : (
              <span className="no-data-small">Sin organizaciones</span>
            )}
          </div>
        </div>

        <div className="info-section">
          <strong>Consultores:</strong>
          <div className="tags">
            {trazabilidad.consultores?.length > 0 ? (
              trazabilidad.consultores.map((consultor, index) => (
                <span key={index} className="tag">{consultor}</span>
              ))
            ) : (
              <span className="no-data-small">Sin consultores</span>
            )}
          </div>
        </div>

        {trazabilidad.observaciones && (
          <div className="info-section">
            <strong>Observaciones:</strong>
            <p className="observaciones">{trazabilidad.observaciones}</p>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button 
          className="btn-editar"
          onClick={() => onEditar(trazabilidad._id)}
        >
          ✏️ Editar
        </button>
        
        {trazabilidad.activo ? (
          <button 
            className="btn-eliminar"
            onClick={() => onEliminar(trazabilidad._id)}
          >
            🗑️ Desactivar
          </button>
        ) : (
          <button 
            className="btn-activar"
            onClick={() => onActivar(trazabilidad._id)}
          >
            ✅ Activar
          </button>
        )}
      </div>
    </div>
  );
};

export default TrazabilidadCard;