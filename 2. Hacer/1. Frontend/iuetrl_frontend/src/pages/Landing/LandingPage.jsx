import React from 'react';
import Navbar from '../../components/Landing/Navbar';
import Footer from '../../components/Landing/Footer';
import '../../styles/homepage.css';
import { FaClipboardList, FaEye, FaEdit } from 'react-icons/fa';

function HomePage() {
  return (
    <div className="iuetrl-home">
      <Navbar />
      <main className="main-section">
        {/* Intro con texto + imagen */}
        <section className="intro-section">
          <div className="intro-text">
            <h1 className="main-heading">
            <span className="nav-logo-text">
            <span className="blue">I</span>
            <span className="orange">U</span>
            <span className="green">E</span>
            <span className="blue">T</span>
            <span className="orange">R</span>
            <span className="green">L</span>
          </span>
            </h1>
            <p className="intro-description">
              Sistema Integral para la Gestión de Proyectos e Investigaciones. IUETRL permite registrar, supervisar, actualizar y documentar cada fase de un proyecto con precisión y eficiencia. Diseñado para instituciones académicas, centros de investigación y empresas que requieran organización y trazabilidad completa en sus procesos de desarrollo.
            </p>
          </div>
          <img src="/proyecto.png" alt="Proyecto logo" className="intro-image" />
        </section>

        {/* Descripción general */}
        <section className="content-section">
          <div className="text-box">
            <p className="description-text">
              IUETRL centraliza todos tus proyectos para facilitar el seguimiento, control y documentación. Ideal para docentes, investigadores, líderes de proyectos y comités de evaluación que requieren control detallado sobre cada iniciativa.
            </p>

            <div className="feature-cards">
              <div className="feature-card">
                <FaClipboardList className="feature-icon" />
                <div className="feature-label">Registro de Proyectos</div>
              </div>
              <div className="feature-card">
                <FaEye className="feature-icon" />
                <div className="feature-label">Seguimiento en Tiempo Real</div>
              </div>
              <div className="feature-card">
                <FaEdit className="feature-icon" />
                <div className="feature-label">Edición y Control</div>
              </div>
            </div>
          </div>

          {/* Objetivos */}
          <div className="objectives-container">
            <div className="objective-card">
              <h3 className="objective-title">Control Total</h3>
              <p className="objective-description">
                Gestiona cada fase del proyecto desde un panel centralizado con visibilidad completa.
              </p>
            </div>
            <div className="objective-card">
              <h3 className="objective-title">Colaboración Efectiva</h3>
              <p className="objective-description">
                Permite que equipos académicos o técnicos trabajen de forma organizada y transparente.
              </p>
            </div>
          </div>
        </section>

        <p className="footer-text">
          © {new Date().getFullYear()} IUETRL - Transformando la gestión de proyectos e investigaciones
        </p>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
