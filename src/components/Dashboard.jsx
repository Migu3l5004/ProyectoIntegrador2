import { useState } from 'react';
import './Dashboard.css';

/**
 * Dashboard - Pantalla principal después del login
 * Muestra información sobre plagas del arroz y alternativas biológicas
 */
function Dashboard({ userData, onLogout }) {
  // Estado para manejar la plaga seleccionada (para mostrar detalles)
  const [plagaSeleccionada, setPlagaSeleccionada] = useState(null);

  /**
   * Datos simulados de plagas del arroz
   * Incluye alternativas biológicas para manejo ecológico
   */
  const plagasArroz = [
    {
      id: 1,
      nombre: "Chinche de la espiga",
      nombreCientifico: "Oebalus insularis",
      descripcion: "Insecto que se alimenta de los granos de arroz en desarrollo, causando daños directos y transmitiendo enfermedades.",
      imagen: "🐛",
      alternativa: "Control con hongo Beauveria bassiana",
      detalle: "El hongo Beauveria bassiana es un controlador biológico natural que infecta y elimina las chinches. Se aplica mediante pulverización foliar."
    },
    {
      id: 2,
      nombre: "Gusano Cogollero",
      nombreCientifico: "Spodoptera frugiperda",
      descripcion: "Larva que se alimenta de las hojas y tallos jóvenes del arroz, causando defoliación y reducción del rendimiento.",
      imagen: "🐛",
      alternativa: "Liberación de avispas Trichogramma",
      detalle: "Las avispas Trichogramma parasitan los huevos del gusano cogollero, reduciendo significativamente su población de forma natural."
    },
    {
      id: 3,
      nombre: "Sogata",
      nombreCientifico: "Tagosodes orizicolus",
      descripcion: "Insecto succionador que se alimenta de la savia y transmite el virus de la hoja blanca del arroz.",
      imagen: "🐜",
      alternativa: "Control con hongo Lecanicillium lecanii",
      detalle: "El hongo Lecanicillium lecanii es efectivo contra sogatas y otros insectos blandos. Se aplica en condiciones de alta humedad."
    },
    {
      id: 4,
      nombre: "Piricularia o Añublo",
      nombreCientifico: "Pyricularia oryzae",
      descripcion: "Hongo que causa lesiones en hojas, tallos y颈部 del arroz, pudiendo destruir cosechas enteras.",
      imagen: "🍄",
      alternativa: "Extracto de nim y manejo biológico",
      detalle: "El extracto de nim (Azadirachta indica) tiene propiedades antifúngicas naturales. Se combina con prácticas de manejo cultural."
    },
    {
      id: 5,
      nombre: "Tripes",
      nombreCientifico: "Stenchaetothrips biformis",
      descripcion: "Insectos pequeños que succionan la savia de las hojas, causando plataje plateado y enrollamiento.",
      imagen: "🐜",
      alternativa: "Depredadores naturales y jabones insecticidas",
      detalle: "La liberación de chinches depredadores y uso de jabones insecticidas naturales controla las poblaciones de trips."
    },
    {
      id: 6,
      nombre: "Nemátodos",
      nombreCientifico: "Meloidogyne spp.",
      descripcion: "Gusanos microscópicos que atacan las raíces, causando agallas y reducción de nutrientes.",
      imagen: "🔬",
      alternativa: "Solarización y control biológico con Paecilomyces",
      detalle: "La solarización del suelo y el hongo Paecilomyces lilacinus ayudan a controlar nemátodos de forma natural."
    }
  ];

  /**
   * Maneja el cierre de sesión
   */
  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo-icon">🌱</span>
            <h1>EcoArroz</h1>
          </div>
          <div className="user-section">
            <span className="user-name">👤 {userData?.nombreCompleto}</span>
            {userData?.nombreFinca && (
              <span className="user-farm">🏡 {userData.nombreFinca}</span>
            )}
            <button onClick={handleLogout} className="logout-btn">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Bienvenida */}
      <section className="welcome-section">
        <h2>🌾 Gestión Ecológica de Cultivos de Arroz</h2>
        <p>Bienvenido al sistema de control biológico. Conoce las principales plagas del arroz y sus alternativas ecológicas.</p>
      </section>

      {/* Grid de plagas */}
      <main className="plagas-grid">
        {plagasArroz.map((plaga) => (
          <div 
            key={plaga.id} 
            className={`plaga-card ${plagaSeleccionada === plaga.id ? 'selected' : ''}`}
            onClick={() => setPlagaSeleccionada(plagaSeleccionada === plaga.id ? null : plaga.id)}
          >
            <div className="plaga-imagen">{plaga.imagen}</div>
            <div className="plaga-info">
              <h3>{plaga.nombre}</h3>
              <p className="nombre-cientifico">{plaga.nombreCientifico}</p>
              <p className="plaga-descripcion">{plaga.descripcion}</p>
              
              <div className="alternativa-container">
                <span className="alternativa-label">Alternativa Biológica:</span>
                <span className="alternativa-badge">{plaga.alternativa}</span>
              </div>

              {plagaSeleccionada === plaga.id && (
                <div className="plaga-detalle">
                  <p>{plaga.detalle}</p>
                </div>
              )}
              
              <span className="click-hint">
                {plagaSeleccionada === plaga.id ? '▲ Ocultar detalles' : '▼ Ver más información'}
              </span>
            </div>
          </div>
        ))}
      </main>

      {/* Footer informativo */}
      <footer className="dashboard-footer">
        <p>💚 Promote ecological farming practices for a sustainable future in Casanare, Colombia</p>
      </footer>
    </div>
  );
}

export default Dashboard;
