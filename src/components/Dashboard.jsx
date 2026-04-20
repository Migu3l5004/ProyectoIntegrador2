import { useState } from 'react';
import './Dashboard.css';

/**
 * Dashboard - Pantalla principal después del login
 * Muestra información sobre plagas del arroz y alternativas biológicas
 */
function Dashboard({ userData }) {
  // Estado para manejar la plaga seleccionada (para mostrar detalles)
  const [plagaSeleccionada, setPlagaSeleccionada] = useState(null);
  
  // Estado para manejar qué tarjeta tiene el modal de modo de uso abierto
  const [modoUsoAbierto, setModoUsoAbierto] = useState(null);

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
      modoUso: {
        titulo: "Aplicación de Beauveria bassiana",
        pasos: [
          "Preparar una suspensión de esporas (1x10⁹ esporas/ml)",
          "Aplicar en horas de la tarde para evitar radiación UV directa",
          "Usar 200-400 litros de mezcla por hectárea",
          "Repetir aplicación cada 7-14 días según severidad",
          "Mantener humedad relativa superior al 60% post-aplicación"
        ],
        precauciones: "Almacenar en lugar fresco y oscuro. No mezclar con fungicidas químicos."
      }
    },
    {
      id: 2,
      nombre: "Gusano Cogollero",
      nombreCientifico: "Spodoptera frugiperda",
      descripcion: "Larva que se alimenta de las hojas y tallos jóvenes del arroz, causando defoliación y reducción del rendimiento.",
      imagen: "🐛",
      alternativa: "Liberación de avispas Trichogramma",
      modoUso: {
        titulo: "Liberación de Trichogramma spp.",
        pasos: [
          "Liberar 50,000-100,000 avispas por hectárea",
          "Realizar liberación cuando se detecten huevos de la plaga",
          "Distribuir tarjetas parasitadas uniformemente en el lote",
          "Efectuar 3 liberaciones con intervalo de 7 días",
          "Evitar aplicación de insecticidas 15 días antes y después"
        ],
        precauciones: "Liberar preferiblemente en horas de la mañana. Proteger del sol directo."
      }
    },
    {
      id: 3,
      nombre: "Sogata",
      nombreCientifico: "Tagosodes orizicolus",
      descripcion: "Insecto succionador que se alimenta de la savia y transmite el virus de la hoja blanca del arroz.",
      imagen: "🐜",
      alternativa: "Control con hongo Lecanicillium lecanii",
      modoUso: {
        titulo: "Aplicación de Lecanicillium lecanii",
        pasos: [
          "Diluir el producto a razón de 5-10 g por litro de agua",
          "Aplicar preferiblemente en condiciones de alta humedad",
          "Usar boquillas de fine mist para cobertura uniforme",
          "Volumen de aplicación: 300-400 L/ha",
          "Aplicar al atardecer para mejor sobrevivencia del hongo"
        ],
        precauciones: "No aplicar con temperaturas superiores a 35°C. Compatible con большинство fertilizantes foliares."
      }
    },
    {
      id: 4,
      nombre: "Piricularia o Añublo",
      nombreCientifico: "Pyricularia oryzae",
      descripcion: "Hongo que causa lesiones en hojas, tallos y cuello del arroz, pudiendo destruir cosechas enteras.",
      imagen: "🍄",
      alternativa: "Extracto de nim y manejo biológico",
      modoUso: {
        titulo: "Uso de Extracto de Nim (Azadirachta indica)",
        pasos: [
          "Preparar extracto al 5% (50ml de concentrado por litro de agua)",
          "Aplicar preventivamente desde macollamiento",
          "Repetir cada 10-14 días en condiciones favorables al hongo",
          "Agregar un tensoactivo natural para mejor adherencia",
          "Alternar con otros biocontroladores para evitar resistencia"
        ],
        precauciones: "No aplicar en horas de sol intenso. Esperar 4 horas sin lluvia después de aplicar."
      }
    },
    {
      id: 5,
      nombre: "Tripes",
      nombreCientifico: "Stenchaetothrips biformis",
      descripcion: "Insectos pequeños que succionan la savia de las hojas, causando plataje plateado y enrollamiento.",
      imagen: "🐜",
      alternativa: "Depredadores naturales y jabones insecticidas",
      modoUso: {
        titulo: "Control con Jabón Insecticida Natural",
        pasos: [
          "Mezclar 20-30g de jabón natural rallado por litro de agua",
          "Agregar unas gotas de aceite vegetal como adherente",
          "Aplicar cubriendo bien el envés de las hojas",
          "Repetir cada 5-7 días mientras persistan los trips",
          "Combinar con liberación de chinches depredadores (Orius spp.)"
        ],
        precauciones: "Probar primero en pocas plantas. Puede causar fitotoxicidad en variedades sensibles."
      }
    },
    {
      id: 6,
      nombre: "Nemátodos",
      nombreCientifico: "Meloidogyne spp.",
      descripcion: "Gusanos microscópicos que atacan las raíces, causando agallas y reducción de nutrientes.",
      imagen: "🔬",
      alternativa: "Solarización y control biológico con Paecilomyces",
      modoUso: {
        titulo: "Solarización + Paecilomyces lilacinus",
        pasos: [
          "Para solarización: cubrir suelo húmedo con plástico transparente por 4-6 semanas",
          "Aplicar P. lilacinus al suelo a razón de 1x10⁸ ufc/g",
          "Incorporar al sustrato o aplicar en drench",
          "Aplicar 2-3 veces por temporada, espaciado 30 días",
          "Mantener materia orgánica para alimentar al hongo"
        ],
        precauciones: "No combinar solarización con aplicación directa de biocontrol en la misma área."
      }
    }
  ];

  /**
   * Abre el modal de modo de uso
   * @param {number} plagaId - ID de la plaga
   */
  const abrirModoUso = (plagaId, e) => {
    e.stopPropagation();
    setModoUsoAbierto(plagaId);
  };

  /**
   * Cierra el modal de modo de uso
   */
  const cerrarModoUso = () => {
    setModoUsoAbierto(null);
  };

  return (
    <div className="dashboard-container">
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

              {/* Botón de Modo de Uso */}
              <button 
                className="btn-modo-uso"
                onClick={(e) => abrirModoUso(plaga.id, e)}
              >
                📖 Modo de uso
              </button>
              
              <span className="click-hint">
                {plagaSeleccionada === plaga.id ? '▲ Ocultar detalles' : '▼ Ver más información'}
              </span>
            </div>
          </div>
        ))}
      </main>

      {/* Modal de Modo de Uso */}
      {modoUsoAbierto && (
        <div className="modal-overlay" onClick={cerrarModoUso}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={cerrarModoUso}>✕</button>
            
            {(() => {
              const plaga = plagasArroz.find(p => p.id === modoUsoAbierto);
              if (!plaga || !plaga.modoUso) return null;
              return (
                <>
                  <div className="modal-header">
                    <span className="modal-icon">{plaga.imagen}</span>
                    <div>
                      <h2>{plaga.modoUso.titulo}</h2>
                      <p className="modal-subtitle">Para: {plaga.nombre}</p>
                    </div>
                  </div>
                  
                  <div className="modal-body">
                    <h3>📋 Pasos de Aplicación:</h3>
                    <ol className="pasos-list">
                      {plaga.modoUso.pasos.map((paso, index) => (
                        <li key={index}>{paso}</li>
                      ))}
                    </ol>
                    
                    <div className="precauciones-section">
                      <h3>⚠️ Precauciones:</h3>
                      <p>{plaga.modoUso.precauciones}</p>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Footer informativo */}
      <footer className="dashboard-footer">
        <p>💚 Promote ecological farming practices for a sustainable future in Casanare, Colombia</p>
      </footer>
    </div>
  );
}

export default Dashboard;
