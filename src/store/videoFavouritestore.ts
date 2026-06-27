import { create } from "zustand"
import { doc, setDoc, getDoc, arrayUnion, arrayRemove } from "firebase/firestore"
import { db } from "../firebase"
import type { VideoAPI } from "../types/video.types"

interface VideoFavouritesStore {
  favourites: VideoAPI[]
  toggleFavourites: (uid: string, video: VideoAPI) => Promise<void>
  isFavourite: (id: number) => boolean
  loadFavourites: (uid: string) => Promise<void>
}

export const useVideoFavouriteStore = create<VideoFavouritesStore>((set, get) => ({
  favourites: [],

  toggleFavourites: async (uid, video) => {
    const exists = get().favourites.some((f) => f.id === video.id)

    if (exists) {
      set({ favourites: get().favourites.filter((f) => f.id !== video.id) })
      await setDoc(doc(db, "videoFavourites", uid), { videos: arrayRemove(video) }, { merge: true })
    } else {
      set({ favourites: [...get().favourites, video] })
      await setDoc(doc(db, "videoFavourites", uid), { videos: arrayUnion(video) }, { merge: true })
    }
  },

  isFavourite: (id) => get().favourites.some((f) => f.id === id),

  loadFavourites: async (uid) => {
    const docSnap = await getDoc(doc(db, "videoFavourites", uid))
    if (docSnap.exists()) {
      set({ favourites: docSnap.data().videos })
    } else {
      set({ favourites: [] })
    }
  },
}))