 
import '../styles/RegistrosList.css';

function RegistroListVista({
    userData,
    onNavigate,
    registros = [],
    handleVolverInicio,
    handleNuevoRegistro
    
}) {
 return (
        <div className="registros-container">
            <div className="registros-header">
                <h1>Historial de Registros</h1>
                <p>Consulta y gestiona los registros de campo realizados</p>
            </div>

            {registros.length === 0 ? (
                /* Empty State */
                <div className="empty-state">
                    <div className="empty-icon">📋</div>
                    <h2>Aún no hay registros</h2>
                    <p className="empty-text">
                        Comienza registrando el primer monitoreo de campo para llevar un seguimiento 
                        de las actividades en tus cultivos de arroz.
                    </p>
                    <div className="empty-actions">
                        <button 
                            className="btn-volver-inicio"
                            onClick={handleVolverInicio}
                        >
                            Volver a Inicio
                        </button>
                        <button 
                            className="btn-nuevo-registro"
                            onClick={handleNuevoRegistro}
                        >
                            <span className="btn-icon">➕</span>
                            Crear Nuevo Registro
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    {/* Lista de registros */}
                    <div className="registros-list">
                        {registros.map((registro, index) => (
                            <div key={index} className="registro-card">
                                <div className="registro-info">
                                    <h3>{registro.finca} - {registro.lote}</h3>
                                    <p className="registro-plaga">{registro.plaga}</p>
                                    <div className="registro-detalles">
                                        <span className="registro-severidad">
                                            Severidad: {registro.severidad}
                                        </span>
                                        <span className="registro-bioinsumo">
                                            {registro.bioinsumo}
                                        </span>
                                    </div>
                                    <p className="registro-fecha">
                                        {registro.fecha || new Date().toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Botones de acción debajo de la lista */}
                    <div className="registros-actions">
                        <button 
                            className="btn-nuevo-registro"
                            onClick={handleNuevoRegistro}
                        >
                            <span className="btn-icon">➕</span>
                            Agregar Nuevo Registro
                        </button>
                        <button 
                            className="btn-volver-inicio"
                            onClick={handleVolverInicio}
                        >
                            Volver a Inicio
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default RegistroListVista;