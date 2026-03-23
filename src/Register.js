import { useState } from "react";

function Register({ goLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = () => {
    localStorage.setItem(username, password);
    alert("Registered successfully!");
    goLogin();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>📝 Register</h2>

        <input placeholder="Username" onChange={e=>setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />

        <button className="convert" onClick={register}>Register</button>
        <p className="link" onClick={goLogin}>Already have an account? Login</p>
      </div>
    </div>
  );
}

export default Register;
