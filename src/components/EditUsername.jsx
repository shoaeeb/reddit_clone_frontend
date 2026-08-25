import { useAuth } from "../context/AuthContext";
import styles from "../styles/edit-username.module.css";
import { useEffect, useState } from "react";
import apiFetch from "../utils/apiFetch";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";
export default function EditUsername() {
  const { user, updateUser } = useAuth();
  const [newUsername, setNewUsername] = useState(user.username);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (status !== "available") return;
    try {
      setLoading(true);

      const response = await apiFetch(`${BASE_URL}/api/users/username`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ newUsername }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to update usernamme");
      }
      updateUser({ username: data.user.username });
      setStatus(null);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    console.log(newUsername === user.username);
    if (newUsername === user.username || newUsername.length < 3) {
      setStatus(null);
      return;
    }

    setStatus("checking");

    const timer = setTimeout(async () => {
      try {
        const response = await apiFetch(
          `${BASE_URL}/api/users/check-username?username=${newUsername}`
        );
        const { available } = await response.json();
        console.log(available);
        setStatus(available ? "available" : "taken");
      } catch (error) {
        console.log(error);
        setStatus(null);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [newUsername, user.username]);
  return (
    <div className={styles.card}>
      {status === "checking" && <p>Checking availability ....</p>}
      {status === "available" && <p style={{ color: "green" }}>Available</p>}
      {status === "taken" && (
        <p style={{ color: "red" }}>Username already taken</p>
      )}
      <form onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label htmlFor="username">Username</label>
          <input
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
          <div className={styles.formActions}>
            <button
              className={styles.submitBtn}
              type="submit"
              disabled={status !== "available" || loading}
            >
              {loading ? "Saving..." : "Submit"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
