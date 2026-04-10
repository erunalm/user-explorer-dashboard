import { useNavigate } from "react-router-dom";
import { userFavStore } from "../stores/fav-store";

export default function LikedPhotos() {
  const favPhotos = userFavStore((state) => state.favPhotos);
  const removeFavPhoto = userFavStore((state) => state.removeFavPhoto);
  const navigate = useNavigate();

  return (
    <div className="mt-3">
      <div className="d-flex align-items-center gap-2 mb-3">
        <h4 className="fw-bold mb-0">❤️ Liked Photos</h4>
        <span className="badge bg-danger">{favPhotos.length}</span>
      </div>
      {favPhotos.length === 0 ? (
        <p className="text-muted">You haven't liked any photos yet.</p>
      ) : (
        <ul className="photo-grid">
          {favPhotos.map((photo) => (
            <li key={photo.id} className="photo-item">
              <img
                src={`https://picsum.photos/seed/${photo.id}/150/150`}
                alt={photo.title}
              />
              <div className="d-flex gap-2 mt-1">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => navigate(`/users/${photo.userId}/albums/${photo.albumId}/photos`)}
                >
                  Go to album
                </button>
                <button
                  className="heart-btn"
                  style={{ color: "red" }}
                  onClick={() => removeFavPhoto(photo.id)}
                  title="Unlike"
                >
                  ♥
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
