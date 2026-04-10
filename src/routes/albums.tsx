import { useEffect, useState } from 'react';
import { useParams, useNavigate, Outlet, useOutletContext } from 'react-router-dom';

interface Albums {
  userId: number;
  id: number;
  title: string;
}

interface User {
  id: number;
  name: string;
}

export default function Albums() {
  const { userId, albumId } = useParams();
  const [albums, setAlbums] = useState<Albums[]>([]);
  const navigate = useNavigate();
  const user = useOutletContext<User>();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/albums?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => setAlbums(data));
  }, [userId]);

  function handleAlbumDetail(id: number) {
    navigate(`${id}`);
  }

  return (
    <div>
      {!albumId && (
        <>
          <h4 className="fw-bold mb-3">Albums</h4>
          <div className="list-group">
            {albums.map((album) => (
              <button
                key={album.id}
                className="list-group-item list-group-item-action"
                onClick={() => handleAlbumDetail(album.id)}
              >
                <span className="me-2">🗂</span> {album.title}
              </button>
            ))}
          </div>
        </>
      )}
      {albumId && <Outlet context={user} />}
    </div>
  );
}
