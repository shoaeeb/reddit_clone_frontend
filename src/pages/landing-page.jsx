import { useNavigate } from "react-router-dom";
import styles from "../styles/main.module.css";

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <p className={styles.title}> Welcome to Reddit</p>
        <p style={{ marginTop: "6px" }}>Click below to login</p>
        <button
          style={{
            marginTop: "6px",
          }}
          className={styles.loginBtn}
          onClick={() => {
            navigate("/login");
          }}
        >
          Click Here to Login
        </button>
      </div>
    </div>
  );
}
