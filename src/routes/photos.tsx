/* eslint-disable @typescript-eslint/no-unused-expressions */
import { useParams } from 'react-router-dom';
import { userFavStore } from '../stores/fav-store';
import { useEffect, useState } from 'react';

interface Photos {
  albumId: number;
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export default function Photos() {
  const { albumId, userId } = useParams();
  const [photos, setPhotos] = useState<Photos[]>([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${albumId}`)
      .then((res) => res.json())
      .then((data) => setPhotos(data));
  }, [albumId]);

  const favPhotos = userFavStore((state) => state.favPhotos);
  const pushFavPhotos = userFavStore((state) => state.pushFavPhotos);
  const removeFavPhoto = userFavStore((state) => state.removeFavPhoto);

  return (
    <div>
      <h4 className="fw-bold mb-3">Photos</h4>
      <ul className="photo-grid">
        {photos.map((photo) => {
          const isAlreadyFav = favPhotos.some((p) => p.id === photo.id);
          return (
            <li key={photo.id} className="photo-item">
              <img
                src={`https://picsum.photos/seed/${photo.id}/150/150`}
                alt={photo.title}
              />
              <button
                className="heart-btn"
                style={{ color: isAlreadyFav ? 'red' : '#aaa' }}
                title={isAlreadyFav ? 'Unlike' : 'Like'}
                onClick={() => {
                  if (!isAlreadyFav) {
                    pushFavPhotos(photo, Number(userId));
                  } else {
                    removeFavPhoto(photo.id);
                  }
                }}
              >
                {isAlreadyFav ? '♥' : '♡'}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}