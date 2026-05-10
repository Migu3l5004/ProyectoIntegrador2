import '../styles/MainLayout.css';
import Navigation from '../components/Navigation';

function MainLayouVista({ 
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
export default MainLayouVista;