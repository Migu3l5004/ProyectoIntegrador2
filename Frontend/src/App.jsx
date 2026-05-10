/**
 * ============================================================
 * COMPONENTE PRINCIPAL - App.jsx
 * ============================================================
 * 
 * Componente raíz de la aplicación EcoArroz (frontend React).
 * 
 * Funciona como un "router manual" basado en estado, controlando
 * qué vista se muestra al usuario según su estado de autenticación:
 * 
 *  - Sin autenticar: Login o Register
 *  - Autenticado:    Dashboard (Catálogo MIP) o VirtualClassroom (Aula Virtual)
 *                    envueltos en MainLayout (con navegación lateral)
 * 
 * Gestiona el estado global de:
 *  - vistaActual  → Vista/pantalla visible ('login' | 'register' | 'dashboard' | 'classroom')
 *  - userData     → Datos del usuario autenticado (null si no ha iniciado sesión)
 *  - isNavOpen    → Estado del menú hamburguesa para diseño responsive
 */

import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import MainLayout from './components/MainLayout';
import VirtualClassroom from './components/VirtualClassroom';
import Perfil from './components/Perfil';
import Configuracion from './components/Configuracion';
import RegistrosList from './components/RegistrosList';
import RegistroWizard from './components/RegistroWizard';
import 'boxicons/css/boxicons.min.css';

function App() {
  // ─── Estado de la aplicación ─────────────────────────────
  
  // Vista actual que se renderiza (controla la navegación)
  const [vistaActual, setVistaActual] = useState('login');
  
  // Datos del usuario autenticado (id, nombreCompleto, nombreFinca, correo)
  const [userData, setUserData] = useState(null);

  // Controla si el menú lateral está abierto (responsive mobile)
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Estado para los registros de campo
  const [registros, setRegistros] = useState([]);

  // ─── Handlers de navegación ──────────────────────────────

  /** Navega a la vista de registro */
  const handleSwitchToRegister = () => {
    setVistaActual('register');
  };

  /** Navega a la vista de login */
  const handleSwitchToLogin = () => {
    setVistaActual('login');
  };

  /**
   * Se ejecuta cuando el login es exitoso.
   * Almacena los datos del usuario y redirige al dashboard.
   * @param {Object} data - Datos del usuario devueltos por la API
   */
  const handleLoginExito = (data) => {
    setUserData(data);
    setVistaActual('dashboard');
  };

  /**
   * Cierra la sesión del usuario actual.
   * Limpia los datos de usuario y regresa al login.
   */
  const handleLogout = () => {
    setUserData(null);
    setVistaActual('login');
    setIsNavOpen(false);
  };

  /**
   * Navega entre las vistas del dashboard (Catálogo MIP, Aula Virtual, etc.)
   * @param {string} view - Nombre de la vista destino
   */
  const handleNavigate = (view) => {
    setVistaActual(view);
  };

  /** Alterna el estado del menú lateral (abrir/cerrar) */
  const handleToggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  // ─── Handler para actualizar datos del usuario ─────────────
  const handleUpdateUser = (updatedData) => {
    setUserData(updatedData);
  };

  // ─── Handler para guardar un nuevo registro ─────────────
  const handleGuardarRegistro = (nuevoRegistro) => {
    const registroConFecha = {
      ...nuevoRegistro,
      fecha: new Date().toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setRegistros(prev => [registroConFecha, ...prev]);
  };

  // ─── Render de vistas autenticadas ───────────────────────
  // Determina qué componente interno mostrar dentro del MainLayout
  const renderAuthenticatedView = () => {
    switch (vistaActual) {
      case 'dashboard':
        return <Dashboard userData={userData} onNavigate={handleNavigate} />;
      case 'classroom':
        return <VirtualClassroom userData={userData} />;
      case 'perfil':
        return <Perfil userData={userData} onUpdateUser={handleUpdateUser} />;
      case 'configuracion':
        return <Configuracion userData={userData} onLogout={handleLogout} />;
      case 'registros':
        return <RegistrosList userData={userData} onNavigate={handleNavigate} registros={registros} />;
      case 'registro-nuevo':
        return <RegistroWizard userData={userData} onNavigate={handleNavigate} onGuardarRegistro={handleGuardarRegistro} />;
      default:
        return <Dashboard userData={userData} onNavigate={handleNavigate} />;
    }
  };

  // ─── Render principal ────────────────────────────────────
  // Se muestran condicionalmente las vistas según vistaActual:
  //  - Login y Register son vistas independientes (sin navegación lateral)
  //  - Dashboard, Classroom, Perfil y Configuracion se envuelven dentro de MainLayout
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
      
      {['dashboard', 'classroom', 'perfil', 'configuracion', 'registros', 'registro-nuevo'].includes(vistaActual) && (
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
