import { Link, useNavigate } from "react-router-dom";
import styles from "../styles/login.module.css";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const result = await login(email, password);
      if (result.success) {
        navigate("/feed");
        return;
      }
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <p className={styles.title}> Welcome to Reddit</p>
        <form onSubmit={handleSubmit} className={styles.loginForm}>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              placeholder="example@gmail.com"
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              type="password"
              id="password"
              required
            />
          </div>
          <div className={styles.formActions}>
            <button
              disabled={loading}
              type="submit"
              className={styles.submitBtn}
            >
              Log In
            </button>
          </div>
          <p>Do not have a account?</p>
          <Link className={styles.registerLink} to="/register">
            Register
          </Link>
        </form>
      </div>
    </div>
  );
}
