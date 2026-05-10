import { useState } from 'react';
import VirtualClassroomVista from '../jsxVistas/VirtualClassroomVista'; 

/**
 * VirtualClassroom - Aula Virtual con videos educativos
 * Muestra videos embebidos de YouTube relacionados con alternativas biológicas
 * para el control de plagas en cultivos de arroz
 */
function VirtualClassroom({ userData }) {
  // Estado para el video seleccionado
  const [videoSeleccionado, setVideoSeleccionado] = useState(null);
  
  // Estado para el término de búsqueda
  const [busqueda, setBusqueda] = useState('');

  /**
   * Datos de videos relacionados con las alternativas biológicas
   * Videos de YouTube embebidos sobre control biológico en arroz
   */
  const videosEducativos = [
    {
      id: 1,
      titulo: "Control Biológico con Beauveria bassiana",
      descripcion: "Aprende cómo aplicar el hongo Beauveria bassiana para el control de insectos plagas en arroz.",
      categoria: "Control Biológico",
      alternativaId: 1,
      youtubeId: "dQw4w9WgXcQ", // Placeholder - reemplazar con ID real
      duracion: "8:45",
      icono: "🍄"
    },
    {
      id: 2,
      titulo: "Uso de Trichogramma en el Control de Plagas",
      descripcion: "Técnicas de liberación de avispas Trichogramma para controlar gusanos en cultivos.",
      categoria: "Control Biológico",
      alternativaId: 2,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "12:30",
      icono: "🐝"
    },
    {
      id: 3,
      titulo: "Lecanicillium lecanii: Aplicación y Beneficios",
      descripcion: "Guía completa para usar el hongo Lecanicillium lecanii contra sogatas.",
      categoria: "Hongos Entomopatógenos",
      alternativaId: 3,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "10:15",
      icono: "🦠"
    },
    {
      id: 4,
      titulo: "Extracto de Nim: Preparación y Uso",
      descripcion: "Cómo preparar y aplicar extracto de nim para el control de enfermedades fúngicas.",
      categoria: "Bioinsectidas",
      alternativaId: 4,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "15:20",
      icono: "🌿"
    },
    {
      id: 5,
      titulo: "Jabones Insecticidas Naturales",
      descripcion: "Tutorial para preparar jabones insecticidas caseros para trips y otros insectos.",
      categoria: "Preparación Casera",
      alternativaId: 5,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "7:00",
      icono: "🧼"
    },
    {
      id: 6,
      titulo: "Solarización del Suelo y Control de Nemátodos",
      descripcion: "Técnica de solarización combinada con Paecilomyces para eliminar nemátodos.",
      categoria: "Manejo del Suelo",
      alternativaId: 6,
      youtubeId: "dQw4w9WgXcQ",
      duracion: "11:45",
      icono: "☀️"
    },
    {
      id: 7,
      titulo: "Introducción al Manejo Integrado de Plagas (MIP)",
      descripcion: "Conceptos básicos del MIP y su importancia en la agricultura sostenible.",
      categoria: "Educación",
      youtubeId: "dQw4w9WgXcQ",
      duracion: "14:30",
      icono: "📚"
    },
    {
      id: 8,
      titulo: "Agricultura Ecológica en Casanare",
      descripcion: "Casos de éxito de agricultores locales usando métodos ecológicos.",
      categoria: "Casos de Éxito",
      youtubeId: "dQw4w9WgXcQ",
      duracion: "18:00",
      icono: "🏆"
    }
  ];

  /**
   * Filtra los videos según la búsqueda
   */
  const videosFiltrados = videosEducativos.filter(video => 
    video.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    video.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
    video.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  /**
   * Abre el modal con el video seleccionado
   * @param {Object} video - Video a reproducir
   */
  const abrirVideo = (video) => {
    setVideoSeleccionado(video);
  };

  /**
   * Cierra el modal del video
   */
  const cerrarVideo = () => {
    setVideoSeleccionado(null);
  };

  return (
    <VirtualClassroomVista
      busqueda={busqueda}
      setBusqueda={setBusqueda}
      videosFiltrados={videosFiltrados}
      abrirVideo={abrirVideo}
      videoSeleccionado={videoSeleccionado}
      cerrarVideo={cerrarVideo}
    />
  );
}

export default VirtualClassroom;
