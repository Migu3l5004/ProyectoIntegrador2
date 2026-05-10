import '../styles/VirtualClassroom.css';
import busquedaIcon from '../assets/busqueda.png';
function VirtualClassroomVista({
    busqueda,
    setBusqueda,
    videosFiltrados,
    abrirVideo,
    videoSeleccionado,
    cerrarVideo
}) {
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
          <span className="search-icon"><img src={busquedaIcon} alt="Buscar" /></span>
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

export default VirtualClassroomVista;