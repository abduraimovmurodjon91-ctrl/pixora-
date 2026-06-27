import { create } from "zustand";
import {
  doc,
  setDoc,
  getDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";

import type { Photo } from "../types/photo.types";
import { db } from "../firebase";

interface FavouritesStore {
  favourites: Photo[];
  toggleFavourites: (uid: string, photo: Photo) => Promise<void>;
  isFavourite: (id: number) => boolean;
  loadFavourite: (uid: string) => Promise<void>;
}

export const useFavouriteStore = create<FavouritesStore>((set, get) => ({
  favourites: [],

  toggleFavourites: async (uid, photo) => {
    const exists = get().favourites.some((f) => f.id === photo.id);

    if (exists) {
      set({ favourites: get().favourites.filter((f) => f.id !== photo.id) });

      await setDoc(
        doc(db, "favourites", uid),
        { photos: arrayRemove(photo) },
        { merge: true },
      );
    } else {
      set({ favourites: [...get().favourites, photo] });

      await setDoc(
        doc(db, "favourites", uid),
        { photos: arrayUnion(photo) },
        { merge: true },
      );
    }
  },
  isFavourite: (id) => get().favourites.some((f) => f.id === id),
  loadFavourite: async (uid) => {
    const docSnap = await getDoc(doc(db, "favourites", uid));

    if (docSnap.exists()) {
      set({ favourites: docSnap.data().photos });
    } else {
      set({ favourites: [] });
    }
  },
}));
