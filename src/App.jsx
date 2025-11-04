import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contacto from './Pages/Contacto'
import Navegacion from './Components/Navegacion'
import Servicios from './Pages/Servicios'

function App() {
  return (
  <>
    <Navegacion/>
    <Routes>
       <Route path='/' element={<Home />}/>
       <Route path='/about' element={<About />}/>
       <Route path='/contacto' element={<Contacto />}/>
       <Route path='/servicios' element={<Servicios />}/>
    </Routes>
  </>
  )
}

export default App
