import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from "../styles/feed.module.css";
import VoteButtons from "../components/VoteButtons";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${BASE_URL}/api/posts`, {
          method: "GET",
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to load posts");
        }
        setPosts(data.posts);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Feed</h1>
        <Link to="/create-post" className={styles.createBtn}>
          + Create Post
        </Link>
      </div>
      {loading && <p>Loading...</p>}
      {!loading && error != "" && <p className={styles.errorText}>{error}</p>}
      {!loading && error === "" && posts.length === 0 && (
        <p className={styles.emptyState}>No Posts yet. Be the first to Post!</p>
      )}

      {!loading &&
        error === "" &&
        posts.map((post) => (
          <div key={post._id} className={styles.postCard}>
            <h3>{post?.title}</h3>
            <p>{post?.body}</p>

            <div className={styles.postMeta}>
              <span>Posted By {post?.author?.username}</span>
              <span>{new Date(post?.createdAt).toLocaleDateString()}</span>
              <Link to={`/post/${post._id}`}>Go to individual Post</Link>
            </div>
            <VoteButtons
              initialScore={post.score}
              initialUserVote={post.userVote}
              postId={post._id}
            />
          </div>
        ))}
    </div>
  );
}
