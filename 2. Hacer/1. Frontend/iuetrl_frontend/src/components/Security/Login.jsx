import React, { useState, useEffect } from 'react';
import { loginUser, checkAuthentication } from "../../services/Security/securityService";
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
      const user = await checkAuthentication();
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
      const user = await loginUser(formData.usuario, formData.clave);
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
          <div className="col-md-6 col-lg-4">
            <div className="card shadow">
              <div className="card-header bg-primary text-white text-center">
                <h3 className="mb-0">
                  Iniciar Sesión
                </h3>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="usuario" className="form-label">Usuario</label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-user"></i>
                      </span>
                      <input 
                        type="text" 
                        id="usuario"
                        name="usuario" 
                        className="form-control"
                        placeholder="Ingrese su usuario" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="clave" className="form-label">Contraseña</label>
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className="fas fa-lock"></i>
                      </span>
                      <input 
                        type="password" 
                        id="clave"
                        name="clave" 
                        className="form-control"
                        placeholder="Ingrese su contraseña" 
                        onChange={handleChange} 
                        required 
                      />
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-100 mb-3">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Iniciar Sesión
                  </button>
                </form>
                
                <hr />
                
                <div className="text-center">
                  <p className="mb-2">¿No tienes una cuenta?</p>
                  <button 
                    type="button" 
                    onClick={handleRegister} 
                    className="btn btn-outline-success"
                  >
                    <i className="fas fa-user-plus me-2"></i>
                    Regístrate aquí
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

export default Login;
