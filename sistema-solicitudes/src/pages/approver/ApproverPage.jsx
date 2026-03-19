function ApproverPage() {
  return (
    <section className="page">
      <div className="page-card">
        <div className="page-card__header">
          <div>
            <p className="page-eyebrow">Rol</p>
            <h2 className="page-title">Visador</h2>
          </div>
        </div>

        <div className="page-card__body">
          <p className="page-text">
            Aquí construiremos la vista de revisión, aprobación y rechazo.
          </p>

          <div className="placeholder-block">
            <h3>Próximo paso</h3>
            <p>
              Agregar listado de solicitudes pendientes y detalle de revisión.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ApproverPage