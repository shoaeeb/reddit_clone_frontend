import { useState } from "react";
import styles from "../styles/vote-buttons.module.css";
import apiFetch from "../utils/apiFetch";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

function VoteButtons({ postId, initialScore, initialUserVote }) {
  const [score, setScore] = useState(initialScore);
  const [userVote, setUserVote] = useState(initialUserVote);

  async function handleVote(value) {
    try {
      const response = await apiFetch(`${BASE_URL}/api/posts/${postId}/vote`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ value }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setScore(data.score);
      setUserVote(data.userVote);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className={styles.container}>
      <button
        className={`${styles.voteBtn} ${styles.upvote} ${
          userVote === 1 ? styles.active : ""
        }`}
        onClick={() => handleVote(1)}
      >
        ▲
      </button>
      <span>{score}</span>
      <button
        className={`${styles.voteBtn} ${styles.downvote} ${
          userVote === -1 ? styles.active : ""
        }`}
        onClick={() => handleVote(-1)}
      >
        ▼
      </button>
    </div>
  );
}

export default VoteButtons;
