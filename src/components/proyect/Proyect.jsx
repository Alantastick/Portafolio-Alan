import "./Proyect.css"
const Proyect = () => {
  return (
    <section className="proyect" id="proyectos">
      <h2 className="proyect__title">MIS PROYECTOS</h2>
      
      <div className="proyect__container">
        <div className="proyect__card">
          <img 
            src="https://via.placeholder.com/400x250/008080/ffffff?text=Proyecto+1" 
            alt="Proyecto 1" 
            className="proyect__img" 
          />
          <h3 className="proyect__name">Proyecto 1</h3>
          <p className="proyect__description">
            Descripción breve de lo que hace este proyecto y las tecnologías utilizadas.
          </p>
          <a href="#" className="btn btn__light">Ver proyecto</a>
        </div>

        <div className="proyect__card">
          <img 
            src="https://via.placeholder.com/400x250/008080/ffffff?text=Proyecto+2" 
            alt="Proyecto 2" 
            className="proyect__img" 
          />
          <h3 className="proyect__name">Proyecto 2</h3>
          <p className="proyect__description">
            Descripción breve de lo que hace este proyecto y las tecnologías utilizadas.
          </p>
          <a href="#" className="btn btn__light">Ver proyecto</a>
        </div>

        <div className="proyect__card">
          <img 
            src="https://via.placeholder.com/400x250/008080/ffffff?text=Proyecto+3" 
            alt="Proyecto 3" 
            className="proyect__img" 
          />
          <h3 className="proyect__name">Proyecto 3</h3>
          <p className="proyect__description">
            Descripción breve de lo que hace este proyecto y las tecnologías utilizadas.
          </p>
          <a href="#" className="btn btn__light">Ver proyecto</a>
        </div>
      </div>
    </section>
  )
}

export default Proyect