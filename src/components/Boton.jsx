export default function Boton({ children, variante = 'principal', type = 'button', ...props }) {
  return (
    <button type={type} className={`boton boton--${variante}`} {...props}>
      {children}
    </button>
  )
}
