import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // UI-only validation
    setError("Invalid email or password");
  };

  return (
    <div className="container">
      <div className="form-wrapper">
        <div className="form-card">
          <h1>Sign In</h1>

          <form onSubmit={handleLogin}>
            {/* Email */}
            <div className="input-group">
              <span className="input-icon"></span>
              <input type="email" placeholder="Email Address" required />
            </div>

            {/* Password */}
            <div className="input-group">
              <span className="input-icon"></span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                
              </span>
            </div>

            {/* Error Message */}
            {error && <p className="error-text">{error}</p>}

            <button type="submit">Login</button>
          </form>

          <p className="form-footer-text">
            Don’t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
