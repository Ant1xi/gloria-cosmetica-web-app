/** Fila de "chips" con las propiedades del producto. Estilo en ProductCard.css. */
export default function PropChips({ props }) {
  if (!props?.length) return null
  return (
    <div className="props">
      {props.map((p) => (
        <span className="prop" key={p}>
          {p}
        </span>
      ))}
    </div>
  )
}
