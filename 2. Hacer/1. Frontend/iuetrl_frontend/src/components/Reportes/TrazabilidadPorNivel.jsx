import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Legend,Cell,} from "recharts";
import { getTrazabilidades } from "../../services/Trazabilidad/trazabilidadService";
import { getNivelesTLR } from "../../services/NivelesTLR/nivelesTLRService";

const TrazabilidadPorNivel = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const trazabilidades = await getTrazabilidades();
        const niveles = await getNivelesTLR();

        const activas = trazabilidades.filter((t) => t.activo !== false);

       
        const conteo = activas.reduce((acc, t) => {
          const idNivel = t.idniveltrl;
          if (idNivel) {
            acc[idNivel] = (acc[idNivel] || 0) + 1;
          }
          return acc;
        }, {});

        
        const datosGrafica = niveles.map((nivel) => ({
          nivel: nivel.nivel, 
          total: conteo[nivel._id] || 0,
        }));

        setData(datosGrafica);
      } catch (error) {
        console.error("Error al cargar trazabilidad por nivel:", error);
      }
    };

    cargarDatos();
  }, []);

  const colores = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nivel" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" name="Trazabilidades">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colores[index % colores.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrazabilidadPorNivel;
