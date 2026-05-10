import { useState } from 'react';
import MainLayouVista from '../jsxVistas/MainLayouVista';

/**
 * MainLayout - Componente contenedor principal
 * Combina la navegación con el contenido principal
 * Maneja el estado del menú móvil y la navegación entre vistas
 */
function MainLayout({ children, currentView, userData, onLogout, onNavigate, isNavOpen: parentIsNavOpen, onToggleNav }) {
  // Estado para controlar si el menú lateral está abierto (en móvil)
  const [isNavOpen, setIsNavOpen] = useState(parentIsNavOpen || false);

  // Handler para navegar
  const handleNavigate = (view) => {
    onNavigate(view);
    // Cerrar menú en móvil después de navegar
    if (window.innerWidth <= 768) {
      setIsNavOpen(false);
    }
  };

  // Handler para logout
  const handleLogout = () => {
    onLogout();
    setIsNavOpen(false);
  };

  // Toggle del menú
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
    if (onToggleNav) onToggleNav();
  };

  // Renderizar la vista actual (children ya viene del padre)
  const renderCurrentView = () => {
    return children;
  };

  return (
    <MainLayouVista 
      currentView={currentView}
      onNavigate={handleNavigate}
      userData={userData}
      onLogout={handleLogout}
      isNavOpen={isNavOpen}
      onToggleNav={toggleNav}
    >
      {/* Renderiza la vista actual */}
      {renderCurrentView()}
    </MainLayouVista>
  );
}

export default MainLayout;