/**
 * ============================================================
 * MODELO DE USUARIO - Mongoose Schema
 * ============================================================
 * 
 * Define la estructura del documento "Usuario" en MongoDB.
 * Se almacena en la colección "usuarios" (pluralización automática).
 * 
 * Campos del esquema:
 *  - nombreCompleto (String, obligatorio)  → Nombre del agricultor
 *  - nombreFinca    (String, opcional)     → Nombre de su finca arrocera
 *  - correo         (String, obligatorio)  → Email único, se guarda en minúsculas
 *  - password       (String, obligatorio)  → Se encripta con bcrypt antes de guardar
 *  - fechaCreacion  (Date)                 → Fecha de registro (autogenerada)
 * 
 * Funcionalidades adicionales:
 *  - Middleware pre-save: encripta la contraseña automáticamente
 *  - Método de instancia: compararPassword() para verificar credenciales
 *  - Timestamps automáticos: createdAt y updatedAt gestionados por Mongoose
 */

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// ─── Definición del esquema ─────────────────────────────────
const usuarioSchema = new mongoose.Schema({

  // Nombre completo del agricultor (campo obligatorio)
  nombreCompleto: {
    type: String,
    required: [true, 'El nombre completo es obligatorio'],
    trim: true,
    maxlength: [100, 'El nombre no puede exceder 100 caracteres']
  },
  
  // Nombre de la finca arrocera (campo opcional, null por defecto)
  nombreFinca: {
    type: String,
    trim: true,
    maxlength: [100, 'El nombre de la finca no puede exceder 100 caracteres'],
    default: null
  },
  
  // Correo electrónico del usuario (único, se convierte a minúsculas)
  correo: {
    type: String,
    required: [true, 'El correo electrónico es obligatorio'],
    unique: true,        // Índice único: no puede haber dos usuarios con el mismo correo
    lowercase: true,     // Normaliza a minúsculas antes de guardar
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Por favor ingresa un correo válido']
  },
  
  // Contraseña (se encripta mediante middleware pre-save, nunca se almacena en texto plano)
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: [6, 'La contraseña debe tener al menos 6 caracteres']
  },
  
  // Fecha de creación manual (además de los timestamps automáticos)
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
}, {
  // Agrega automáticamente los campos createdAt y updatedAt al documento
  timestamps: true
});

// ─── Middleware pre-save: encriptación de contraseña ─────────
// Se ejecuta antes de cada operación save(). Solo re-encripta
// si el campo password fue modificado (evita doble hash en updates).
usuarioSchema.pre('save', async function() {
  if (!this.isModified('password')) {
    return; // No re-encriptar si la contraseña no cambió
  }
  
  // Generar salt con factor de costo 10 (equilibrio seguridad/rendimiento)
  const salt = await bcrypt.genSalt(10);
  // Reemplazar la contraseña en texto plano por su hash
  this.password = await bcrypt.hash(this.password, salt);
});

// ─── Método de instancia: comparar contraseñas ──────────────
/**
 * Compara una contraseña en texto plano con el hash almacenado.
 * Se usa durante el login para verificar las credenciales.
 * 
 * @param {string} passwordIngresada - Contraseña proporcionada por el usuario
 * @returns {Promise<boolean>} true si la contraseña coincide con el hash
 */
usuarioSchema.methods.compararPassword = async function(passwordIngresada) {
  return await bcrypt.compare(passwordIngresada, this.password);
};

// ─── Exportación del modelo ─────────────────────────────────
const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
