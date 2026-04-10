import { useLoaderData, useParams } from 'react-router-dom';

interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ params }: { params: { postId: string } }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}/comments`);
  if (!res.ok) throw new Error("User comments could not be loaded");
  return res.json();
}

const commentColors = ['#6c63ff', '#ff6584', '#43b89c', '#f9a825', '#e91e8c'];

export default function Comments() {
  const comments = useLoaderData() as Comment[];
  const { postId } = useParams();

  return (
    <div className="mt-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <h5 className="fw-bold mb-0">💬 Comments</h5>
        <span className="badge" style={{ background: '#6c63ff' }}>Post #{postId}</span>
      </div>
      <div className="d-flex flex-column gap-2">
        {comments.map((comment: Comment, i) => (
          <div
            key={comment.id}
            className="comment-card"
            style={{ borderLeftColor: commentColors[i % commentColors.length] }}
          >
            <div className="d-flex justify-content-between mb-1">
              <strong style={{ color: commentColors[i % commentColors.length] }}>
                {comment.name}
              </strong>
              <small className="text-muted">{comment.email}</small>
            </div>
            <p className="mb-0 text-muted small">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}