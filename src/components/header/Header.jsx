import Main from "../main/Main"
import "./Header.css"

import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <na className="navbar__container">
        <p className="navbar__logo">AlanTapia</p>
        <ul className="navbar__menu">
          <li><a href="#">Inicio</a></li>
          <li><a href="#about">Sobre mi</a></li>
          <li><a href="#project">Proyectos</a></li>
          <li><a href="#experticie">Experiencia</a></li>
          <li><a href="#contact">Contacto</a></li>
          <Link to ="/login">Ingresar</Link>
          <Link to ="/register">Registrar</Link>

        </ul>
      </na>
      <Main/>
    </header>
  )
}

export default Header