import '../styles/perfil.css';
import imagenPerfil from '../assets/usuario.png';

function PerfilVista({
  formData,
  onChange,
  notificacion,
  guardando,
  onGuardar,
  handleChange,
  handleGuardar

}) {

 return (
    <div className="perfil-container">
      {/* Header */}
      <header className="perfil-header">
          <h1> <img className='perfil-logo' src={imagenPerfil} alt=" Imagen de perfil" />  Mi Perfil</h1>
        <p>Gestiona tu información personal</p>
      </header>

      {/* Notificación */}
      {notificacion && (
        <div className={`notificacion notificacion-${notificacion.tipo}`}>
          {notificacion.tipo === 'success' && '✅ '}
          {notificacion.tipo === 'error' && '❌ '}
          {notificacion.tipo === 'info' && 'ℹ️ '}
          {notificacion.mensaje}
        </div>
      )}

      {/* Contenido principal */}
      <main className="perfil-content">
        {/* Sección de información personal */}
        <section className="perfil-section">
          <h2> Información Personal</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="nombreCompleto">Nombre Completo</label>
              <input
                type="text"
                id="nombreCompleto"
                name="nombreCompleto"
                value={formData.nombreCompleto}
                onChange={handleChange}
                placeholder="Ej: Juan Pérez García"
              />
            </div>

            <div className="form-group">
              <label htmlFor="cedula">Número de Cédula</label>
              <input
                type="text"
                id="cedula"
                name="cedula"
                value={formData.cedula}
                onChange={handleChange}
                placeholder="Ej: 12345678"
              />
            </div>

            <div className="form-group">
              <label htmlFor="correo">Correo Electrónico</label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                placeholder="Ej: usuario@correo.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="telefono">Teléfono</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="Ej: 3001234567"
              />
            </div>

            <div className="form-group form-group-full">
              <label htmlFor="direccion">Dirección de Residencia</label>
              <input
                type="text"
                id="direccion"
                name="direccion"
                value={formData.direccion}
                onChange={handleChange}
                placeholder="Ej: Calle 123 #45-67"
              />
            </div>

            <div className="form-group">
              <label htmlFor="ciudad">Ciudad</label>
              <input
                type="text"
                id="ciudad"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleChange}
                placeholder="Ej: Yopal"
              />
            </div>

            <div className="form-group form-group-full">
              <label htmlFor="nombreFinca">Nombre de la Finca</label>
              <input
                type="text"
                id="nombreFinca"
                name="nombreFinca"
                value={formData.nombreFinca}
                onChange={handleChange}
                placeholder="Ej: Finca El Arrozal"
              />
            </div>
          </div>
        </section>
        {/* Botón guardar */}
        <div className="perfil-actions">
          <button 
            className="btn-guardar"
            onClick={handleGuardar}
            disabled={guardando}
          >
            {guardando ? '⏳ Guardando...' : ' Guardar Cambios'}
          </button>
        </div>
      </main>
    </div>
  );
}
export default PerfilVista;