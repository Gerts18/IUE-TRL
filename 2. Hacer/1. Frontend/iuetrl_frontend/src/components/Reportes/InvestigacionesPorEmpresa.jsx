import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Legend,Cell,} from "recharts";

import { getInvestigacion } from "../../services/Investigacion/investigacionService";

const InvestigacionesPorEmpresa = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const investigaciones = await getInvestigacion();
        const activas = investigaciones.filter((inv) => inv.activo !== false);

       
        const conteo = activas.reduce((acc, inv) => {
          const empresa = inv.empresa || "Sin empresa";
          acc[empresa] = (acc[empresa] || 0) + 1;
          return acc;
        }, {});

        
        const datosGrafica = Object.entries(conteo).map(([empresa, total]) => ({
          empresa,
          total,
        }));

        setData(datosGrafica);
      } catch (error) {
        console.error("Error al cargar investigaciones:", error);
      }
    };

    cargarDatos();
  }, []);

  const colores = ["#10b981", "#f59e0b", "#3b82f6", "#8b5cf6", "#ef4444"];

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="empresa" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" name="Investigaciones por Empresa">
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

export default InvestigacionesPorEmpresa;
