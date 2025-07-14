//import React, { useState, useEffect } from 'react';
//import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import { checkAuthorization } from "./services/Security/securityService";

import Register from './components/Security/Register';
import Login from './components/Security/Login';
import Home from './components/Home';

import ParticipantesPage from "./pages/Participante/ParticipantesPage";
import EditarParticipante from "./pages/Participante/EditarParticipante";
import NuevoParticipante from "./pages/Participante/NuevoParticipante";
import OrganizacionPage from "./pages/Organizacion/OrganizacionPage";
import OrganizacionEditar from './pages/Organizacion/OrganizacionEditar';
import OrganizacionRegistrar from "./pages/Organizacion/OrganizacionRegistrar";
import OrganizacionBorrado from "./pages/Organizacion/OrganizacionBorrado";
import OrganizacionBuscar from "./pages/Organizacion/OrganizacionBuscar";
import NivelesTLRPage from "./pages/NivelesTLR/NivelesTLRPage";
import NivelTLRRegistrar from "./pages/NivelesTLR/NivelTLRRegistrar";
import NivelTLREditar from "./pages/NivelesTLR/NivelTLREditar";
import NivelTLRBorrado from "./pages/NivelesTLR/NivelTLRBorrado";
import NivelTLRBuscar from "./pages/NivelesTLR/NivelTLRBuscar";
import GeografiaPage from "./pages/Geografia/GeografiaPage";
import GeografiaEditar from "./pages/Geografia/GeografiaEditar";
import GeografiaBorrado from "./pages/Geografia/GeografiaBorrado";
import GeografiaBuscar from "./pages/Geografia/GeografiaBuscar";
import GeografiaRegistrar from "./pages/Geografia/GeografiaRegistrar";
import InvestigacionPage from "./pages/Investigacion/investigacionPage";
import InvestigacionRegistrar from "./pages/Investigacion/investigacionRegistrar";
import InvestigacionBuscar from "./pages/Investigacion/investigacionBuscar";
import InvestigacionEditar from "./pages/Investigacion/investigacionEditar";
import InvestigacionBorrar from "./pages/Investigacion/investigacionBorrar";
import BuscarNombre from "./pages/Participante/BuscarNombre";
import EliminarParticipantePage from "./pages/Participante/EliminarParticipante";
import HomePage from './pages/Landing/LandingPage';
import TrazabilidadPage from './pages/Trazabilidad/TrazabilidadPage';
import TrazabilidadEditar from './pages/Trazabilidad/TrazabilidadEditar';
import TrazabilidadRegistrar from './pages/Trazabilidad/TrazabilidadRegistrar';
import Reportes from './pages/Reportes/Reportes';

function App() {
  console.log('App component loaded');
  //const [ isAuthenticated ] = useState(null);

  /*
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      console.log(token);
      const user = await checkAuthorization(token);
      if (user) {
        navigate('/home'); 
      }
    };
    checkUser();
  }, [navigate]);
*/

  /*
  if (isAuthenticated === null) {
    return <div>Cargando...</div>;
  }
  */

  return (
    <div className="App">
      <Router>
        <Routes>
    
        {/*<Route path="/login" element={isAuthenticated ? <Home /> : <Login />} />*/}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
		
          <Route path="/organizaciones" element={<OrganizacionPage />} />
          <Route path="/registrar-organizacion" element={<OrganizacionRegistrar />} />
          <Route path="/editar-organizacion/:id" element={<OrganizacionEditar />} />
          <Route path="/eliminar-organizacion/:id" element={<OrganizacionBorrado />} />
          <Route path="/busqueda-organizacion" element={<OrganizacionBuscar/>} />

          <Route path="/niveles-tlr" element={<NivelesTLRPage />} />
          <Route path="/registrar-nivel-tlr" element={<NivelTLRRegistrar />} />
          <Route path="/editar-nivel-tlr/:id" element={<NivelTLREditar />} />
          <Route path="/eliminar-nivel-tlr/:id" element={<NivelTLRBorrado />} />
          <Route path="/busqueda-nivel-tlr" element={<NivelTLRBuscar />} />

          <Route path="/geografias" element={<GeografiaPage />} />
          <Route path="/geografia/editar/:id" element={<GeografiaEditar />} />
          <Route path="/geografia/eliminar/:id" element={<GeografiaBorrado />} />
          <Route path="/geografia/busqueda-geografia" element={<GeografiaBuscar />} />
          <Route path="/geografia/registrar-geografia" element={<GeografiaRegistrar />} />

          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="/participantes/editar/:id" element={<EditarParticipante />} />
          <Route path="/participantes/nuevo" element={<NuevoParticipante />} />
          <Route path="/participantes/buscar" element={<BuscarNombre />} />
          <Route path="/eliminar-participante/:id" element={<EliminarParticipantePage />} />

          <Route path="/investigacion" element={<InvestigacionPage />} />
          <Route path="/eliminar-investigacion/:id" element={<InvestigacionBorrar />} />
          <Route path="/editar-investigacion/:id" element={<InvestigacionEditar />} />
          <Route path="/registrar-investigacion" element={<InvestigacionRegistrar />} />
          <Route path="/busqueda-investigacion" element={<InvestigacionBuscar />} /> 

          <Route path="/trazabilidad" element={<TrazabilidadPage />} />
          <Route path="/editar-trazabilidad/:id" element={< TrazabilidadEditar />}></Route>
          <Route path="/registrar-trazabilidad" element={< TrazabilidadRegistrar/>}></Route>

          <Route path="/reportes" element={<Reportes />} />
          
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Router>
    </div>

    

  );
}

export default App;
