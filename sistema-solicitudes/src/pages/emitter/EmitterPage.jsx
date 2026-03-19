import RequestFormLayout from '../../features/request/components/RequestFormLayout' 
import FormSection from '../../features/request/components/FormSection'
import FormActions from '../../features/request/components/FormActions'

function EmitterPage() {
  return (
    <section className="page">
      <div className="page-card">

        <div className="page-card__header">
          <div>
            <p className="page-eyebrow">Nueva solicitud</p>
            <h2 className="page-title">Generar solicitud</h2>
            <p className="page-text">
              Completa la información para enviar a revisión.
            </p>
          </div>
        </div>

        <div className="page-card__body">
          <RequestFormLayout>

            <FormSection
              title="Información general"
              description="Datos base del documento"
            >
              <div className="form-grid">
                <div className="input-placeholder" />
                <div className="input-placeholder" />
                <div className="input-placeholder" />
              </div>
            </FormSection>

            <FormSection
              title="Detalle financiero"
              description="Información económica de la solicitud"
            >
              <div className="form-grid">
                <div className="input-placeholder large" />
                <div className="input-placeholder" />
                <div className="input-placeholder" />
              </div>
            </FormSection>

            <FormSection
              title="Observaciones"
              description="Este campo no se incluirá en el PDF"
            >
              <div className="input-placeholder large" />
            </FormSection>

            <FormActions />

          </RequestFormLayout>
        </div>

      </div>
    </section>
  )
}

export default EmitterPage