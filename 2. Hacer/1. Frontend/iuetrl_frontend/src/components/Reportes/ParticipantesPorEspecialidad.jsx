import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { getParticipantes } from "../../services/Participante/participanteService";

const ParticipantesPorEspecialidad = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const participantes = await getParticipantes();
      const conteo = participantes.reduce((acc, p) => {
        const esp = p.especialidad || "Sin definir";
        acc[esp] = (acc[esp] || 0) + 1;
        return acc;
      }, {});
      const resultados = Object.entries(conteo).map(([especialidad, total]) => ({ especialidad, total }));
      setData(resultados.sort((a, b) => b.total - a.total).slice(0, 5));
    };
    cargar();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="especialidad" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ParticipantesPorEspecialidad;
