import React, { useEffect, useState } from "react";
import {AreaChart,Area,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,} from "recharts";
import { getInvestigacion } from "../../services/Investigacion/investigacionService";

const InvestigacionesPorNivel = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const investigaciones = await getInvestigacion();
        const activas = investigaciones.filter(inv => inv.activo);

        const conteo = activas.reduce((acc, inv) => {
          const nivel = inv.nivel || "No definido";
          acc[nivel] = (acc[nivel] || 0) + 1;
          return acc;
        }, {});

        const datosGrafica = Object.entries(conteo).map(([nivel, total]) => ({
          nivel,
          total,
        }));

        setData(datosGrafica);
      } catch (error) {
        console.error("Error al cargar investigaciones:", error);
      }
    };

    cargarDatos();
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.8} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nivel" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#6366f1"
            fillOpacity={1}
            fill="url(#colorTotal)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestigacionesPorNivel;
