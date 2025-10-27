import React from 'react';
import { FaClock, FaPlay, FaGripVertical } from 'react-icons/fa';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { QueueSong } from '@/store/queueStore';
import { getImageUrl } from '@/utils';
import { cn } from '@/utils/helper';

interface QueueItemProps {
  song: QueueSong;
  index: number;
  isCurrentSong: boolean;
  onPlay: (song: QueueSong) => void;
}

export const QueueItem: React.FC<QueueItemProps> = ({
  song,
  index,
  isCurrentSong,
  onPlay,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: song.queueId,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const formatDuration = (ms?: number) => {
    if (!ms) return '';
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const displayTitle = song.original_title || song.name || 'Unknown Track';
  const artist = song.artist || song.overview || 'Unknown Artist';

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => onPlay(song)}
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg transition-all duration-300 cursor-pointer',
        'hover:bg-gradient-to-r hover:from-plum/10 hover:to-cornflower/5',
        'hover:border hover:border-plum/20',
        'hover:shadow-lg hover:shadow-plum/10',
        'group',
        isDragging && 'opacity-50 z-50'
      )}
    >
      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing"
        onClick={(e) => e.stopPropagation()}
      >
        <FaGripVertical className="w-4 h-4" />
      </button>
      {/* Album Art */}
      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
        <img
          src={getImageUrl(song.poster_path)}
          alt={displayTitle}
          className="w-full h-full object-cover"
        />
        {/* Play button on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="bg-plum rounded-full p-1.5">
            <FaPlay className="w-2.5 h-2.5 text-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Song Info */}
      <div className="flex-1 min-w-0">
        <h4 className={cn(
          'font-medium text-gray-900 dark:text-text-primary truncate',
          isCurrentSong && 'text-plum'
        )}>
          {displayTitle}
        </h4>
        <p className="text-sm text-gray-500 dark:text-text-secondary truncate">
          {artist}
        </p>
      </div>

      {/* Duration */}
      {song.duration && (
        <div className="flex items-center text-xs text-gray-400 dark:text-gray-500 shrink-0">
          <FaClock className="w-3 h-3 mr-1" />
          {formatDuration(song.duration)}
        </div>
      )}
    </div>
  );
};

