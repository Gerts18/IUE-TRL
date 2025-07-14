import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { getParticipantes } from "../../services/Participante/participanteService";

const colores = ["#6366f1", "#10b981", "#f59e0b", "#ef4444"];

const ParticipantesPorTipoUsuario = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const participantes = await getParticipantes();
      const conteo = participantes.reduce((acc, p) => {
        const tipo = p.tipousuario || "Desconocido";
        acc[tipo] = (acc[tipo] || 0) + 1;
        return acc;
      }, {});
      setData(Object.entries(conteo).map(([name, value]) => ({ name, value })));
    };
    cargar();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label>
          {data.map((_, index) => <Cell key={index} fill={colores[index % colores.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default ParticipantesPorTipoUsuario;
