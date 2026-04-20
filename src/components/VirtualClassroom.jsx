import { useState } from 'react';
import './VirtualClassroom.css';

/**
 * VirtualClassroom - Aula Virtual con videos educativos
 * Muestra videos embebidos de YouTube relacionados con alternativas biológicas
 * para el control de plagas en cultivos de arroz
 */
function VirtualClassroom({ userData }) {
  // Estado para el video seleccionado
  const [videoSeleccionado, setVideoSeleccionado] = useState(null);
  
  // Estado para el término de búsqueda
  const [busqueda, setBusqueda] = useState('');

  /**
   * Datos de videos relacionados con las alternativas biológicas
   * Videos de YouTube embebidos sobre control biológico en arroz
   */
  const videosEducativos = [
    {
      id: 1,
      titulo: "Control Biológico con Beauveria bassiana",
      descripcion: "Aprende cómo aplicar el hongo Beauveria bassiana para el control de insectos plagas en arroz.",
      categoria: "Control Biológico",
      alternativaId: 1,
      youtubeId: "dQw4w9WgXcQ", // Placeholder - reemplazar con ID real
      duracion: "8:45",
      icono: "🍄"
    },
    {
      id: 2,
      titulo: "Uso de Trichogramma en el Control de Plagas",
      descripcion: "Técnicas de liberación de avispas Trichogramma para controlar gusanos en cultivos.",
      categoria: "Control Biológico",
      alternativaId: 2,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "12:30",
      icono: "🐝"
    },
    {
      id: 3,
      titulo: "Lecanicillium lecanii: Aplicación y Beneficios",
      descripcion: "Guía completa para usar el hongo Lecanicillium lecanii contra sogatas.",
      categoria: "Hongos Entomopatógenos",
      alternativaId: 3,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "10:15",
      icono: "🦠"
    },
    {
      id: 4,
      titulo: "Extracto de Nim: Preparación y Uso",
      descripcion: "Cómo preparar y aplicar extracto de nim para el control de enfermedades fúngicas.",
      categoria: "Bioinsectidas",
      alternativaId: 4,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "15:20",
      icono: "🌿"
    },
    {
      id: 5,
      titulo: "Jabones Insecticidas Naturales",
      descripcion: "Tutorial para preparar jabones insecticidas caseros para trips y otros insectos.",
      categoria: "Preparación Casera",
      alternativaId: 5,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "7:00",
      icono: "🧼"
    },
    {
      id: 6,
      titulo: "Solarización del Suelo y Control de Nemátodos",
      descripcion: "Técnica de solarización combinada con Paecilomyces para eliminar nemátodos.",
      categoria: "Manejo del Suelo",
      alternativaId: 6,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "11:45",
      icono: "☀️"
    },
    {
      id: 7,
      titulo: "Introducción al Manejo Integrado de Plagas (MIP)",
      descripcion: "Conceptos básicos del MIP y su importancia en la agricultura sostenible.",
      categoria: "Educación",
      youtubeId: "dQw4w9WgXcQ",
      duracion: "14:30",
      icono: "📚"
    },
    {
      id: 8,
      titulo: "Agricultura Ecológica en Casanare",
      descripcion: "Casos de éxito de agricultores locales usando métodos ecológicos.",
      categoria: "Casos de Éxito",
      youtubeId: "dQw4w9WgXcQ",
      duracion: "18:00",
      icono: "🏆"
    }
  ];

  /**
   * Filtra los videos según la búsqueda
   */
  const videosFiltrados = videosEducativos.filter(video => 
    video.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    video.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
    video.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  /**
   * Abre el modal con el video seleccionado
   * @param {Object} video - Video a reproducir
   */
  const abrirVideo = (video) => {
    setVideoSeleccionado(video);
  };

  /**
   * Cierra el modal del video
   */
  const cerrarVideo = () => {
    setVideoSeleccionado(null);
  };

  return (
    <div className="virtual-classroom-container">
      {/* Header del Aula Virtual */}
      <header className="classroom-header">
        <div className="header-info">
          <h1>📚 Aula Virtual</h1>
          <p>Cápsulas de educación ambiental sobre control biológico</p>
        </div>
        
        {/* Barra de búsqueda */}
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar videos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      {/* Contador de videos */}
      <div className="videos-count">
        <span>{videosFiltrados.length} videos disponibles</span>
      </div>

      {/* Grid de videos */}
      <main className="videos-grid">
        {videosFiltrados.length > 0 ? (
          videosFiltrados.map((video) => (
            <div 
              key={video.id} 
              className="video-card"
              onClick={() => abrirVideo(video)}
            >
              {/* Thumbnail del video */}
              <div className="video-thumbnail">
                <img 
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                  alt={video.titulo}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="video-thumbnail-fallback" style={{display: 'none'}}>
                  {video.icono}
                </div>
                <div className="video-duration">{video.duracion}</div>
                <div className="play-button">▶</div>
              </div>
              
              {/* Info del video */}
              <div className="video-info">
                <span className="video-category">{video.categoria}</span>
                <h3>{video.titulo}</h3>
                <p>{video.descripcion}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <p>No se encontraron videos para "{busqueda}"</p>
            <button onClick={() => setBusqueda('')} className="btn-clear-search">
              Limpiar búsqueda
            </button>
          </div>
        )}
      </main>

      {/* Modal de Video */}
      {videoSeleccionado && (
        <div className="video-modal-overlay" onClick={cerrarVideo}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={cerrarVideo}>✕</button>
            
            {/* Video embebido */}
            <div className="video-embed-container">
              <iframe
                src={`https://www.youtube.com/embed/${videoSeleccionado.youtubeId}?autoplay=1`}
                title={videoSeleccionado.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            
            {/* Info del video */}
            <div className="video-modal-info">
              <span className="video-category">{videoSeleccionado.categoria}</span>
              <h2>{videoSeleccionado.titulo}</h2>
              <p>{videoSeleccionado.descripcion}</p>
              <div className="video-meta">
                <span>⏱️ Duración: {videoSeleccionado.duracion}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer informativo */}
      <footer className="classroom-footer">
        <p>💚 Aprende más sobre agricultura ecológica y contribuye a un futuro sostenible en Casanare</p>
      </footer>
    </div>
  );
}

export default VirtualClassroom;
