import './VirtualClassroom.css';

/**
 * VirtualClassroom - Componente temporal de Aula Virtual
 * Muestra un mensaje de "Próximamente" con información sobre las futuras funcionalidades
 * de educación ambiental para el sistema de gestión ecológica
 */
function VirtualClassroom({ userData }) {
  return (
    <div className="virtual-classroom-container">
      {/* Elementos decorativos de fondo */}
      <span className="classroom-bg-element bg-leaf-1">🌿</span>
      <span className="classroom-bg-element bg-leaf-2">🍃</span>
      <span className="classroom-bg-element bg-leaf-3">🌱</span>
      <span className="classroom-bg-element bg-leaf-4">☘️</span>

      {/* Tarjeta principal */}
      <div className="classroom-card">
        {/* Icono */}
        <div className="classroom-icon">📚</div>
        
        {/* Título */}
        <h1 className="classroom-title">Aula Virtual</h1>
        <p className="classroom-subtitle">Cápsulas de Educación Ambiental</p>
        
        {/* Descripción */}
        <p className="classroom-description">
          Estamos trabajando para traeerte contenido educativo sobre manejo integrado de plagas 
          y agricultura ecológica. ¡Muy pronto podrás aprender con nosotros!
        </p>

        {/* Características upcoming */}
        <div className="classroom-features">
          <div className="classroom-feature">
            <span className="classroom-feature-icon">🎬</span>
            <span className="classroom-feature-text">Videos tutoriales sobre control biológico</span>
          </div>
          
          <div className="classroom-feature">
            <span className="classroom-feature-icon">📖</span>
            <span className="classroom-feature-text">Guías prácticas de agricultura sostenible</span>
          </div>
          
          <div className="classroom-feature">
            <span className="classroom-feature-icon">🧪</span>
            <span className="classroom-feature-text">Casos de estudio de agricultores locales</span>
          </div>
        </div>

        {/* Badge de construcción */}
        <div className="classroom-badge">
          <span className="classroom-badge-icon">🔧</span>
          <span>En construcción</span>
        </div>
      </div>
    </div>
  );
}

export default VirtualClassroom;
