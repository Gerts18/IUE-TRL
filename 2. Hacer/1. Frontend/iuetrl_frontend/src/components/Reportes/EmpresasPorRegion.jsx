import React, { useEffect, useState } from "react";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,Legend,Cell,} from "recharts";
import { getOrganizaciones } from "../../services/Organizacion/organizacionservice";

const EmpresasPorRegion = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const organizaciones = await getOrganizaciones();

        const activas = organizaciones.filter((org) => org.activo !== false);

        const conteo = activas.reduce((acc, org) => {
          const region = org.region || "Sin región";
          acc[region] = (acc[region] || 0) + 1;
          return acc;
        }, {});

        const datosGrafica = Object.entries(conteo).map(([region, total]) => ({
          region,
          total,
        }));

        setData(datosGrafica);
      } catch (error) {
        console.error("Error al cargar organizaciones:", error);
      }
    };

    cargarDatos();
  }, []);

  const colores = ["#10b981", "#f59e0b", "#3b82f6"]; 

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="region" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" name="Total de Empresas">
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

export default EmpresasPorRegion;
