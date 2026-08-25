import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/create-page.module.css";
import apiFetch from "../utils/apiFetch";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

function CreatePostPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === "" || body.trim() === "") {
      setError("Title and Body are required");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const response = await apiFetch(`${BASE_URL}/api/posts`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to create post");
      }
      navigate("/feed");
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <h1>Create A Post</h1>
      <form onSubmit={handleSubmit}>
        {error && <p className={styles.errorText}>{error}</p>}
        <div className={styles.inputGroup}>
          <label htmlFor="title">Title</label>
          <input
            placeholder="An Interesting Title"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            id="title"
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What's on your mind?"
            rows={6}
          />
        </div>
        <button className={styles.submitBtn} type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post"}
        </button>
      </form>
    </div>
  );
}

export default CreatePostPage;
