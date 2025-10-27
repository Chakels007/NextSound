import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ITrack } from '@/types';

export interface QueueSong extends ITrack {
  addedAt: number;
  queueId: string;
}

interface QueueState {
  songs: QueueSong[];
  currentIndex: number;
  isPlaying: boolean;
  isSidebarOpen: boolean;
  repeatMode: 'none' | 'one' | 'all';
  shuffleMode: boolean;
  addToQueue: (track: ITrack) => void;
  removeFromQueue: (queueId: string) => void;
  reorderQueue: (fromIndex: number, toIndex: number) => void;
  clearQueue: () => void;
  setCurrentIndex: (index: number) => void;
  setPlaying: (isPlaying: boolean) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  playNext: () => void;
  playPrevious: () => void;
  moveToTop: (queueId: string) => void;
  removeDuplicates: () => void;
}

export const useQueueStore = create<QueueState>()(
  persist(
    (set, get) => ({
      songs: [],
      currentIndex: -1,
      isPlaying: false,
      isSidebarOpen: false,
      repeatMode: 'none',
      shuffleMode: false,

      addToQueue: (track: ITrack) => {
        const queueId = `${track.id}-${Date.now()}`;
        const queueSong: QueueSong = {
          ...track,
          addedAt: Date.now(),
          queueId,
        };
        set((state) => ({
          songs: [...state.songs, queueSong],
        }));
      },

      removeFromQueue: (queueId: string) => {
        set((state) => {
          const newSongs = state.songs.filter((song) => song.queueId !== queueId);
          const removedIndex = state.songs.findIndex((song) => song.queueId === queueId);
          
          // Adjust current index if needed
          let newCurrentIndex = state.currentIndex;
          if (removedIndex < state.currentIndex) {
            newCurrentIndex = state.currentIndex - 1;
          } else if (removedIndex === state.currentIndex) {
            newCurrentIndex = -1;
          }

          return {
            songs: newSongs,
            currentIndex: newCurrentIndex,
          };
        });
      },

      reorderQueue: (fromIndex: number, toIndex: number) => {
        set((state) => {
          const newSongs = [...state.songs];
          const [movedSong] = newSongs.splice(fromIndex, 1);
          newSongs.splice(toIndex, 0, movedSong);

          // Adjust current index
          let newCurrentIndex = state.currentIndex;
          if (fromIndex === state.currentIndex) {
            newCurrentIndex = toIndex;
          } else if (fromIndex < state.currentIndex && toIndex >= state.currentIndex) {
            newCurrentIndex = state.currentIndex - 1;
          } else if (fromIndex > state.currentIndex && toIndex <= state.currentIndex) {
            newCurrentIndex = state.currentIndex + 1;
          }

          return {
            songs: newSongs,
            currentIndex: newCurrentIndex,
          };
        });
      },

      clearQueue: () => {
        set({
          songs: [],
          currentIndex: -1,
          isPlaying: false,
        });
      },

      setCurrentIndex: (index: number) => {
        set({ currentIndex: index });
      },

      setPlaying: (isPlaying: boolean) => {
        set({ isPlaying });
      },

      toggleSidebar: () => {
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
      },

      setSidebarOpen: (isOpen: boolean) => {
        set({ isSidebarOpen: isOpen });
      },

      playNext: () => {
        set((state) => {
          if (state.songs.length === 0) return state;
          
          let nextIndex = state.currentIndex + 1;
          
          if (state.repeatMode === 'all' && nextIndex >= state.songs.length) {
            nextIndex = 0;
          } else if (nextIndex >= state.songs.length) {
            return state;
          }

          return { currentIndex: nextIndex };
        });
      },

      playPrevious: () => {
        set((state) => {
          if (state.songs.length === 0) return state;
          
          let prevIndex = state.currentIndex - 1;
          
          if (state.repeatMode === 'all' && prevIndex < 0) {
            prevIndex = state.songs.length - 1;
          } else if (prevIndex < 0) {
            return state;
          }

          return { currentIndex: prevIndex };
        });
      },

      moveToTop: (queueId: string) => {
        set((state) => {
          const songIndex = state.songs.findIndex((song) => song.queueId === queueId);
          if (songIndex === -1) return state;

          const newSongs = [...state.songs];
          const [song] = newSongs.splice(songIndex, 1);
          newSongs.unshift(song);

          return {
            songs: newSongs,
            currentIndex: songIndex === state.currentIndex ? 0 : state.currentIndex,
          };
        });
      },

      removeDuplicates: () => {
        set((state) => {
          const seen = new Set<string>();
          const uniqueSongs: QueueSong[] = [];
          
          state.songs.forEach((song) => {
            if (!seen.has(song.id)) {
              seen.add(song.id);
              uniqueSongs.push(song);
            }
          });

          return { songs: uniqueSongs };
        });
      },
    }),
    {
      name: 'queue-storage',
    }
  )
);

