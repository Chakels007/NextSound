import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMusic } from 'react-icons/fi';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useQueueStore } from '@/store/queueStore';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { NowPlaying } from './NowPlaying';
import { QueueItem } from './QueueItem';
import { QueueControls } from './QueueControls';
import { cn } from '@/utils/helper';

const QueueSidebar: React.FC = () => {
  const {
    isSidebarOpen,
    setSidebarOpen,
    songs,
    currentIndex,
    isPlaying,
    setPlaying,
    setCurrentIndex,
    reorderQueue,
  } = useQueueStore();

  const { currentTrack, playTrack, togglePlay } = useAudioPlayer();
  const sidebarRef = useRef<HTMLDivElement>(null);
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [items, setItems] = useState(() => songs.map((s) => s.queueId));

  useEffect(() => {
    setItems(songs.map((s) => s.queueId));
  }, [songs]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = items.indexOf(active.id as string);
      const newIndex = items.indexOf(over.id as string);

      const newItems = arrayMove(items, oldIndex, newIndex);
      setItems(newItems);
      reorderQueue(oldIndex, newIndex);
    }
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setSidebarOpen(false);
      }
    };

    if (isSidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSidebarOpen, setSidebarOpen]);

  // Keyboard shortcuts (Cmd+Q or Ctrl+Q)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'q') {
        event.preventDefault();
        setSidebarOpen(!isSidebarOpen);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarOpen, setSidebarOpen]);

  const handlePlay = (song: any) => {
    const index = songs.findIndex((s) => s.queueId === song.queueId);
    setCurrentIndex(index);
    playTrack(song);
    setPlaying(true);
  };

  const handleTogglePlay = () => {
    if (currentTrack) {
      togglePlay();
      setPlaying(!isPlaying);
    }
  };

  const getCurrentSong = () => {
    if (currentIndex >= 0 && currentIndex < songs.length) {
      return songs[currentIndex];
    }
    return null;
  };

  const currentSong = getCurrentSong();

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />

          {/* Sidebar */}
          <motion.div
            ref={sidebarRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              'fixed top-0 right-0 h-full w-80 z-50',
              'bg-white dark:bg-nextwork-leather',
              'border-l border-gray-200 dark:border-gray-700',
              'shadow-2xl',
              'flex flex-col'
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-text-primary">
                Queue ({songs.length})
              </h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {songs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-8">
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-4 mb-4">
                    <FiMusic className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-text-primary mb-2">
                    Your queue is empty
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-text-secondary text-center">
                    Add songs to your queue to see them here
                  </p>
                </div>
              ) : (
                <>
                  {/* Now Playing */}
                  {currentSong && (
                    <NowPlaying
                      song={currentSong}
                      isPlaying={isPlaying}
                      onPlay={handleTogglePlay}
                      onPause={handleTogglePlay}
                    />
                  )}

                  {/* Queue Items */}
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext items={items} strategy={verticalListSortingStrategy}>
                      <div className="p-4 space-y-2">
                        {songs.map((song, index) => (
                          <QueueItem
                            key={song.queueId}
                            song={song}
                            index={index}
                            isCurrentSong={index === currentIndex}
                            onPlay={handlePlay}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                </>
              )}
            </div>

            {/* Controls */}
            <QueueControls />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QueueSidebar;

