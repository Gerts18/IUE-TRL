import React from 'react';
import Layout from "../../components/Layout";
import ResumenGeneral from "../../components/Reportes/ResumenGeneral";

import EmpresasPorCiudad from "../../components/Reportes/EmpresasPorCiudad";
import EmpresasPorRegion from "../../components/Reportes/EmpresasPorRegion";
import EmpresaGeografia from '../../components/Reportes/EmpresaGeografia';
import InvestigacionesPorEmpresa from '../../components/Reportes/InvestigacionesPorEmpresa';
import InvestigacionesPorAnio from '../../components/Reportes/InvestigacionesPorAnio';
import InvestigacionesPorNivel from '../../components/Reportes/InvestigacionesPorNivel';
// import TrazabilidadPorNivel from "../../components/Reportes/TrazabilidadPorNivel"; // 

import ParticipantesPorTipo from '../../components/Reportes/ParticipantesPorTipoDeUsuario';
import ParticipantesPorEmpresa from '../../components/Reportes/ParticipantesPorEmpresa';    
import ParticipantesPorInstitucion from '../../components/Reportes/ParticipantesPorInstitucion';
import ParticipantesPorEspecialidad from '../../components/Reportes/ParticipantesPorEspecialidad';

const Reportes = () => {
  return (
    <Layout title="IUETRL - Reportes Generales">
      <div className="min-vh-100 py-4 bg-light">
        <div className="container">

          <h2 className="text-center mb-4 fw-bold">Reportes Generales</h2>

          {/* Resumen General */}
          <ResumenGeneral />

          {/* Sección: Distribución Geográfica */}
          <div className="card shadow p-4 mb-5">
            <h4 className="mb-4 fw-semibold text-center">Distribución Geográfica</h4>
            <div className="row g-4">
              <div className="col">
                <div className="card shadow-sm h-100" style={{ height: 400 }}>
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Empresas por Ciudad</h6>
                    <div style={{ flex: 1, minHeight: 320 }}>
                      <EmpresasPorCiudad />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col">
                <div className="card shadow-sm h-100" style={{ height: 400 }}>
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Empresas por Región</h6>
                    <div style={{ flex: 1, minHeight: 320 }}>
                      <EmpresasPorRegion />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-auto">
                <div className="card shadow-sm h-100" style={{ width: 250, height: 400 }}>
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Comparativa (Radar)</h6>
                    <div style={{ flex: 1, minHeight: 180 }}>
                      <EmpresaGeografia />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sección: Investigaciones */}
          <div className="card shadow p-4 mb-5">
            <h4 className="mb-4 fw-semibold text-center">Investigaciones</h4>

            <div className="row g-4 mb-3">
              <div className="col-md-6">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column" style={{ padding: '1rem' }}>
                    <h6 className="card-title text-center mb-2">Por Año</h6>
                    <div style={{ flex: 1, minHeight: 220 }}>
                      <InvestigacionesPorAnio />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column" style={{ padding: '1rem' }}>
                    <h6 className="card-title text-center mb-2">Por Nivel TRL</h6>
                    <div style={{ flex: 1, minHeight: 220 }}>
                      <InvestigacionesPorNivel />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column" style={{ padding: '1rem' }}>
                    <h6 className="card-title text-center mb-2">Por Empresa</h6>
                    <div style={{ flex: 1, minHeight: 240 }}>
                      <InvestigacionesPorEmpresa />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Participantes */}
          <div className="card shadow p-4 mb-5">
            <h4 className="mb-4 fw-semibold text-center">Participantes</h4>
            <div className="row g-4 mb-3">
              <div className="col-md-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Por Tipo</h6>
                    <div style={{ flex: 1, minHeight: 200 }}>
                      <ParticipantesPorTipo />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-8">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Por Especialidad</h6>
                    <div style={{ flex: 1, minHeight: 200 }}>
                      <ParticipantesPorEspecialidad />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Por Empresa</h6>
                    <div style={{ flex: 1, minHeight: 200 }}>
                      <ParticipantesPorEmpresa />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card shadow-sm h-100">
                  <div className="card-body d-flex flex-column">
                    <h6 className="card-title text-center">Por Institución</h6>
                    <div style={{ flex: 1, minHeight: 200 }}>
                      <ParticipantesPorInstitucion />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*Niveles TRL */}
          {/*
          <div className="card shadow p-4 mb-5">
            <h4 className="mb-4 fw-semibold text-center">Niveles TRL</h4>
            <div className="row">
              <div className="col-12">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="card-title text-center mb-3">
                      Organizaciones por Nivel TRL (Trazabilidad)
                    </h6>
                    <TrazabilidadPorNivel />
                  </div>
                </div>
              </div>
            </div>
          </div>
          */}

        </div>
      </div>
    </Layout>
  );
};

export default Reportes;
