import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Cell,Legend,LabelList,} from "recharts";
import { getParticipantes } from "../../services/Participante/ParticipanteService";

const colores = ["#3b82f6", "#8b5cf6", "#ec4899", "#10b981", "#f59e0b"];

const ParticipantesPorEmpresa = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const participantes = await getParticipantes();
      const conteo = participantes.reduce((acc, p) => {
        const empresa = p.empresa || "Desconocido";
        acc[empresa] = (acc[empresa] || 0) + 1;
        return acc;
      }, {});
      const resultados = Object.entries(conteo).map(([empresa, total]) => ({
        empresa,
        total,
      }));
      setData(resultados.sort((a, b) => b.total - a.total).slice(0, 5));
    };
    cargar();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="empresa" hide />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Bar dataKey="total" name="Participantes por Empresa">
          <LabelList dataKey="empresa" position="insideTop" fill="#fff" fontSize={12} />
          {data.map((_, i) => (
            <Cell key={i} fill={colores[i % colores.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ParticipantesPorEmpresa;
