import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OrganizacionPage from "./pages/Organizacion/OrganizacionPage";
import OrganizacionEditar from './pages/Organizacion/OrganizacionEditar';
import OrganizacionRegistrar from "./pages/Organizacion/OrganizacionRegistrar";
import OrganizacionBorrado from "./pages/Organizacion/OrganizacionBorrado";
import OrganizacionBuscar from "./pages/Organizacion/OrganizacionBuscar";
import NivelesTLRPage from "./pages/NivelesTLR/NivelesTLRPage";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/organizaciones" element={<OrganizacionPage />} />
          <Route path="/registrar-organizacion" element={<OrganizacionRegistrar />} />
          <Route path="/editar-organizacion/:id" element={<OrganizacionEditar />} />
          <Route path="/eliminar-organizacion/:id" element={<OrganizacionBorrado />} />
          <Route path="/busqueda-organizacion" element={<OrganizacionBuscar/>} />
          <Route path="/niveles" element={<NivelesTLRPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
