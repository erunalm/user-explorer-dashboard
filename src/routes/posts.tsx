import { useEffect, useState } from 'react';
import { useParams, useNavigate, Outlet, useOutletContext } from 'react-router-dom';
import { userFavStore } from '../stores/fav-store';

interface Posts {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
}

export default function UserPosts() {
  const { userId, postId } = useParams();
  const [posts, setPosts] = useState<Posts[]>([]);
  const navigate = useNavigate();
  const user = useOutletContext<User>();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, [userId]);

  function handlePostDetail(id: number) {
    navigate(`${id}`);
  }

  const { pushFavPosts, removeFavPost, favPosts } = userFavStore();

  return (
    <div>
      {!postId && (
        <>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Posts</h4>
            <span className="badge bg-danger">
              ♥ {favPosts.length} liked
            </span>
          </div>
          <div className="list-group">
            {posts.map((post: Posts) => {
              const isFav = favPosts.some((p) => p.id === post.id);
              return (
                <div key={post.id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                  <span className="me-2">{post.title}</span>
                  <div className="d-flex gap-2 flex-shrink-0">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handlePostDetail(post.id)}
                    >
                      Detail
                    </button>
                    <button
                      className="btn btn-sm"
                      style={{ background: 'none', border: 'none', fontSize: '18px', color: isFav ? 'red' : '#aaa', padding: '0 4px' }}
                      onClick={() => isFav ? removeFavPost(post.id) : pushFavPosts(post)}
                    >
                      {isFav ? '♥' : '♡'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
      {postId && <Outlet context={user} />}
    </div>
  );
}