import '../styles/Dashboard.css';

function DashboardVista({ 
    plaga,
    plagaSeleccionada,
    setPlagaSeleccionada,
    modoUsoAbierto,
    abrirModoUso,
    cerrarModoUso,
    plagasArroz

 }) {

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
            <div className="plaga-imagen"></div>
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

export default DashboardVista;

 