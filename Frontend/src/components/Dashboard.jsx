import DashboardVista from '../jsxVistas/DashboardVista';


/**
 * Dashboard - Pantalla principal después del login
 * Muestra la landing page de bienvenida con opción de iniciar registro
 */
function Dashboard({ userData, onNavigate }) {
  return (
    <DashboardVista 
      userData={userData}
      onNavigate={onNavigate}
    />
  );
}
export default Dashboard;