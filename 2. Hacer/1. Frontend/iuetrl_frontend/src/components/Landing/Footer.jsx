import React from 'react';
import '../../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Información institucional */}
        <div className="footer-contact">
          <p className="footer-title">IUETRL</p>
          <div className="footer-info">
            <p className="footer-description">
              Sistema Integral para la Gestión de Proyectos e Investigaciones.
              IUETRL permite registrar, supervisar, actualizar y documentar cada fase de un proyecto
              con precisión y eficiencia. Diseñado para instituciones académicas, centros de investigación y
              empresas que requieren organización y trazabilidad completa en sus procesos de desarrollo.
            </p>
          </div>
        </div>

      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom-text">
        <p>© {new Date().getFullYear()} IUETRL. Todos los derechos reservados.</p>
        <p>Innovación en gestión académica y de investigación.</p>
      </div>
    </footer>
  );
}
