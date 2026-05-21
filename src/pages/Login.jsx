import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (loginData.email && loginData.password) {
      alert("Login successful!");
      navigate("/");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleLogin}>
        <h1>Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={loginData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={loginData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;