import { useState } from "react";

function Login({ onLogin, goRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    const stored = localStorage.getItem(username);
    if (stored === password) {
      localStorage.setItem("loggedInUser", username);
      onLogin(username);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🔐 Login</h2>

        <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

        <button className="convert" onClick={login}>Login</button>
        {error && <p style={{color:"red"}}>{error}</p>}

        <p className="link" onClick={goRegister}>New user? Register</p>
      </div>
    </div>
  );
}

export default Login;
