// URL del backend
const API_URL = 'http://localhost:5000/api';

import { useState } from 'react';
import './Configuracion.css';

/**
 * Configuracion - Componente para configuración de la cuenta
 * Permite cambiar contraseñas, notificaciones y preferencias
 */
function Configuracion({ userData, onLogout }) {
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

  // Estados para UI
  const [notificacion, setNotificacion] = useState(null);
  const [guardando, setGuardando] = useState(false);

  /**
   * Maneja cambios en campos de contraseña
   */
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Maneja cambios en toggles de notificación
   */
  const handleNotificacionChange = (campo) => {
    setNotificaciones(prev => ({
      ...prev,
      [campo]: !prev[campo]
    }));
  };

  /**
   * Guarda cambios de contraseña
   */
  const handleGuardarPassword = async () => {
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
      const response = await fetch('http://localhost:5000/api/cambiar-password', {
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
   * Guarda preferencias de notificación
   */
  const handleGuardarNotificaciones = () => {
    setGuardando(true);
    setTimeout(() => {
      setGuardando(false);
      setNotificacion({ tipo: 'success', mensaje: '¡Preferencias guardadas!' });
      setTimeout(() => setNotificacion(null), 3000);
    }, 1000);
  };

  return (
    <div className="configuracion-container">
      {/* Header */}
      <header className="configuracion-header">
        <h1>⚙️ Configuración</h1>
        <p>Administra tu cuenta y preferencias</p>
      </header>

      {/* Notificación */}
      {notificacion && (
        <div className={`notificacion notificacion-${notificacion.tipo}`}>
          {notificacion.tipo === 'success' && '✅ '}
          {notificacion.tipo === 'error' && '❌ '}
          {notificacion.mensaje}
        </div>
      )}

      {/* Contenido principal */}
      <main className="configuracion-content">
        {/* Sección: Cambiar Contraseña */}
        <section className="config-seccion">
          <h2>🔐 Cambiar Contraseña</h2>
          
          <div className="form-group">
            <label htmlFor="passwordActual">Contraseña Actual</label>
            <input
              type="password"
              id="passwordActual"
              name="passwordActual"
              value={passwordData.passwordActual}
              onChange={handlePasswordChange}
              placeholder="Ingresa tu contraseña actual"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nuevaPassword">Nueva Contraseña</label>
              <input
                type="password"
                id="nuevaPassword"
                name="nuevaPassword"
                value={passwordData.nuevaPassword}
                onChange={handlePasswordChange}
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmarPassword">Confirmar Contraseña</label>
              <input
                type="password"
                id="confirmarPassword"
                name="confirmarPassword"
                value={passwordData.confirmarPassword}
                onChange={handlePasswordChange}
                placeholder="Repite la nueva contraseña"
              />
            </div>
          </div>

          <button 
            className="btn-primary"
            onClick={handleGuardarPassword}
            disabled={guardando || !passwordData.passwordActual || !passwordData.nuevaPassword}
          >
            {guardando ? '⏳ Guardando...' : '🔒 Actualizar Contraseña'}
          </button>
        </section>

        {/* Sección: Preferencias de Notificación */}
        <section className="config-seccion">
          <h2>🔔 Preferencias de Notificación</h2>
          <p className="section-desc">
            Configura cómo y cuándo quieres recibir notificaciones.
          </p>

          <div className="toggle-list">
            <div className="toggle-item">
              <div className="toggle-info">
                <span className="toggle-icon">📧</span>
                <div>
                  <span className="toggle-label">Notificaciones por Email</span>
                  <span className="toggle-desc">Recibe actualizaciones importantes por correo</span>
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificaciones.email}
                  onChange={() => handleNotificacionChange('email')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="toggle-item">
              <div className="toggle-info">
                <span className="toggle-icon">📱</span>
                <div>
                  <span className="toggle-label">Mensajes de Texto (SMS)</span>
                  <span className="toggle-desc">Alertas rápidas a tu teléfono</span>
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificaciones.sms}
                  onChange={() => handleNotificacionChange('sms')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="toggle-item">
              <div className="toggle-info">
                <span className="toggle-icon">⚠️</span>
                <div>
                  <span className="toggle-label">Alertas de Plagas</span>
                  <span className="toggle-desc">Notificaciones sobre nuevas plagas detectadas</span>
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificaciones.plagasAlerta}
                  onChange={() => handleNotificacionChange('plagasAlerta')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="toggle-item">
              <div className="toggle-info">
                <span className="toggle-icon">💡</span>
                <div>
                  <span className="toggle-label">Consejos de la Semana</span>
                  <span className="toggle-desc">Tips semanales sobre manejo ecológico</span>
                </div>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={notificaciones.consejosSemana}
                  onChange={() => handleNotificacionChange('consejosSemana')}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>

          <button 
            className="btn-primary"
            onClick={handleGuardarNotificaciones}
            disabled={guardando}
          >
            {guardando ? '⏳ Guardando...' : '💾 Guardar Preferencias'}
          </button>
        </section>

        {/* Sección: Zona Peligrosa */}
        <section className="config-seccion config-danger">
          <h2>⚠️ Zona de Peligro</h2>
          <p className="section-desc">
            Acciones irreversibles. Por favor, actúa con precaución.
          </p>

          <div className="danger-actions">
            <div className="danger-item">
              <div>
                <span className="danger-label">Cerrar Sesión en Todos los Dispositivos</span>
                <span className="danger-desc">Terminará todas las sesiones activas excepto la actual.</span>
              </div>
              <button className="btn-danger-outline">
                Cerrar Sesiones
              </button>
            </div>

            <div className="danger-item">
              <div>
                <span className="danger-label">Eliminar Cuenta</span>
                <span className="danger-desc">Esta acción eliminará permanentemente todos tus datos.</span>
              </div>
              <button className="btn-danger" onClick={onLogout}>
                Eliminar Cuenta
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Configuracion;
