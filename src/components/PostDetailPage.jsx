import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "../styles/postdetailpage.module.css";
import VoteButtons from "./VoteButtons";
import Comments from "./Comments";
import apiFetch from "../utils/apiFetch";

import { useAuth } from "../context/AuthContext";

const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";
export default function PostDetailPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const userWantsToDelete = window.confirm(
        "Are you sure you want to delete this?"
      );
      if (!userWantsToDelete) {
        return;
      }
      const response = await apiFetch(`${BASE_URL}/api/posts/${postId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      navigate("/feed");
    } catch (error) {
      console.log(error);
    }
  };

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPost() {
      setLoading(true);
      try {
        const response = await fetch(`${BASE_URL}/api/posts/${postId}`, {
          credentials: "include",
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Post not found");
        }
        setPost(data.post);
      } catch (error) {
        console.log(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [postId]);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className={styles.postCard}>
      <h1>{post?.title}</h1>
      <p>{post?.body}</p>
      <div className={styles.postMeta}>
        <span>Posted by {post?.author?.username}</span>
        <span>{new Date(post?.createdAt).toLocaleDateString()}</span>
      </div>
      <VoteButtons
        postId={post._id}
        initialUserVote={post.userVote}
        initialScore={post.score}
      />
      {user?.id.toString() === post?.author?._id?.toString() && (
        <button onClick={handleDelete}>Delete</button>
      )}
      <Comments postId={post?._id} />
    </div>
  );
}
