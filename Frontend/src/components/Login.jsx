import { useState } from 'react';
import LoginVista from '../jsxVistas/loginVista';

// URL del backend
const API_URL = 'http://localhost:5000/api';

/**
 * Componente Login - Formulario de autenticación para el Sistema de Gestión Ecológica
 * Realiza peticiones HTTP al backend
 */
function Login({ onSwitchToRegister, onLoginExito }) {
  // Estados para manejar los valores del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Estados para manejo de errores y éxito
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Valida el formato del correo electrónico usando expresión regular
   * @param {string} email - Correo a validar
   * @returns {boolean} - True si el correo es válido
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Maneja el envío del formulario
   * Realiza petición HTTP POST al backend
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validar que el correo tenga formato válido
    if (!isValidEmail(email)) {
      setError('Por favor ingresa un correo electrónico válido');
      setIsLoading(false);
      return;
    }

    // Validar que la contraseña no esté vacía
    if (!password) {
      setError('Por favor ingresa tu contraseña');
      setIsLoading(false);
      return;
    }

    try {
      // Petición HTTP real al backend
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          correo: email,
          password: password
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Login exitoso - pasar datos al componente padre
        onLoginExito(data.data);
      } else {
        // Error de autenticación
        setError(data.message || 'Credenciales incorrectas');
      }

    } catch (err) {
      // Error de red o conexión
      console.error('Error de red:', err);
      setError('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  // Vista del formulario de login

  return (
    <LoginVista
      onSwitchToRegister={onSwitchToRegister}
      onLoginExito={onLoginExito}
      password={password}
      setPassword={setPassword}
      email={email}
      setEmail={setEmail}
      error={error}
      setError={setError}
      isLoading={isLoading}
      handleSubmit={handleSubmit}
    />
  );
}
export default Login;

