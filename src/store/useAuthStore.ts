import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { create } from "zustand";
import { auth, googleProvider } from "../firebase";

interface AuthStore {
  user: User | null;
  loading: boolean;
  signInwithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: true,

  signInwithGoogle: async () => {
    await signInWithPopup(auth, googleProvider);
  },
  signOut: async () => {
    await signOut(auth);
  },
}));
onAuthStateChanged(auth, (firebaseUser) => {
  useAuthStore.setState({ user: firebaseUser, loading: false });
});
