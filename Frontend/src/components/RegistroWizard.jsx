import { useState } from 'react';
import RegistroWizardVista from '../jsxVistas/RegistroWizardVista';

/**
 * RegistroWizard - Formulario paso a paso para registro de campo integral
 * Implementa validación estricta en cada paso
 */
function RegistroWizard({ userData, onNavigate, onGuardarRegistro }) {
    // Estado para el paso actual
    const [currentStep, setCurrentStep] = useState(1);
    
    // Estado del formulario con todos los campos
    const [formData, setFormData] = useState({
        finca: userData?.nombreFinca || '',
        lote: '',
        plaga: '',
        severidad: '',
        bioinsumo: '',
        dosis: ''
    });

    // Función de validación estricta por paso
    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                // Paso 1: requiere finca y lote no vacíos
                return formData.finca.trim() !== '' && formData.lote.trim() !== '';
            case 2:
                // Paso 2: requiere plaga y severidad no vacíos
                return formData.plaga.trim() !== '' && formData.severidad.trim() !== '';
            case 3:
                // Paso 3: requiere bioinsumo y dosis no vacíos
                return formData.bioinsumo.trim() !== '' && formData.dosis.trim() !== '';
            case 4:
                // Paso 4: siempre válido (es el resumen)
                return true;
            default:
                return false;
        }
    };

    // Manejador de cambios en los inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Avanzar al siguiente paso
    const handleNext = () => {
        if (isStepValid() && currentStep < 4) {
            setCurrentStep(currentStep + 1);
        }
    };

    // Retroceder al paso anterior
    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    // Finalizar registro
    const handleFinalizar = () => {
        console.log('Registro finalizado:', formData);
        // Guardar el registro
        if (onGuardarRegistro) {
            onGuardarRegistro(formData);
        }
        // Redirigir a registros
        if (onNavigate) {
            onNavigate('registros');
        }
    };

    // Volver al dashboard
    const handleCancelar = () => {
        if (onNavigate) {
            onNavigate('dashboard');
        }
    };

    // Calcular porcentaje de progreso
    const progressPercentage = (currentStep / 4) * 100;

    // Títulos de cada paso
    const stepTitles = {
        1: 'Ubicación',
        2: 'Monitoreo',
        3: 'Tratamiento',
        4: 'Resumen'
    };

    return (
        <RegistroWizardVista
            currentStep={currentStep}
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNext}
            onBack={handleBack}
            onFinalizar={handleFinalizar}
            onCancelar={handleCancelar}
            progressPercentage={progressPercentage}
            stepTitles={stepTitles}
            userData={userData}
            handleInputChange={handleInputChange}
            handleNext={handleNext}
            handleBack={handleBack}
            handleFinalizar={handleFinalizar}
            handleCancelar={handleCancelar}
            isStepValid={isStepValid}

        />
    );
}

export default RegistroWizard;