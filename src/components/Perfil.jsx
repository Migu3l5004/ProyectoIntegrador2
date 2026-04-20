import { useState } from 'react';
import './Perfil.css';

/**
 * Perfil - Componente para ver y editar perfil del usuario
 * Permite subir documentos y modificar información personal
 */
function Perfil({ userData, onUpdateUser }) {
  // Estado para los campos del formulario
  const [formData, setFormData] = useState({
    nombreCompleto: userData?.nombreCompleto || '',
    correo: userData?.correo || '',
    telefono: userData?.telefono || '',
    direccion: userData?.direccion || '',
    ciudad: userData?.ciudad || '',
    nombreFinca: userData?.nombreFinca || '',
    cedula: userData?.cedula || ''
  });

  // Estado para los documentos subidos
  const [documentos, setDocumentos] = useState([
    { id: 1, nombre: 'Cédula de Ciudadanía', archivo: userData?.cedulaFile || null, tipo: 'cedula' },
    { id: 2, nombre: 'Certificado de la Finca', archivo: userData?.certificadoFile || null, tipo: 'certificado' },
    { id: 3, nombre: 'Documento de Propiedad', archivo: userData?.propiedadFile || null, tipo: 'propiedad' }
  ]);

  // Estado para notificaciones
  const [notificacion, setNotificacion] = useState(null);
  const [guardando, setGuardando] = useState(false);

  /**
   * Maneja cambios en los campos del formulario
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Maneja la subida de archivos
   */
  const handleFileUpload = (docTipo, e) => {
    const file = e.target.files[0];
    if (file) {
      // Validar tamaño (máx 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setNotificacion({ tipo: 'error', mensaje: 'El archivo debe ser menor a 5MB' });
        setTimeout(() => setNotificacion(null), 3000);
        return;
      }

      // Validar tipo
      const tiposPermitidos = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!tiposPermitidos.includes(file.type)) {
        setNotificacion({ tipo: 'error', mensaje: 'Solo se permiten archivos PDF, JPG o PNG' });
        setTimeout(() => setNotificacion(null), 3000);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setDocumentos(prev => prev.map(doc => 
          doc.tipo === docTipo 
            ? { ...doc, archivo: { nombre: file.name, url: event.target.result, tipo: file.type } }
            : doc
        ));
        setNotificacion({ tipo: 'success', mensaje: 'Documento subido correctamente' });
        setTimeout(() => setNotificacion(null), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Elimina un documento
   */
  const eliminarDocumento = (docTipo) => {
    setDocumentos(prev => prev.map(doc => 
      doc.tipo === docTipo 
        ? { ...doc, archivo: null }
        : doc
    ));
    setNotificacion({ tipo: 'info', mensaje: 'Documento eliminado' });
    setTimeout(() => setNotificacion(null), 3000);
  };

  /**
   * Guarda los cambios del perfil
   */
  const handleGuardar = async () => {
    setGuardando(true);
    
    // Simular guardado
    setTimeout(() => {
      if (onUpdateUser) {
        onUpdateUser({
          ...userData,
          ...formData,
          cedulaFile: documentos.find(d => d.tipo === 'cedula')?.archivo,
          certificadoFile: documentos.find(d => d.tipo === 'certificado')?.archivo,
          propiedadFile: documentos.find(d => d.tipo === 'propiedad')?.archivo
        });
      }
      setGuardando(false);
      setNotificacion({ tipo: 'success', mensaje: '¡Perfil actualizado correctamente!' });
      setTimeout(() => setNotificacion(null), 3000);
    }, 1000);
  };

  return (
    <div className="perfil-container">
      {/* Header */}
      <header className="perfil-header">
        <h1>👤 Mi Perfil</h1>
        <p>Gestiona tu información personal y documentos</p>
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
          <h2>📝 Información Personal</h2>
          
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

        {/* Sección de documentos */}
        <section className="perfil-section">
          <h2>📄 Documentos</h2>
          <p className="section-description">
            Sube los documentos requeridos para verificar tu identidad y propiedad de la finca.
          </p>

          <div className="documentos-grid">
            {documentos.map((doc) => (
              <div key={doc.id} className="documento-card">
                <div className="documento-icon">
                  {doc.tipo === 'cedula' && '🪪'}
                  {doc.tipo === 'certificado' && '📜'}
                  {doc.tipo === 'propiedad' && '🏠'}
                </div>
                
                <h3>{doc.nombre}</h3>
                
                {doc.archivo ? (
                  <div className="documento-uploaded">
                    <span className="file-name">{doc.archivo.nombre}</span>
                    <div className="documento-actions">
                      <button 
                        className="btn-ver"
                        onClick={() => window.open(doc.archivo.url, '_blank')}
                      >
                        👁️ Ver
                      </button>
                      <button 
                        className="btn-eliminar"
                        onClick={() => eliminarDocumento(doc.tipo)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="documento-upload">
                    <label className="upload-label">
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileUpload(doc.tipo, e)}
                      />
                      <span className="upload-icon">📤</span>
                      <span>Subir archivo</span>
                    </label>
                    <p className="upload-hint">PDF, JPG o PNG (máx 5MB)</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Botón guardar */}
        <div className="perfil-actions">
          <button 
            className="btn-guardar"
            onClick={handleGuardar}
            disabled={guardando}
          >
            {guardando ? '⏳ Guardando...' : '💾 Guardar Cambios'}
          </button>
        </div>
      </main>
    </div>
  );
}

export default Perfil;
