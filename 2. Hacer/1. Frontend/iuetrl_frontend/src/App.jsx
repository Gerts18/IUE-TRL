import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ParticipantesPage from "./pages/Participante/ParticipantesPage";
import EditarParticipante from "./pages/Participante/EditarParticipante";
import NuevoParticipante from "./pages/Participante/NuevoParticipante";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ParticipantesPage />} />
        <Route path="/editar/:id" element={<EditarParticipante />} />
        <Route path="/nuevo" element={<NuevoParticipante />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
