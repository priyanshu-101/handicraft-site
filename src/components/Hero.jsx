import { SITE } from '../config'
export default function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div>
        <h1>{SITE.tagline}</h1>
        <p>Pottery, textiles, brass and painting from artisans we know by name. Every piece ships with its maker's story.</p>
        <a className="btn" href="#shop">Browse the collection</a>
      </div>
      <div className="hero-art" aria-hidden="true" />
    </section>
  )
}
