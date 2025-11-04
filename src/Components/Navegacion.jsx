import React from 'react'
import { Link, NavLink} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Navegacion() {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <Link to="/" className="mx-3 text-decoration-none text-primary">Inicio</Link>
        </li>
        <li class="nav-item">
            <Link to="/about" className="mx-3 text-decoration-none text-primary">Quienes Somos</Link>
        </li>
        <li class="nav-item">
           <Link to="/contacto" >Contacto</Link>
        </li>
        <li class="nav-item">
           <NavLink to="/servicios"className="mx-3 text-decoration-none text-primary">Servicios</NavLink>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
    </>
  )
}

export default Navegacion