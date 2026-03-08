const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Configuración de conexión a MongoDB
 * Se conecta a la base de datos local: gestion_ecologica_arroz
 */
const connectDB = async () => {
  try {
    // Cadena de conexión a MongoDB (usa variable de entorno o valor por defecto)
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gestion_ecologica_arroz';
    
    // Conectar a MongoDB
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
    console.log(`📊 Base de datos: ${conn.connection.name}`);
    
  } catch (error) {
    console.error(`❌ Error de conexión a MongoDB: ${error.message}`);
    // Salir del proceso si hay error de conexión
    process.exit(1);
  }
};

module.exports = connectDB;
