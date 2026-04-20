/**
 * ============================================================
 * CONFIGURACIÓN DE BASE DE DATOS - MongoDB con Mongoose
 * ============================================================
 * 
 * Establece y gestiona la conexión a la base de datos MongoDB.
 * Usa la URI definida en la variable de entorno MONGODB_URI;
 * si no existe, se conecta a una instancia local por defecto.
 * 
 * Base de datos por defecto: gestion_ecologica_arroz
 * 
 * Si la conexión falla, el proceso se detiene con exit(1)
 * para evitar que el servidor arranque sin base de datos.
 */

const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Conecta a MongoDB de forma asíncrona.
 * Muestra en consola el host y nombre de la base de datos
 * al conectarse exitosamente, o finaliza el proceso si falla.
 * 
 * @async
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    // URI de conexión: variable de entorno o MongoDB local por defecto
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gestion_ecologica_arroz';
    
    // Establecer conexión con Mongoose (sin opciones deprecadas necesarias en Mongoose 9+)
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
    console.log(`📊 Base de datos: ${conn.connection.name}`);
    
  } catch (error) {
    console.error(`❌ Error de conexión a MongoDB: ${error.message}`);
    // Terminar el proceso: el servidor no debe funcionar sin base de datos
    process.exit(1);
  }
};

module.exports = connectDB;
