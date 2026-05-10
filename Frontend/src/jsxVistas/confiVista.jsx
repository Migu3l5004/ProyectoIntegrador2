import '../styles/Configuracion.css';
import claveIcon from '../assets/clave-de-usuario.png';

/**
 * Componente Presentacional (Solo Vista)
 */
function ConfiguracionVista({ 
  passwordData, 
  notificaciones, 
  notificacion, 
  guardando, 
  handlePasswordChange, 
  handleNotificacionChange, 
  handleGuardarPassword, 
  handleGuardarNotificaciones, 
  onLogout 
  
}) {
  
  return (
    <div className="configuracion-container">
      {/* Header */}
      <header className="configuracion-header">
        <h1><img src={claveIcon} alt="Clave" /> Configuración</h1>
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
          <h2> Cambiar Contraseña</h2>
          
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
            {guardando ? '⏳ Guardando...' : 'Actualizar Contraseña'}
          </button>
        </section>

        {/* Sección: de eliminacion de cuenta*/}
        <section className="config-seccion config-danger">  
            <div className="danger-item">
              <div>
                  <span className="danger-label">Eliminar Cuenta</span>
                  <span className="danger-desc">Esta acción eliminará permanentemente todos tus datos.</span>
              </div>
                <button className="btn-danger" onClick={onLogout}>
                   Eliminar Cuenta
                </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ConfiguracionVista;