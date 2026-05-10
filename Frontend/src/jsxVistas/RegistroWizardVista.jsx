import '../styles/RegistroWizard.css';

function RegistroWizardVista({
    currentStep,
    stepTitles,
    progressPercentage,
    formData,
    handleInputChange,
    handleNext,
    handleBack,
    handleCancelar,
    handleFinalizar,
    isStepValid,
    userData    
  }) {
return (
        <div className="wizard-container">
            <div className="wizard-header">
                <h1>Registro de Campo Integral</h1>
                <p>Completa la información para registrar un nuevo monitoreo</p>
            </div>

            <div className="wizard-content">
                {/* Barra de progreso */}
                <div className="progress-section">
                    <div className="progress-text">
                        Paso {currentStep} de 4 - {stepTitles[currentStep]}
                    </div>
                    <div className="progress-bar">
                        <div 
                            className="progress-fill" 
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Contenido del paso actual */}
                <div className="wizard-step">
                    {/* Paso 1: Ubicación */}
                    {currentStep === 1 && (
                        <div className="step-content animate-fade-in">
                            <h2>📍 Ubicación del Cultivo</h2>
                            <p className="step-description">
                                Selecciona el lote donde se realizará el monitoreo.
                            </p>
                            
                            <div className="form-group">
                                <label htmlFor="finca">Finca *</label>
                                <input 
                                    type="text"
                                    id="finca"
                                    name="finca"
                                    value={userData?.nombreFinca || 'Finca del Usuario'}
                                    disabled
                                    className="form-input form-input-disabled"
                                />
                                <p className="form-hint">Finca registrada: {userData?.nombreFinca || 'No especificada'}</p>
                            </div>

                            <div className="form-group">
                                <label htmlFor="lote">Lote *</label>
                                <select 
                                    id="lote"
                                    name="lote"
                                    value={formData.lote}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="">Selecciona un lote</option>
                                    <option value="Lote 1">Lote 1</option>
                                    <option value="Lote 2">Lote 2</option>
                                    <option value="Lote 3">Lote 3</option>
                                    <option value="Lote 4">Lote 4</option>
                                    <option value="Lote 5">Lote 5</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Paso 2: Monitoreo */}
                    {currentStep === 2 && (
                        <div className="step-content animate-fade-in">
                            <h2>🔍 Monitoreo de Plagas</h2>
                            <p className="step-description">
                                Registra la plaga identificada y su nivel de severidad.
                            </p>
                            
                            <div className="form-group">
                                <label htmlFor="plaga">Plaga Identificada *</label>
                                <select 
                                    id="plaga"
                                    name="plaga"
                                    value={formData.plaga}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="">Selecciona una plaga</option>
                                    <option value="Sogata">Sogata</option>
                                    <option value="Chinche">Chinche de la espiga</option>
                                    <option value="Gusano Cogollero">Gusano Cogollero</option>
                                    <option value="Piricularia">Piricularia (Añublo)</option>
                                    <option value="Tripes">Tripes</option>
                                    <option value="Nemátodos">Nemátodos</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="severidad">Nivel de Severidad *</label>
                                <select 
                                    id="severidad"
                                    name="severidad"
                                    value={formData.severidad}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="">Selecciona el nivel</option>
                                    <option value="Bajo">Bajo</option>
                                    <option value="Medio">Medio</option>
                                    <option value="Alto">Alto</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Paso 3: Tratamiento */}
                    {currentStep === 3 && (
                        <div className="step-content animate-fade-in">
                            <h2>🌿 Tratamiento Biológico</h2>
                            <p className="step-description">
                                Especifica el bioinsumo y la dosis aplicada.
                            </p>
                            
                            <div className="form-group">
                                <label htmlFor="bioinsumo">Bioinsumo *</label>
                                <select 
                                    id="bioinsumo"
                                    name="bioinsumo"
                                    value={formData.bioinsumo}
                                    onChange={handleInputChange}
                                    className="form-select"
                                >
                                    <option value="">Selecciona un bioinsumo</option>
                                    <option value="Beauveria bassiana">Beauveria bassiana</option>
                                    <option value="Extracto de Nim">Extracto de Nim</option>
                                    <option value="Trichogramma spp.">Trichogramma spp.</option>
                                    <option value="Lecanicillium lecanii">Lecanicillium lecanii</option>
                                    <option value="Paecilomyces lilacinus">Paecilomyces lilacinus</option>
                                    <option value="Jabón Insecticida">Jabón Insecticida Natural</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="dosis">Dosis Aplicada *</label>
                                <input 
                                    type="text"
                                    id="dosis"
                                    name="dosis"
                                    value={formData.dosis}
                                    onChange={handleInputChange}
                                    className="form-input"
                                    placeholder="Ej. 2 Litros por hectárea"
                                />
                            </div>
                        </div>
                    )}

                    {/* Paso 4: Resumen */}
                    {currentStep === 4 && (
                        <div className="step-content animate-fade-in">
                            <h2>📋 Resumen del Registro</h2>
                            <p className="step-description">
                                Revisa la información antes de finalizar.
                            </p>
                            
                            <div className="summary-grid">
                                <div className="summary-item">
                                    <strong>Finca:</strong>
                                    <span>{formData.finca}</span>
                                </div>
                                <div className="summary-item">
                                    <strong>Lote:</strong>
                                    <span>{formData.lote}</span>
                                </div>
                                <div className="summary-item">
                                    <strong>Plaga:</strong>
                                    <span>{formData.plaga}</span>
                                </div>
                                <div className="summary-item">
                                    <strong>Severidad:</strong>
                                    <span>{formData.severidad}</span>
                                </div>
                                <div className="summary-item">
                                    <strong>Bioinsumo:</strong>
                                    <span>{formData.bioinsumo}</span>
                                </div>
                                <div className="summary-item">
                                    <strong>Dosis:</strong>
                                    <span>{formData.dosis}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Botones de navegación */}
                <div className="wizard-footer">
                    <button 
                        className="btn-cancelar"
                        onClick={handleCancelar}
                    >
                        Cancelar
                    </button>
                    
                    <div className="wizard-buttons">
                        {currentStep > 1 && (
                            <button 
                                className="btn-back"
                                onClick={handleBack}
                            >
                                ← Atrás
                            </button>
                        )}
                        
                        {currentStep < 4 ? (
                            <button 
                                className={`btn-next ${!isStepValid() ? 'disabled' : ''}`}
                                onClick={handleNext}
                                disabled={!isStepValid()}
                            >
                                Siguiente →
                            </button>
                        ) : (
                            <button 
                                className="btn-finalizar"
                                onClick={handleFinalizar}
                            >
                                ✓ Finalizar Registro
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RegistroWizardVista;