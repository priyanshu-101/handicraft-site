import ProductArt from './ProductArt'
import { inr } from '../utils'
export default function ProductCard({ product, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(product)} aria-label={`View details of ${product.name}`}>
      <div className="thumb"><ProductArt product={product} /></div>
      <div className="card-body"><span className="muted">{product.category}</span><h3>{product.name}</h3><strong>{inr(product.price)}</strong></div>
    </button>
  )
}
