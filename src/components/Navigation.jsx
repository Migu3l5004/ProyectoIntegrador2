import { useState } from 'react';
import './Navigation.css';

/**
 * Navigation - Componente de navegación lateral
 * Diseño Mobile-First con menú hamburguesa para móviles
 * Colores ecológicos en tonos verdes
 */
function Navigation({ 
  currentView, 
  onNavigate, 
  userData, 
  onLogout,
  isOpen,
  onToggle
}) {
  
  /**
   * Maneja el clic en un elemento del menú
   * @param {string} view - La vista a la que navegar
   */
  const handleNavClick = (view) => {
    onNavigate(view);
    // Cerrar menú en móvil después de seleccionar
    if (window.innerWidth <= 768) {
      onToggle();
    }
  };

  /**
   * Maneja el cierre de sesión
   */
  const handleLogout = () => {
    onLogout();
    // Cerrar menú en móvil
    if (window.innerWidth <= 768) {
      onToggle();
    }
  };

  return (
    <>
      {/* Botón hamburguesa para móvil */}
      <button 
        className={`nav-toggle ${isOpen ? 'active' : ''}`}
        onClick={onToggle}
        aria-label="Menú de navegación"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Overlay para cerrar menú en móvil */}
      <div 
        className={`nav-overlay ${isOpen ? 'active' : ''}`}
        onClick={onToggle}
      />

      {/* Barra de navegación lateral */}
      <nav className={`navigation-container ${isOpen ? 'open' : ''}`}>
        {/* Header con logo */}
        <div className="nav-header">
          <div className="nav-logo">
            <div className="nav-logo-icon">🌱</div>
            <div>
              <div className="nav-logo-text">EcoArroz</div>
              <div className="nav-logo-subtitle">Gestión Ecológica</div>
            </div>
          </div>
        </div>

        {/* Menú de navegación */}
        <div className="nav-menu">
          <button 
            className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavClick('dashboard')}
          >
            <span className="nav-icon">📋</span>
            <span>Catálogo MIP</span>
          </button>

          <button 
            className={`nav-item ${currentView === 'classroom' ? 'active' : ''}`}
            onClick={() => handleNavClick('classroom')}
          >
            <span className="nav-icon">📚</span>
            <span>Aula Virtual</span>
          </button>
        </div>

        {/* Footer con usuario y cerrar sesión */}
        <div className="nav-footer">
          <div className="nav-user">
            <div className="nav-user-avatar">👤</div>
            <div className="nav-user-info">
              <div className="nav-user-name">
                {userData?.nombreCompleto || 'Usuario'}
              </div>
              {userData?.nombreFinca && (
                <div className="nav-user-farm">
                  🏡 {userData.nombreFinca}
                </div>
              )}
            </div>
          </div>

          <button 
            className="nav-logout"
            onClick={handleLogout}
          >
            <span>🚪</span>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navigation;
