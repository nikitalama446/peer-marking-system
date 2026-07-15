import "./Login.css";

function Login() {
  return (
    <div className="login-container">

      {/* Left Side */}
      <div className="left-section">

        <h1>College</h1>

        <h2>Peer Marking System</h2>

        <p>"Fair Review, Better Learning."</p>

      </div>

      {/* Right Side */}

      <div className="right-section">

        <h2>Welcome Back!</h2>

        <p>Login to your account</p>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button>Login</button>

      </div>

    </div>
  );
}

export default Login;