import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Dummy user data
  const user = {
    username: "admin",
    password: "123",
  };

  // Handle login
  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === user.username && password === user.password) {
      setMessage("Login successful!");
      localStorage.setItem("isLoggedIn", "1");
      navigate("/Notes");
    } else {
      setMessage("Invalid username or password");
    }
  };

  return (
    <>
      <div className="login-wrapper">
        <div className="login-box">
          <h1>Login Page</h1>

          <form onSubmit={handleSubmit}>
            <label>Username</label>
            <br />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <br />

            <label>Password</label>
            <br />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <button type="submit" style={{ marginTop: "10px" }}>
              Login
            </button>
          </form>

          <p>{message}</p>
        </div>
      </div>
    </>
  );
}

export default Login;
