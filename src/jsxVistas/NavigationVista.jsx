import '../styles/Navigation.css';

function NavigationVista({
    isOpen,
    onToggle,
    currentView,
    onNavigate,
    userData,
    onLogout,
    isUserMenuOpen,
    toggleUserMenu,
    handleUserMenuClick
}) {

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
            <div className="nav-logo-icon">🪴</div>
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
            onClick={() => onNavigate('dashboard')}
          >
            <span className="nav-icon">📋</span>
            <span>Catálogo MIP</span>
          </button>

          <button 
            className={`nav-item ${currentView === 'classroom' ? 'active' : ''}`}
            onClick={() => onNavigate('classroom')}
          >
            <span className="nav-icon">📚</span>
            <span>Aula Virtual</span>
          </button>
          <button 
                className="nav-item"
                onClick={() => handleUserMenuClick('configuracion')}
              >
                <img className="dropdown-icon" src='C:\Proyecto integrador\proyecto_integrador\src\assets\ajustes.png' alt="" />
                <span>Configuración</span>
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
export default NavigationVista;