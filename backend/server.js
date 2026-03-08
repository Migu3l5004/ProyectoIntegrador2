/**
 * Servidor Backend - EcoArroz
 * Sistema de Gestión Ecológica para Cultivos de Arroz
 * 
 * Puerto: 5000
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');

// Inicializar Express
const app = express();

// Middleware
app.use(cors()); // Permitir solicitudes desde React
app.use(express.json()); // Parsear JSON en el body

// Conectar a MongoDB
connectDB();

// Rutas
app.use('/api', authRoutes);

// ===============================
// Ruta de prueba
// ===============================
app.get('/', (req, res) => {
  res.json({
    message: 'API EcoArroz - Sistema de Gestión Ecológica',
    status: 'Operativo',
    endpoints: {
      registro: 'POST /api/registro',
      login: 'POST /api/login'
    }
  });
});

// ===============================
// Manejo de errores 404
// ===============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Puerto del servidor
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log('========================================');
  console.log('🌱 Servidor EcoArroz iniciado');
  console.log(`📡 Puerto: http://localhost:${PORT}`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
  console.log('========================================');
});
