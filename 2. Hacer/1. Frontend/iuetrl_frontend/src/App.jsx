import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ParticipantesPage from "./pages/Participante/ParticipantesPage";
import EditarParticipante from "./pages/Participante/EditarParticipante";
import NuevoParticipante from "./pages/Participante/NuevoParticipante";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/participantes" element={<ParticipantesPage />} />
        <Route path="/participantes/editar/:id" element={<EditarParticipante />} />
        <Route path="/participantes/nuevo" element={<NuevoParticipante />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
