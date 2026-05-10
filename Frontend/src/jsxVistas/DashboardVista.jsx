import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';

function DashboardVista({ userData, onNavigate }) {
    // Estado para el efecto de scroll en el hero
    const [scrollOpacity, setScrollOpacity] = useState(1);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            
            // Calcular opacidad basada en el scroll (se desvanece en los primeros 400px)
            const fadeOutDistance = 400;
            const opacity = Math.max(0, 1 - (scrollY / fadeOutDistance));
            setScrollOpacity(opacity);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Calcular valor inicial

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleEmpezarRegistro = () => {
        if (onNavigate) {
            onNavigate('registro-nuevo');
        }
    };

    const handleVerRegistros = () => {
        if (onNavigate) {
            onNavigate('registros');
        }
    };

    return (
        <div className="dashboard-container">
            {/* ========================================
                SECCIÓN HERO - Bienvenida
                ======================================== */}
            <section 
                className="hero-welcome" 
                style={{ 
                    opacity: scrollOpacity,
                    visibility: scrollOpacity > 0.01 ? 'visible' : 'hidden'
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title animate-fade-in-up">
                        Bienvenido a EcoArroz
                    </h1>
                    <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Innovación sostenible para el cultivo de arroz en Casanare, Colombia
                    </p>
                </div>
                <div className="hero-scroll-indicator animate-bounce" style={{ 
                    opacity: scrollOpacity > 0.3 ? 1 : 0,
                    transition: 'opacity 0.3s ease'
                }}>
                    <svg 
                        width="40" 
                        height="40" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                    >
                        <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
                    </svg>
                </div>
            </section>

            {/* ========================================
                SECCIÓN INFO - Presentación
                ======================================== */}
            <section className="info-presentation">
                <div className="info-container">
                    <h2 className="info-title animate-fade-in-up">
                        Innovación para un futuro sostenible
                    </h2>
                    
                    <div className="info-content">
                        <p className="info-text animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            En EcoArroz, nos dedicamos a transformar la agricultura del arroz mediante 
                            soluciones ecológicas y sostenibles. Nuestra plataforma te ofrece herramientas 
                            innovadoras para optimizar tu cultivo mientras proteges el medio ambiente.
                        </p>
                        
                        <p className="info-text animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            Explora nuestro <strong>Aula Virtual</strong> para capacitarte en las últimas 
                            técnicas de cultivo sostenible, gestiona tus <strong>Fincas</strong> con 
                            herramientas de monitoreo inteligente, y aplica <strong>Control Biológico</strong> 
                            para proteger tus cosechas de manera natural y efectiva.
                        </p>
                        
                        <p className="info-text animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            Únete a la revolución de la agricultura ecológica y descubre cómo podemos 
                            trabajar juntos por un futuro más verde y próspero para Casanare y toda Colombia.
                        </p>
                    </div>

                    {/* Botones de acción principales */}
                    <div className="info-actions animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <button 
                            className="btn-empezar-registro"
                            onClick={handleEmpezarRegistro}
                        >
                            <span className="btn-icon">📝</span>
                            Empezar Registro
                        </button>
                        
                        <button 
                            className="btn-ver-registros"
                            onClick={handleVerRegistros}
                        >
                            <span className="btn-icon">📋</span>
                            Ver Registros
                        </button>
                    </div>
                </div>

                {/* Sección de características */}
                <div className="features-section">
                    <div className="feature-card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="feature-icon">📚</div>
                        <h3>Aula Virtual</h3>
                        <p>Capacitación en técnicas sostenibles</p>
                    </div>
                    <div className="feature-card animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div className="feature-icon">🌾</div>
                        <h3>Gestión de Fincas</h3>
                        <p>Monitoreo inteligente de cultivos</p>
                    </div>
                    <div className="feature-card animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <div className="feature-icon">🐞</div>
                        <h3>Control Biológico</h3>
                        <p>Protección natural de cosechas</p>
                    </div>
                </div>
            </section>

            {/* Footer informativo */}
            <footer className="dashboard-footer">
                <p>💚 Promovemos prácticas de agricultura ecológica para un futuro sostenible en Casanare, Colombia</p>
            </footer>
        </div>
    );
}

export default DashboardVista;