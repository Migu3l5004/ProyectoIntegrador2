import { useState } from 'react';

import PerfilVista from '../jsxVistas/PerfilVista';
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
   * Guarda los cambios del perfil
   */
  const handleGuardar = async () => {
    setGuardando(true);
    
    // Simular guardado
    setTimeout(() => {
      if (onUpdateUser) {
        onUpdateUser({
          ...userData,
          ...formData
        });
      }
      setGuardando(false);
      setNotificacion({ tipo: 'success', mensaje: '¡Perfil actualizado correctamente!' });
      setTimeout(() => setNotificacion(null), 3000);
    }, 1000);
  };

  return (
    <PerfilVista
      formData={formData}
      onChange={handleChange}
      onGuardar={handleGuardar}
      notificacion={notificacion}
      guardando={guardando}
      handleChange={handleChange}
      handleGuardar={handleGuardar}
    />

  )}
  export default Perfil;