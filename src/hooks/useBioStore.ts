import { create } from "zustand";

interface BioState {
  id: string;
  username: string;
  displayName: string;
  description: string;
  avatarUrl: string;
  theme: string;
  socials: any;
  contact: any;
  setBio: (bio: Partial<BioState>) => void;
}

export const useBioStore = create<BioState>((set) => ({
  id: "",
  username: "",
  displayName: "",
  description: "",
  avatarUrl: "",
  theme: "default",
  socials: {},
  contact: {},
  setBio: (bio) => set((state) => ({ ...state, ...bio })),
}));
