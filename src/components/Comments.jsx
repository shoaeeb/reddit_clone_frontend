import { useEffect, useState } from "react";
import styles from "../styles/comments.module.css";
import apiFetch from "../utils/apiFetch";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";
export default function Comments({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCommentBody, setNewCommentBody] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchComments() {
      setLoading(true);
      try {
        const response = await apiFetch(`${BASE_URL}/api/comments/${postId}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to load comments");
        }
        setComments(data.comments);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchComments();
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!newCommentBody.trim()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await apiFetch(`${BASE_URL}/api/comments/${postId}`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ body: newCommentBody }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setComments((prev) => [...prev, data.comment]);
      setNewCommentBody("");
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.heading}>Comments</h3>
      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <textarea
          resize="none"
          className={styles.textarea}
          value={newCommentBody}
          onChange={(e) => setNewCommentBody(e.target.value)}
          placeholder="Add a comment...."
        />
        <button
          className={styles.submitBtn}
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Posting..." : "Comment"}
        </button>
      </form>
      {loading && <p className={styles.loadingText}>Loading comments..</p>}
      {!loading && comments.length === 0 && (
        <p className={styles.emptyState}>No comments yet. Be the first</p>
      )}
      {!loading &&
        comments.map((comment) => {
          return (
            <div className={styles.commentCard} key={comment?._id}>
              <span className={styles.commentAuthor}>
                {comment?.author?.username}
              </span>
              <span className={styles.commentDate}>
                {new Date(comment?.createdAt).toLocaleDateString()}
              </span>
              <p className={styles.commentBody}>{comment?.body}</p>
            </div>
          );
        })}
    </div>
  );
}
