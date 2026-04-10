import { useEffect, useState } from 'react';
import { useParams, Outlet, useNavigate, useOutletContext } from 'react-router-dom';

interface Album {
  id: number;
  title: string;
  userId: number;
}

interface User {
  id: number;
  name: string;
}

export default function Album() {
  const { userId, albumId } = useParams();
  const [album, setAlbum] = useState<Album | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const user = useOutletContext<User>();

  useEffect(() => {
    if (!albumId) return;
    fetch(`https://jsonplaceholder.typicode.com/albums/${albumId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Album could not be fetched");
        return res.json();
      })
      .then((data: Album) => {
        if (userId && data.userId.toString() !== userId) {
          setError("This album does not belong to this user.");
        } else {
          setAlbum(data);
        }
      })
      .catch(() => setError("Album could not be fetched"));
  }, [userId, albumId]);

  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <>
      {album ? (
        <div className="mb-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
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
              <li className="breadcrumb-item active">{album.title}</li>
            </ol>
          </nav>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/users/${userId}/albums/${albumId}/photos`)}
          >
            📷 View Photos
          </button>
        </div>
      ) : (
        <div className="d-flex justify-content-center py-4">
          <div className="spinner-border text-primary" role="status" />
        </div>
      )}
      <Outlet context={user} />
    </>
  );
}