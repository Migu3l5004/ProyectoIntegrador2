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
  // Estado para el menú de usuario (dropdown)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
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
    setIsUserMenuOpen(false);
    onLogout();
    // Cerrar menú en móvil
    if (window.innerWidth <= 768) {
      onToggle();
    }
  };

  /**
   * Alterna el menú de usuario
   */
  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  /**
   * Maneja clic en opciones del menú de usuario
   * @param {string} option - Opción seleccionada
   */
  const handleUserMenuClick = (option) => {
    setIsUserMenuOpen(false);
    switch (option) {
      case 'perfil':
        onNavigate('perfil');
        break;
      case 'configuracion':
        onNavigate('configuracion');
        break;
      case 'cerrar':
        handleLogout();
        break;
      default:
        break;
    }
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
          {/* Menú de usuario con dropdown */}
          <div className="nav-user-menu-container">
            <button 
              className="nav-user-button"
              onClick={toggleUserMenu}
              aria-expanded={isUserMenuOpen}
            >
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
              <span className={`nav-user-arrow ${isUserMenuOpen ? 'open' : ''}`}>▼</span>
            </button>
            
            {/* Dropdown del menú de usuario */}
            <div className={`nav-user-dropdown ${isUserMenuOpen ? 'open' : ''}`}>
              <button 
                className="dropdown-item"
                onClick={() => handleUserMenuClick('perfil')}
              >
                <span className="dropdown-icon">👤</span>
                <span>Perfil del usuario</span>
              </button>
              <button 
                className="dropdown-item"
                onClick={() => handleUserMenuClick('configuracion')}
              >
                <span className="dropdown-icon">⚙️</span>
                <span>Configuración</span>
              </button>
              <div className="dropdown-divider"></div>
              <button 
                className="dropdown-item dropdown-item-danger"
                onClick={() => handleUserMenuClick('cerrar')}
              >
                <span className="dropdown-icon">🚪</span>
                <span>Cerrar sesión</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navigation;
