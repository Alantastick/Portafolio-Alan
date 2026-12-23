import { Link } from "react-router";
import "./Login.css"
const Login = () => {
  return (
  <>
    <div className="Login">
      <h1>Login page</h1>
      <Link to="/" className="btn btn__login">Regresar</Link>
    </div>
    
  </>
  )
}

export default Login
