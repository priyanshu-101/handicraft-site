import { useState } from 'react'
import { SITE } from '../config'
import { PERKS, REVIEWS } from '../data/content'
export const Perks = () => (
  <section className="wrap perks" aria-label="Why buy from us">
    {PERKS.map(p => <div key={p.title}><h3>{p.title}</h3><p className="muted">{p.text}</p></div>)}
  </section>
)
export const Story = () => (
  <section className="wrap section story" id="story"><h2>Our story</h2>
    <p>We work directly with families of potters, weavers and metalsmiths. No middlemen, fair prices, and a name on every piece.</p></section>
)
export const Reviews = () => (
  <section className="wrap section" id="reviews"><h2>What customers say</h2>
    <div className="reviews">{REVIEWS.map(r => <figure key={r.name}><blockquote>{r.text}</blockquote><figcaption className="muted">{r.name}</figcaption></figure>)}</div></section>
)
export function Contact() {
  const [f, setF] = useState({ name: '', message: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const send = e => {
    e.preventDefault()
    const t = encodeURIComponent(`Hi, I'm ${f.name}. ${f.message}`)
    window.open(`https://wa.me/${SITE.whatsapp}?text=${t}`, '_blank', 'noopener')
  }
  return (
    <section className="wrap section contact" id="contact">
      <div><h2>Talk to us</h2><p>{SITE.address}</p><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
      <form onSubmit={send}>
        <label>Your name<input required value={f.name} onChange={set('name')} /></label>
        <label>Message<textarea required rows="4" value={f.message} onChange={set('message')} /></label>
        <button className="btn" type="submit">Send on WhatsApp</button>
      </form>
    </section>
  )
}
export const Footer = () => <footer className="wrap foot">© {new Date().getFullYear()} {SITE.name}. Handmade in India.</footer>
