import "./Footer.css"
import mail from "../../assets/mail.svg"
const Footer = () => {
  return (
    <footer className="container" id="contact">
      <div className="fooder">
          <h2 className="fooder__title">Contáctame</h2>
          <div className="fooder__icons">
              <a href="#" className="fa-brands fa-facebook"></a>
              <a href="#" className="fa-brands fa-x"></a>
              <a href="#" className="fa-brands fa-github"></a>
              <a href="#" className="fa-brands fa-whatsapp"></a>
          </div>
          <p className="fooder__copy">Derechos reservados &copy;</p>
      </div>
      <figure className="fooder__img">
          <img src={mail} alt="contacto" className="fooder__picture" />
      </figure>
    </footer>
  )
}

export default Footer