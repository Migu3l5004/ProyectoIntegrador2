import { useState } from 'react';
import NavigationVista from '../jsxVistas/NavigationVista';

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
  const handleLogoutClick = () => {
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
        handleLogoutClick();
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
    <NavigationVista 
      currentView={currentView} 
      onNavigate={handleNavClick}
      userData={userData}
      onLogout={handleLogoutClick}
      isOpen={isOpen}
      onToggle={onToggle}
      isUserMenuOpen={isUserMenuOpen}
      toggleUserMenu={toggleUserMenu}
      handleUserMenuClick={handleUserMenuClick}
    />
  );
}

export default Navigation;