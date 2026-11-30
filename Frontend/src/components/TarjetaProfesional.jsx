export function TarjetaProfesional({ nombre, rol }) {
  // Iniciales para el avatar (se ignoran títulos y texto entre corchetes)
  const iniciales = nombre
    .replace(/\[.*?\]/g, '')
    .replace(/^Dr\.?\s|^Dra\.?\s/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join('')

  return (
    <article className="tarjeta-profesional h-100">
      <div className="avatar" aria-hidden="true">
        {iniciales}
      </div>
      <h3>{nombre}</h3>
      <p>{rol}</p>
    </article>
  )
}
