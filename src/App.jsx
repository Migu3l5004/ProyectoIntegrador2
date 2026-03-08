import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MainLayout from './components/MainLayout';
import VirtualClassroom from './components/VirtualClassroom';

/**
 * Componente principal App
 * Maneja la navegación entre Login, Register y las vistas del dashboard
 */
function App() {
  // Estados para navegación
  // 'login' = mostrar Login
  // 'register' = mostrar Register
  // 'dashboard' = mostrar Catálogo MIP
  // 'classroom' = mostrar Aula Virtual
  const [vistaActual, setVistaActual] = useState('login');
  
  // Datos del usuario logueado
  const [userData, setUserData] = useState(null);

  // Estado para el menú de navegación móvil
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Funciones de navegación
  const handleSwitchToRegister = () => {
    setVistaActual('register');
  };

  const handleSwitchToLogin = () => {
    setVistaActual('login');
  };

  // Manejar login exitoso
  const handleLoginExito = (data) => {
    setUserData(data);
    setVistaActual('dashboard');
  };

  // Manejar cierre de sesión
  const handleLogout = () => {
    setUserData(null);
    setVistaActual('login');
    setIsNavOpen(false);
  };

  // Manejar navegación entre vistas
  const handleNavigate = (view) => {
    setVistaActual(view);
  };

  // Toggle menú móvil
  const handleToggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  // Renderizar vista autenticada (con menú de navegación)
  const renderAuthenticatedView = () => {
    switch (vistaActual) {
      case 'dashboard':
        return <Dashboard userData={userData} onLogout={handleLogout} />;
      case 'classroom':
        return <VirtualClassroom userData={userData} />;
      default:
        return <Dashboard userData={userData} onLogout={handleLogout} />;
    }
  };

  // Renderizar según la vista actual
  return (
    <>
      {vistaActual === 'login' && (
        <Login 
          onSwitchToRegister={handleSwitchToRegister} 
          onLoginExito={handleLoginExito}
        />
      )}
      
      {vistaActual === 'register' && (
        <Register onSwitchToLogin={handleSwitchToLogin} />
      )}
      
      {(vistaActual === 'dashboard' || vistaActual === 'classroom') && (
        <MainLayout
          currentView={vistaActual}
          onNavigate={handleNavigate}
          userData={userData}
          onLogout={handleLogout}
          isNavOpen={isNavOpen}
          onToggleNav={handleToggleNav}
        >
          {renderAuthenticatedView()}
        </MainLayout>
      )}
    </>
  );
}

export default App;
