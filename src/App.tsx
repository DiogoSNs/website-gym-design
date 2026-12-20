import { Header } from './components/layout/Header'
import { ComoFunciona } from './sections/ComoFunciona'
import { Espaco } from './sections/Espaco'
import { Footer } from './sections/Footer'
import { Fundador } from './sections/Fundador'
import { Hero } from './sections/Hero'
import { Metodo } from './sections/Metodo'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metodo />
        <Espaco />
        <Fundador />
        <ComoFunciona />
      </main>
      <Footer />
    </>
  )
}
