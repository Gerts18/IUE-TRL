import React, { useState, useEffect } from 'react';
import { loginUser, checkAuthorization } from "../../services/Security/securityService";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  console.log('Login component loaded');
  const [formData, setFormData] = useState({
    usuario: '',
    clave: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      const user = await checkAuthorization(token);
      if (user) {
        navigate('/home'); 
      }
    };
    checkUser();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser(formData.identificacion, formData.clave); 
      localStorage.setItem('token', user.token);
      navigate('/home'); 
    } catch (error) {
      alert(error.message);
    }
  };
  
  const handleRegister = () => {
    navigate('/register');
  };  

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-4">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-primary text-white text-center py-4">
                <h3 className="mb-0">
                  <i className="fas fa-user-circle me-2"></i>
                  Iniciar Sesión
                </h3>
              </div>
              <div className="card-body p-3 p-md-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="identificacion" className="form-label fw-bold">Identificacion</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="fas fa-user text-primary"></i>
                      </span>
                      <input 
                        type="text" 
                        id="identificacion"
                        name="identificacion" 
                        className="form-control"
                        placeholder="Ingrese su identificacion" 
                        value={formData.identificacion}
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="clave" className="form-label fw-bold">Contraseña</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="fas fa-lock text-primary"></i>
                      </span>
                      <input 
                        type="password" 
                        id="clave"
                        name="clave" 
                        className="form-control"
                        placeholder="Ingrese su contraseña" 
                        value={formData.clave}
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100 py-2 mb-3">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Iniciar Sesión
                  </button>
                </form>
                
                <hr className="my-3" />
                
                <div className="text-center">
                  <p className="mb-2 text-muted">¿No tienes una cuenta?</p>
                  <button 
                    type="button" 
                    onClick={handleRegister} 
                    className="btn btn-outline-success w-100 py-2"
                  >
                    <i className="fas fa-user-plus me-2"></i>
                    Regístrate aquí
                  </button>
                </div>
              </div>
            </div>
            
            {/* Footer opcional */}
            <div className="text-center mt-4">
              <p className="text-muted small">
                © 2025 Sistema de Gestión TRL
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;