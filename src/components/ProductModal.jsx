import { useEffect, useRef, useState } from 'react'
import ProductArt from './ProductArt'
import { inr } from '../utils'
import { SITE } from '../config'
export default function ProductModal({ product, onClose }) {
  const [view, setView] = useState(0)
  const [qty, setQty] = useState(1)
  const closeRef = useRef(null)
  const views = product.images?.length ? product.images : [null, null, null] // 3 views
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    const k = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose])
  const msg = encodeURIComponent(`Hi, I'd like to order ${qty} x ${product.name} (${inr(product.price * qty)})`)
  const specs = [['Artisan', product.artisan], ['Material', product.material], ['Size', product.size], ['Weight', product.weight], ['Made in', product.time], ['Care', product.care]]
  return (
    <div className="overlay" onClick={onClose}>
      <article className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={e => e.stopPropagation()}>
        <button ref={closeRef} className="close" onClick={onClose} aria-label="Close">×</button>
        <div className="m-left">
          <div className="m-art"><ProductArt product={product} src={views[view]} variant={view} /></div>
          <div className="thumbs">{views.map((v, i) => (
            <button key={i} className={i === view ? 'th on' : 'th'} aria-label={`View ${i + 1}`} onClick={() => setView(i)}>
              <ProductArt product={product} src={v} variant={i} /></button>))}</div>
        </div>
        <div className="m-info">
          <span className="muted">{product.category}</span>
          <h2>{product.name}</h2><p className="price">{inr(product.price * qty)}</p>
          <p>{product.story}</p>
          <dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="qty"><button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span aria-live="polite">{qty}</span><button aria-label="More" onClick={() => setQty(qty + 1)}>+</button></div>
          <a className="btn" href={`https://wa.me/${SITE.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer">Order on WhatsApp</a>
        </div>
      </article>
    </div>
  )
}
