import Main from "../main/Main"
import "./Header.css"
import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <nav className="navbar__container" id="Inicio">
        <p className="navbar__logo">AlanTapia</p>
        <ul className="navbar__menu">
          <li><a href="#Inicio">Inicio</a></li>
          <li><a href="#">Sobre mi</a></li>
          <li><a href="#Proyectos">Proyectos</a></li>
          <li><a href="#">Experiencia</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li><Link to="/login">Ingreso</Link></li>
          <li><Link to="/register">Registro</Link></li>


        </ul>
      </nav>
      <Main/>
    </header>
  )
}

export default Header