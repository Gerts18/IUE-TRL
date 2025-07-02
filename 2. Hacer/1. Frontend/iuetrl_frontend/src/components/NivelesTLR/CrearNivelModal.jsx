import { useState } from 'react';
import { postNivelTLR } from '../../services/NivelesTLR/nivelesTLRService';

const CrearNivelModal = ({ show, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        nivel: '',
        descripcion: '',
        tipoEntorno: '',
        tipoNivel: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const tiposEntorno = ['Laboratorio', 'Simulacion', 'Real'];
    const tiposNivel = [
        'Invención',
        'Validación de concepto',
        'Prototipado e incubación',
        'Producto piloto y demostracion',
        'Producción piloto y demostracion',
        'Introducción inicial en el mercado',
        'Expansión de mercado'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await postNivelTLR(formData);
            setFormData({
                nivel: '',
                descripcion: '',
                tipoEntorno: '',
                tipoNivel: ''
            });
            onSuccess();
            onClose();
        } catch (err) {
            setError('Error al crear el nivel TLR');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFormData({
            nivel: '',
            descripcion: '',
            tipoEntorno: '',
            tipoNivel: ''
        });
        setError(null);
        onClose();
    };

    if (!show) return null;

    return (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Crear Nuevo Nivel TLR</h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={handleClose}
                            disabled={loading}
                        ></button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="nivel" className="form-label">
                                            Nivel <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="nivel"
                                            name="nivel"
                                            value={formData.nivel}
                                            onChange={handleChange}
                                            placeholder="Ej: TLR 1"
                                            required
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label htmlFor="tipoEntorno" className="form-label">
                                            Tipo Entorno <span className="text-danger">*</span>
                                        </label>
                                        <select
                                            className="form-select"
                                            id="tipoEntorno"
                                            name="tipoEntorno"
                                            value={formData.tipoEntorno}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        >
                                            <option value="">Seleccione un tipo de entorno</option>
                                            {tiposEntorno.map((tipo) => (
                                                <option key={tipo} value={tipo}>
                                                    {tipo}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="tipoNivel" className="form-label">
                                    Tipo Nivel <span className="text-danger">*</span>
                                </label>
                                <select
                                    className="form-select"
                                    id="tipoNivel"
                                    name="tipoNivel"
                                    value={formData.tipoNivel}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                >
                                    <option value="">Seleccione un tipo de nivel</option>
                                    {tiposNivel.map((tipo) => (
                                        <option key={tipo} value={tipo}>
                                            {tipo}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="descripcion" className="form-label">
                                    Descripción <span className="text-danger">*</span>
                                </label>
                                <textarea
                                    className="form-control"
                                    id="descripcion"
                                    name="descripcion"
                                    value={formData.descripcion}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Descripción del nivel TLR"
                                    required
                                    disabled={loading}
                                ></textarea>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleClose}
                                disabled={loading}
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Creando...
                                    </>
                                ) : (
                                    'Crear Nivel'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CrearNivelModal;
