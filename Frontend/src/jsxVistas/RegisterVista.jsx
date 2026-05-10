import '../styles/Register.css';
function RegisterVista({
    formData,
    handleChange,
    handleSubmit,
    isLoading,
    error,
    onSwitchToLogin
}) {
     return (
    <div className="register-container">
      <div className="register-background">
        <div className="rice-plant-left">🌾</div>
        <div className="rice-plant-right">🌾</div>
        <div className="leaf leaf-1">🍃</div>
        <div className="leaf leaf-2">🍃</div>
      </div>
      
      <div className="register-card">
        <div className="register-header">
          <div className="logo-container">
            <i className='bx bx-leaf nav-logo-icon'></i>
          </div>
          <h1>EcoArroz</h1>
          <p className="subtitle">Crear Cuenta</p>
          <p className="location">Únete a la comunidad agrícola</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label htmlFor="fullName">Nombre Completo <span className="required">*</span></label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Juan Pérez Gómez"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="farmName">Nombre de la Finca <span className="optional">(opcional)</span></label>
            <input
              type="text"
              id="farmName"
              name="farmName"
              value={formData.farmName}
              onChange={handleChange}
              placeholder="Finca La Esperanza"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo Electrónico <span className="required">*</span></label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña <span className="required">*</span></label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña <span className="required">*</span></label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="register-footer">
          <p className="login-link">
            ¿Ya tienes cuenta? <button onClick={onSwitchToLogin} className="link-btn">Inicia sesión aquí</button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterVista;