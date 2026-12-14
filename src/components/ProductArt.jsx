// Placeholder artwork. Set product.image / product.images to use real photos.
export default function ProductArt({ product, src, variant = 0 }) {
  const img = src || product.image
  if (img) return <img className="art" src={img} alt={product.name} loading="lazy" />
  const shapes = {
    dots: <circle cx="10" cy="10" r="3" />,
    rings: <circle cx="15" cy="15" r="9" fill="none" stroke="currentColor" strokeWidth="2" />,
    lines: <path d="M0 20L20 0" stroke="currentColor" strokeWidth="3" />,
    weave: <path d="M0 0h10v10H0zM10 10h10v10H10z" />,
  }
  const id = `p-${product.id}-${variant}`
  return (
    <svg className="art" role="img" aria-label={product.name} preserveAspectRatio="xMidYMid slice">
      <defs><pattern id={id} width={20 + variant * 8} height={20 + variant * 8} patternUnits="userSpaceOnUse" style={{ color: 'var(--accent)' }}>
        <g fill="currentColor" opacity=".55">{shapes[product.pattern]}</g></pattern></defs>
      <rect width="100%" height="100%" fill="var(--soft)" /><rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
