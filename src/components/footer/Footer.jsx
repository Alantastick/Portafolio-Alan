import "./Footer.css"
const Footer = () => {
  return (
    <footer className="footer" id="contacto">
      <div className="footer__container">
        <p className="footer__logo">AlanTapia</p>
        
        <ul className="footer__menu">
          <li><a href="#Inicio">Inicio</a></li>
          <li><a href="#">Sobre mi</a></li>
          <li><a href="#">Proyectos</a></li>
          <li><a href="#">Experiencia</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </div>
      
      <p className="footer__copy">© 2026 AlanTapia - Todos los derechos reservados</p>
    </footer>
  )
}

export default Footer