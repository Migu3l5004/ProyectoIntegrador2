import '../styles/Login.css';

function LoginVista({
    onSwitchToRegister,
    onLoginExito,
    password,
    setPassword,
    email,
    setEmail,
    error,
    setError,
    isLoading,
    handleSubmit
}) 
 {
    return (
    <div className="login-container">
      <div className="login-background">
        <div className="rice-plant-left">🌾</div>
        <div className="rice-plant-right">🌾</div>
        <div className="leaf leaf-1">🍃</div>
        <div className="leaf leaf-2">🍃</div>
      </div>
      
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <i className='bx bx-leaf nav-logo-icon'></i>
          </div>
          <h1>EcoArroz</h1>
          <p className="subtitle">Sistema de Gestión Ecológica</p>
          <p className="location">Casanare, Colombia</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="correo@ejemplo.com"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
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
            {isLoading ? 'Iniciando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="login-footer">
          <p className="register-link">
            ¿No tienes cuenta? <button onClick={onSwitchToRegister} className="link-btn">Regístrate aquí</button>
          </p>
        </div>
      </div>
    </div>
  );
 }
 export default LoginVista;