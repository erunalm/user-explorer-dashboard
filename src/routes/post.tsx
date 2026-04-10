import { useEffect, useState } from 'react';
import { useParams, Outlet, useNavigate, useOutletContext } from 'react-router-dom';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface User {
  id: number;
  name: string;
}

export default function Post() {
  const { userId, postId } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const user = useOutletContext<User>();

  useEffect(() => {
    if (!postId) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Post could not be loaded.");
        return res.json();
      })
      .then((data: Post) => {
        if (userId && data.userId.toString() !== userId) {
          setError("This post does not belong to the specified user.");
        } else {
          setPost(data);
        }
      })
      .catch(() => setError("Post could not be loaded."));
  }, [userId, postId]);

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <>
      {post ? (
        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <nav aria-label="breadcrumb" className="mb-2">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <span
                    role="button"
                    className="text-primary"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/users/${userId}`)}
                  >
                    {user.name}
                  </span>
                </li>
                <li className="breadcrumb-item active">{post.title}</li>
              </ol>
            </nav>
            <p className="card-text text-muted">{post.body}</p>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => navigate(`/users/${userId}/posts/${postId}/comments`)}
            >
              💬 View Comments
            </button>
          </div>
        </div>
      ) : (
        <div className="d-flex justify-content-center py-4">
          <div className="spinner-border text-primary" role="status" />
        </div>
      )}
      <Outlet />
    </>
  );
}
