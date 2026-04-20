/**
 * ============================================================
 * SERVIDOR PRINCIPAL - EcoArroz Backend
 * ============================================================
 * 
 * Archivo de entrada del servidor Express para el sistema
 * "EcoArroz", una plataforma web de gestión ecológica de
 * cultivos de arroz en Casanare, Colombia.
 * 
 * Responsabilidades de este archivo:
 *  - Cargar variables de entorno desde .env
 *  - Inicializar la app Express con sus middlewares
 *  - Establecer la conexión a MongoDB
 *  - Registrar las rutas de la API REST
 *  - Levantar el servidor HTTP en el puerto configurado
 * 
 * Stack: Node.js + Express 5 + MongoDB (Mongoose)
 * Puerto por defecto: 5000
 * 
 * @author  Equipo EcoArroz
 * @version 1.0.0
 */

// ─── Dependencias ────────────────────────────────────────────
require('dotenv').config();            // Carga las variables del archivo .env
const express = require('express');     // Framework HTTP para la API REST
const cors = require('cors');           // Permite peticiones cross-origin (frontend → backend)
const connectDB = require('./config/db');   // Función para conectar a MongoDB
const authRoutes = require('./routes/auth'); // Rutas de autenticación (registro y login)

// ─── Inicialización de Express ───────────────────────────────
const app = express();

// ─── Middlewares globales ────────────────────────────────────
app.use(cors());            // Habilita CORS para todas las rutas (necesario para comunicación con React en otro puerto)
app.use(express.json());    // Parsea automáticamente el cuerpo de las peticiones con formato JSON

// ─── Conexión a la base de datos ─────────────────────────────
connectDB();

// ─── Registro de rutas ──────────────────────────────────────
// Todas las rutas de autenticación se montan bajo el prefijo /api
// Endpoints disponibles: POST /api/registro, POST /api/login
app.use('/api', authRoutes);

// ─── Ruta raíz (health check / información de la API) ───────
// Útil para verificar que el servidor está corriendo correctamente
app.get('/', (req, res) => {
  res.json({
    message: 'API EcoArroz - Sistema de Gestión Ecológica',
    status: 'Operativo',
    endpoints: {
      registro: 'POST /api/registro',
      login: 'POST /api/login',
      cambiarPassword: 'PUT /api/cambiar-password'
    }
  });
});

// ─── Middleware de manejo de rutas no encontradas (404) ──────
// Captura cualquier petición a una ruta que no existe y devuelve
// una respuesta JSON con código 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// ─── Arranque del servidor ──────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('========================================');
  console.log('🌱 Servidor EcoArroz iniciado');
  console.log(`📡 Puerto: http://localhost:${PORT}`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
  console.log('========================================');
});
