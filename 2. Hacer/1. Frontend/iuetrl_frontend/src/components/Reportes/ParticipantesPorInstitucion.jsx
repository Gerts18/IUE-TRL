import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Cell,Legend,LabelList,} from "recharts";
import { getParticipantes } from "../../services/Participante/ParticipanteService";

const colores = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

const ParticipantesPorInstitucion = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const participantes = await getParticipantes();
      const conteo = participantes.reduce((acc, p) => {
        const inst = p.institucion || "Desconocida";
        acc[inst] = (acc[inst] || 0) + 1;
        return acc;
      }, {});
      const resultados = Object.entries(conteo).map(([institucion, total]) => ({
        institucion,
        total,
      }));
      setData(resultados.sort((a, b) => b.total - a.total).slice(0, 5));
    };
    cargar();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" allowDecimals={false} />
        <YAxis type="category" dataKey="institucion" hide />
        <Tooltip />
        <Legend />
        <Bar dataKey="total" name="Participantes por Institución">
          <LabelList dataKey="institucion" position="insideLeft" fill="#fff" fontSize={12} />
          {data.map((_, i) => (
            <Cell key={i} fill={colores[i % colores.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ParticipantesPorInstitucion;
