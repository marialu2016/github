
import Contenido from '../Components/Contenido'
import ContenidoOtro from '../Components/ContenidoOtro'

function Home() {
  return (
  <div>
    <h2>Bienvenido a la Página Principal</h2>
    <Contenido />
     <ContenidoOtro titulo="Saludamos desde Props"/>
  </div>
  )
}

export default Home