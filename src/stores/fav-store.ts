import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoritesState {
  favPhotos: any[];
  favPosts: any[];
  pushFavPhotos: (photo: any, userId: number) => void;
  removeFavPhoto: (photoId: number) => void;
  pushFavPosts: (post: any) => void;
  removeFavPost: (postId: number) => void;
}

export const userFavStore = create<FavoritesState>()(persist(
  (set, get) => ({
    favPhotos: [],
    favPosts: [],


    pushFavPhotos: (photo, userId) => {
      const { favPhotos } = get();


      const isAlreadyFav = favPhotos.some((p) => p.id === photo.id);

      if (!isAlreadyFav) {
        set({
          favPhotos: [...favPhotos, { ...photo, userId }],
        });
      }
    },

    removeFavPhoto: (photoId) =>
      set((state) => ({
        favPhotos: get().favPhotos.filter((p) => p.id !== photoId),
      })),


    pushFavPosts: (post) => {
      const oldPosts = get().favPosts;

      const isAlreadyFav = oldPosts.some((p) => p.id === post.id)

      if (!isAlreadyFav) {

        set({ favPosts: [...oldPosts, { ...post }], })
      }

    },

    removeFavPost: (postId) =>
      set((state) => ({
        favPosts: get().favPosts.filter((p) => p.id !== postId),
      })),




  }))

)






