import { useMemo, useState } from 'react'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductCard from './ProductCard'
const SORTS = { featured: null, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price }
export default function ProductGrid({ onOpen }) {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')
  const list = useMemo(() => {
    const r = PRODUCTS.filter(p => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()))
    return SORTS[sort] ? [...r].sort(SORTS[sort]) : r
  }, [cat, q, sort])
  return (
    <section className="wrap section" id="shop">
      <h2>The collection</h2>
      <div className="tools">
        <div className="chips">{CATEGORIES.map(c => <button key={c} aria-pressed={c === cat} className={c === cat ? 'chip on' : 'chip'} onClick={() => setCat(c)}>{c}</button>)}</div>
        <input type="search" placeholder="Search crafts" aria-label="Search crafts" value={q} onChange={e => setQ(e.target.value)} />
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length ? <div className="grid">{list.map(p => <ProductCard key={p.id} product={p} onOpen={onOpen} />)}</div>
        : <p className="muted">No crafts match your search. Try another word or category.</p>}
    </section>
  )
}
