import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Legend,Cell,} from "recharts";
import { getInvestigacion } from "../../services/Investigacion/investigacionService";

const colores = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

const InvestigacionesPorAnio = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const investigaciones = await getInvestigacion();
        const activas = investigaciones.filter((inv) => inv.activo !== false);

        const conteo = activas.reduce((acc, inv) => {
          const anio = inv.inicio?.split("-")[0] || "Sin Año";
          acc[anio] = (acc[anio] || 0) + 1;
          return acc;
        }, {});

        const datosGrafica = Object.entries(conteo).map(([anio, total]) => ({
          anio,
          total,
        }));

        setData(datosGrafica.sort((a, b) => a.anio.localeCompare(b.anio)));
      } catch (error) {
        console.error("Error al cargar investigaciones:", error);
      }
    };

    cargarDatos();
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="anio" />
          <YAxis allowDecimals={false} />
          <Tooltip formatter={(value, name) => [`${value}`, "Investigaciones"]} />
          <Legend />
          <Bar dataKey="total" name="Investigaciones">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colores[index % colores.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default InvestigacionesPorAnio;
