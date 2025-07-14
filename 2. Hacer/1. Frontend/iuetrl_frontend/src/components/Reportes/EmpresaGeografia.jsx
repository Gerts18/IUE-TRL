import React, { useEffect, useState } from "react";
import {RadialBarChart,RadialBar,ResponsiveContainer,Tooltip,} from "recharts";
import { getOrganizaciones } from "../../services/Organizacion/organizacionservice";


const COLORS = [
  "#8884d8", "#83a6ed", "#8dd1e1", "#82ca9d", "#ffc658",
  "#d0ed57", "#a4de6c", "#ffbb28", "#ff8042", "#00C49F",
];

const EmpresaGeografia = () => {
  const [ciudades, setCiudades] = useState([]);
  const [regiones, setRegiones] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const organizaciones = await getOrganizaciones();
        const activas = organizaciones.filter((org) => org.activo !== false);

        const conteoCiudad = activas.reduce((acc, org) => {
          const ciudad = org.ciudad || "Sin ciudad";
          acc[ciudad] = (acc[ciudad] || 0) + 1;
          return acc;
        }, {});

        const conteoRegion = activas.reduce((acc, org) => {
          const region = org.region || "Sin región";
          acc[region] = (acc[region] || 0) + 1;
          return acc;
        }, {});

        const topCiudades = Object.entries(conteoCiudad)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, value], index) => ({
            name,
            value,
            fill: COLORS[index % COLORS.length],
          }));

        const topRegiones = Object.entries(conteoRegion)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, value], index) => ({
            name,
            value,
            fill: COLORS[index % COLORS.length],
          }));

        setCiudades(topCiudades);
        setRegiones(topRegiones);
      } catch (error) {
        console.error("Error al cargar organizaciones:", error);
      }
    };

    cargarDatos();
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { name, value } = payload[0].payload;
      return (
        <div className="bg-white border rounded p-2 shadow-sm">
          <p className="mb-0 fw-semibold">{name}</p>
          <p className="mb-0">Empresas: {value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      {/* Gráfico de Ciudades */}
      <div style={{ width: "100%", height: 180 }}>
        <h6 className="text-center mb-2">Top 5 Ciudades</h6>
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="20%"
            outerRadius="90%"
            barSize={10}
            data={ciudades}
          >
            <RadialBar
              minAngle={15}
              background
              clockWise
              dataKey="value"
            />
            <Tooltip content={<CustomTooltip />} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de Regiones */}
      <div style={{ width: "100%", height: 180, marginTop: "1rem" }}>
        <h6 className="text-center mb-2">Top 5 Regiones</h6>
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="20%"
            outerRadius="90%"
            barSize={10}
            data={regiones}
          >
            <RadialBar
              minAngle={15}
              background
              clockWise
              dataKey="value"
            />
            <Tooltip content={<CustomTooltip />} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EmpresaGeografia;
