import './MainLayout.css';
import Navigation from './Navigation';

/**
 * MainLayout - Componente contenedor principal
 * Combina la navegación con el contenido principal
 * Maneja el estado del menú móvil y la navegación entre vistas
 */
function MainLayout({ 
  children, 
  currentView, 
  onNavigate, 
  userData, 
  onLogout,
  isNavOpen,
  onToggleNav 
}) {
  return (
    <div className="main-layout">
      {/* Componente de navegación */}
      <Navigation
        currentView={currentView}
        onNavigate={onNavigate}
        userData={userData}
        onLogout={onLogout}
        isOpen={isNavOpen}
        onToggle={onToggleNav}
      />
      
      {/* Contenido principal */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;
