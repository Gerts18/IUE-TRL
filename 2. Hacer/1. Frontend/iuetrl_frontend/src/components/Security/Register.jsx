import React, { useState } from 'react';
import { registerUser } from "../../services/Security/securityService";
import { useNavigate } from 'react-router-dom';

const Register = () => {
  console.log('Register component loaded');
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    identificacion: '',	
    usuario: '',
    clave: '',
    correo: '',
    telefono: '',
	tipousuario: '',
	institucion: '',
	especialidad: '',
	empresa: '',
	activo: true
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      navigate('/login'); 
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleLogin = () => {
    navigate('/login');
  };    

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow">
              <div className="card-header bg-success text-white text-center">
                <h3 className="mb-0">
                  <i className="fas fa-user-plus me-2"></i>
                  Registro de Usuario
                </h3>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="nombres" className="form-label">Nombres</label>
                      <input 
                        type="text" 
                        id="nombres"
                        name="nombres" 
                        className="form-control"
                        placeholder="Nombres" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="apellidos" className="form-label">Apellidos</label>
                      <input 
                        type="text" 
                        id="apellidos"
                        name="apellidos" 
                        className="form-control"
                        placeholder="Apellidos" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="identificacion" className="form-label">Identificación</label>
                      <input 
                        type="text" 
                        id="identificacion"
                        name="identificacion" 
                        className="form-control"
                        placeholder="Identificación" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="usuario" className="form-label">Usuario</label>
                      <input 
                        type="text" 
                        id="usuario"
                        name="usuario" 
                        className="form-control"
                        placeholder="Usuario" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="clave" className="form-label">Contraseña</label>
                      <input 
                        type="password" 
                        id="clave"
                        name="clave" 
                        className="form-control"
                        placeholder="Contraseña" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="correo" className="form-label">Correo Electrónico</label>
                      <input 
                        type="email" 
                        id="correo"
                        name="correo" 
                        className="form-control"
                        placeholder="Correo Electrónico" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="telefono" className="form-label">Teléfono</label>
                      <input 
                        type="text" 
                        id="telefono"
                        name="telefono" 
                        className="form-control"
                        placeholder="Teléfono" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="tipousuario" className="form-label">Tipo Usuario</label>
                      <input 
                        type="text" 
                        id="tipousuario"
                        name="tipousuario" 
                        className="form-control"
                        placeholder="Tipo Usuario" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="institucion" className="form-label">Institución</label>
                      <input 
                        type="text" 
                        id="institucion"
                        name="institucion" 
                        className="form-control"
                        placeholder="Institución" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="especialidad" className="form-label">Especialidad</label>
                      <input 
                        type="text" 
                        id="especialidad"
                        name="especialidad" 
                        className="form-control"
                        placeholder="Especialidad" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="empresa" className="form-label">Empresa</label>
                    <input 
                      type="text" 
                      id="empresa"
                      name="empresa" 
                      className="form-control"
                      placeholder="Empresa" 
                      onChange={handleChange} 
                      required 
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100 mb-3">
                    <i className="fas fa-user-plus me-2"></i>
                    Registrarse
                  </button>
                </form>
                
                <hr />
                
                <div className="text-center">
                  <p className="mb-2">¿Ya tienes una cuenta?</p>
                  <button 
                    type="button" 
                    onClick={handleLogin} 
                    className="btn btn-outline-primary"
                  >
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Iniciar Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
