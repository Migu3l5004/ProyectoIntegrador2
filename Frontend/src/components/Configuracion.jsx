import { useState } from 'react';
import ConfiguracionVista from '../jsxVistas/confiVista';

// URL del backend para tu sistema de gestión en Casanare
const API_URL = 'http://localhost:5000/api';

/**
 * Componente Contenedor - Maneja la lógica de negocio y el estado
 */

// --- ESTADOS ---
function Configuracion({ userData, onLogout }) {
  
  
  // actualizar contraseña
  const [passwordData, setPasswordData] = useState({
      passwordActual: '',
      nuevaPassword: '',
      confirmarPassword: ''
  });

  const [notificaciones, setNotificaciones] = useState({
    email: true,
    sms: false,
    plagasAlerta: true,
    consejosSemana: true
  });

  const [notificacion, setNotificacion] = useState(null);
  const [guardando, setGuardando] = useState(false);

  // --- FUNCIONES MANEJADORAS ---

  /**
   * Actualiza el estado de los campos de texto
   */
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Cambia los switches de notificación
   */
  const handleNotificacionChange = (campo) => {
    setNotificaciones(prev => ({
      ...prev,
      [campo]: !prev[campo]
    }));
  };

  /**
   * Lógica para enviar la nueva contraseña al servidor
   */
  const handleGuardarPassword = async () => {
    // Validaciones básicas
    if (passwordData.nuevaPassword !== passwordData.confirmarPassword) {
      setNotificacion({ tipo: 'error', mensaje: 'Las contraseñas no coinciden' });
      setTimeout(() => setNotificacion(null), 3000);
      return;
    }

    if (passwordData.nuevaPassword.length < 6) {
      setNotificacion({ tipo: 'error', mensaje: 'La contraseña debe tener al menos 6 caracteres' });
      setTimeout(() => setNotificacion(null), 3000);
      return;
    }

    setGuardando(true);
    
    try {
      const response = await fetch(`${API_URL}/cambiar-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          usuarioId: userData.id,
          passwordActual: passwordData.passwordActual,
          nuevaPassword: passwordData.nuevaPassword
        })
      });

      const result = await response.json();

      if (result.success) {
        setPasswordData({ passwordActual: '', nuevaPassword: '', confirmarPassword: '' });
        setNotificacion({ tipo: 'success', mensaje: '¡Contraseña actualizada correctamente!' });
      } else {
        setNotificacion({ tipo: 'error', mensaje: result.message || 'Error al cambiar la contraseña' });
      }
    } catch (error) {
      console.error('Error al cambiar contraseña:', error);
      setNotificacion({ tipo: 'error', mensaje: 'Error de conexión con el servidor' });
    } finally {
      setGuardando(false);
      setTimeout(() => setNotificacion(null), 3000);
    }
  };

  /**
   * Guarda las preferencias de alertas de plagas y consejos
   */
  const handleGuardarNotificaciones = () => {
    setGuardando(true);
    // Simulación de guardado de preferencias
    setTimeout(() => {
      setGuardando(false);
      setNotificacion({ tipo: 'success', mensaje: '¡Preferencias guardadas!' });
      setTimeout(() => setNotificacion(null), 3000);
    }, 1000);
  };

  // --- RENDERIZADO ---
  // Inyectamos todos los estados y funciones a la Vista mediante props
  return (
    <ConfiguracionVista 
      passwordData={passwordData}
      notificaciones={notificaciones}
      notificacion={notificacion}
      guardando={guardando}
      handlePasswordChange={handlePasswordChange}
      handleNotificacionChange={handleNotificacionChange}
      handleGuardarPassword={handleGuardarPassword}
      handleGuardarNotificaciones={handleGuardarNotificaciones}
      onLogout={onLogout}
    />
  );
}

export default Configuracion;