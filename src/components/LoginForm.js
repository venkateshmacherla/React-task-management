import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUsers } from "../utils/storage";

function LoginForm() {
  const { setCurrentUser } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login(e) {
    e.preventDefault();

    const users = getUsers();
    const user = users.find(
      u =>
        u.username === username.trim() &&
        u.password === password.trim()
    );

    if (user) {
      setCurrentUser(user);
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={login}>
        <h2 className="login-title">Login</h2>

        <input
          className="login-input"
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="login-button" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
