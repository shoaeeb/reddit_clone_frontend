import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/navbar.module.css";

export default function Navbar() {
  const { logout, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  if (!isAuthenticated) {
    return (
      <nav className={styles.navbar}>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    );
  }

  return (
    <nav className={styles.navbar}>
      <Link to="/feed">Home</Link>
      <div className={styles.dropdown}>
        <span className={styles.dropBtn}>{user.username}</span>
        <div className={styles.dropdownContent}>
          <Link className={styles.link} to="/settings">
            Settings
          </Link>
          <button className={styles.link} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
