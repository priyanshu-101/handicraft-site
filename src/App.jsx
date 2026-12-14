import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import { Perks, Story, Reviews, Contact, Footer } from './components/Sections'
export default function App() {
  const [active, setActive] = useState(null)
  return (<>
    <Header />
    <main><Hero /><Perks /><ProductGrid onOpen={setActive} /><Story /><Reviews /><Contact /></main>
    <Footer />
    {active && <ProductModal product={active} onClose={() => setActive(null)} />}
  </>)
}
