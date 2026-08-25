import { Link, useNavigate } from "react-router-dom";
import styles from "../styles/register.module.css";
import { generateUsername } from "../utils/generateUsername";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5173";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [usernameLoading, setUsernameLoading] = useState(true);

  useEffect(() => {
    async function findAvailableUsername(maxAttempts = 5) {
      setUsernameLoading(true);
      try {
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          const candidate = generateUsername();
          const response = await fetch(`
            ${BASE_URL}/api/users/check-username?username=${candidate}`);

          const result = await response.json();
          if (result.available) {
            setUsername(candidate);
            return;
          }
        }
        setError(
          "Could not generate a unique username, please refresh the page."
        );
      } catch (error) {
        console.log(error);
        setError("Something went wrong while generating your username");
      } finally {
        setUsernameLoading(false);
      }
    }
    findAvailableUsername();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const result = await register(email, password, username);
      if (result.success) {
        navigate("/feed");
      } else {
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
            <label>Username</label>
            <input type="text" value={username} disabled />
            <p className={styles.info}>You can change this later in settings</p>
          </div>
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
              disabled={loading || usernameLoading}
              type="submit"
              className={styles.submitBtn}
            >
              {loading ? "Signing Up..." : "Sign Up"}
              {usernameLoading && "Preparing"}
            </button>
          </div>
          <p>Already have an account?</p>
          <Link className={styles.registerLink} to="/login">
            Log In
          </Link>
        </form>
      </div>
    </div>
  );
}
