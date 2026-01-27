export default function BusquedasHeader({ total }) {
    return (
      <>
        <h1 className="mt-4">Búsquedas</h1>
        <p className="text-muted">
          Resultados encontrados: <strong>{total}</strong>
        </p>
      </>
    );
  }