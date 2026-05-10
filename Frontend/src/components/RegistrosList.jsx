import '../styles/RegistrosList.css';
import RegistroListVista from '../jsxVistas/RegistroListVista';
/**
 * RegistrosList - Vista de historial de registros de campo
 * Muestra la lista de registros realizados o un estado vacío
 */
function RegistrosList({ userData, onNavigate, registros = [] }) {

    const handleVolverInicio = () => {
        if (onNavigate) {
            onNavigate('dashboard');
        }
    };

    const handleNuevoRegistro = () => {
        if (onNavigate) {
            onNavigate('registro-nuevo');
        }
    };

    return (
        <RegistroListVista
            userData={userData}
            onNavigate={onNavigate}
            registros={registros}
            handleVolverInicio={handleVolverInicio}
            handleNuevoRegistro={handleNuevoRegistro}
            
        />
    );
}

export default RegistrosList;