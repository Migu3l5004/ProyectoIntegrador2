import { useState } from 'react';
import './Register.css';

// URL del backend
const API_URL = 'http://localhost:5000/api';

/**
 * Componente Register - Formulario de registro para el Sistema de Gestión Ecológica
 * 
 * Campos obligatorios: Nombre Completo, ID, Correo, Contraseña
 * Campo opcional: Nombre de la Finca
 * Realiza peticiones HTTP al backend
 */
function Register({ onSwitchToLogin }) {
  // Estados para manejar los valores del formulario
  const [formData, setFormData] = useState({
    fullName: '',
    farmName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  // Estados para manejo de errores y éxito
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Maneja los cambios en los inputs del formulario
   * @param {Event} e - Evento del input
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empieza a escribir
    if (error) setError('');
  };

  /**
   * Valida el formato del correo electrónico
   * @param {string} email - Correo a validar
   * @returns {boolean} - True si el correo es válido
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Valida que todos los campos obligatorios estén llenos
   * @returns {boolean} - True si la validación pasa
   */
  const validateRequiredFields = () => {
    const { fullName, email, password, confirmPassword } = formData;
    
    if (!fullName.trim()) {
      setError('Por favor ingresa tu nombre completo');
      return false;
    }
    if (!email.trim()) {
      setError('Por favor ingresa tu correo electrónico');
      return false;
    }
    if (!password) {
      setError('Por favor ingresa una contraseña');
      return false;
    }
    if (!confirmPassword) {
      setError('Por favor confirma tu contraseña');
      return false;
    }
    return true;
  };

  /**
   * Maneja el envío del formulario de registro
   * Realiza petición HTTP POST al backend
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validar campos obligatorios
    if (!validateRequiredFields()) {
      setIsLoading(false);
      return;
    }

    // Validar formato de correo
    if (!isValidEmail(formData.email)) {
      setError('Por favor ingresa un correo electrónico válido');
      setIsLoading(false);
      return;
    }

    // Validar que las contraseñas coincidan
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden. Por favor verifícalas.');
      setIsLoading(false);
      return;
    }

    // Validar longitud mínima de contraseña
    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      setIsLoading(false);
      return;
    }

    try {
      // Petición HTTP real al backend
      const response = await fetch(`${API_URL}/registro`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombreCompleto: formData.fullName,
          nombreFinca: formData.farmName || null,
          correo: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Registro exitoso
        setSuccess(true);
        
        // Después de mostrar el mensaje de éxito, volver al login
        setTimeout(() => {
          onSwitchToLogin();
        }, 2000);
      } else {
        // Error del backend
        setError(data.message || 'Error al registrar el usuario');
      }

    } catch (err) {
      // Error de red o conexión
      console.error('Error de red:', err);
      setError('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  // Vista de éxito
  if (success) {
    return (
      <div className="register-container">
        <div className="register-card success-card">
          <div className="success-icon">✓</div>
          <h2>¡Cuenta creada!</h2>
          <p>Tu cuenta ha sido registrada exitosamente.</p>
          <p className="redirect-text">Redirigiendo al login...</p>
        </div>
      </div>
    );
  }

  // Vista del formulario de registro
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
            <span className="logo-icon">🌱</span>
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

export default Register;
