export default function EstadisticasSection({ title, description, children }) {
    return (
      <section className="mb-5">
        <div className="mb-3">
          <h4 className="fw-bold">{title}</h4>
          {description && (
            <p className="text-muted mb-4">{description}</p>
          )}
        </div>
        {children}
      </section>
    );
}