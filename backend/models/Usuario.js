const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

/**
 * Esquema de Usuario para MongoDB
 * Colección: usuarios
 */
const usuarioSchema = new mongoose.Schema({
  // Nombre completo del usuario (obligatorio)
  nombreCompleto: {
    type: String,
    required: [true, 'El nombre completo es obligatorio'],
    trim: true,
    maxlength: [100, 'El nombre no puede exceder 100 caracteres']
  },
  
  // Nombre de la finca (opcional)
  nombreFinca: {
    type: String,
    trim: true,
    maxlength: [100, 'El nombre de la finca no puede exceder 100 caracteres'],
    default: null
  },
  
  // Correo electrónico (obligatorio y único)
  correo: {
    type: String,
    required: [true, 'El correo electrónico es obligatorio'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Por favor ingresa un correo válido']
  },
  
  // Contraseña (obligatoria, se encripta antes de guardar)
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: [6, 'La contraseña debe tener al menos 6 caracteres']
  },
  
  // Fecha de creación del usuario
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Agrega createdAt y updatedAt automáticamente
});

/**
 * Middleware pre-save: Encriptar la contraseña antes de guardar
 */
usuarioSchema.pre('save', async function() {
  // Solo encriptar si la contraseña fue modificada
  if (!this.isModified('password')) {
    return;
  }
  
  // Generar salt (10 rondas)
  const salt = await bcrypt.genSalt(10);
  // Encriptar la contraseña
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * Método para comparar contraseñas
 * @param {string} passwordIngresada - Contraseña ingresada por el usuario
 * @returns {Promise<boolean>} - True si las contraseñas coinciden
 */
usuarioSchema.methods.compararPassword = async function(passwordIngresada) {
  return await bcrypt.compare(passwordIngresada, this.password);
};

// Crear el modelo
const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
