import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = () => {

    if(email && password){
      navigate("/dashboard");
    }
    else{
      alert("Please enter email and password");
    }

  };


  return (
    <div className="login-container">

      {/* Left Side */}
      <div className="left-section">

        <h1>Peer Marking System</h1>

        <p>"Fair Review, Better Learning."</p>

      </div>


      {/* Right Side */}
      <div className="right-section">

        <h2>Welcome Back!</h2>

        <p>Login to your account</p>


        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />


        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />


        <button onClick={handleLogin}>
          Login
        </button>


      </div>

    </div>
  );
}

export default Login;