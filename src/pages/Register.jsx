import { Link } from "react-router";
import "./Register.css"
const Register = () => {
  return (
    <>
      <div className="Registro">
        <h1>Register page</h1>
        <Link to="/" className="btn btn__register">Regresar</Link>
    </div>
    </>
  )
}

export default Register
