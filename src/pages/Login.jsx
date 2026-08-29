import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
function Login() {
  const navigate = useNavigate();
  const { setCurrentUser } =
    useContext(StoreContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];
    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );
    if (!user) {

      alert(
        "Invalid Email or Password!"
      );

      return;
    }


    // Save user
    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );


    // Update global context
    setCurrentUser(user);


    alert(
      `Welcome ${user.name}!`
    );


    navigate("/");
  };


  return (

    <div className="auth-container">

      <form
        className="auth-card"
        onSubmit={handleLogin}
      >

        <h1>
          Welcome Back 👋
        </h1>

        <p>
          Login to your MegaMart account
        </p>


        <input
          type="email"
          placeholder="Email Address"
          required
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        <button type="submit">
          Login
        </button>


        <p className="switch">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </form>

    </div>
  );
}

export default Login;