import React from 'react';
import { FaPlay, FaPause } from 'react-icons/fa';
import { QueueSong } from '@/store/queueStore';
import { getImageUrl } from '@/utils';
import { cn } from '@/utils/helper';

interface NowPlayingProps {
  song: QueueSong;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

export const NowPlaying: React.FC<NowPlayingProps> = ({
  song,
  isPlaying,
  onPlay,
  onPause,
}) => {
  const displayTitle = song.original_title || song.name || 'Unknown Track';
  const artist = song.artist || song.overview || 'Unknown Artist';

  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
      <div className="mb-2">
        <span className="text-sm font-medium text-gray-500 dark:text-text-secondary">
          Now Playing
        </span>
      </div>
      <div
        className={cn(
          'bg-gradient-to-r from-plum/10 to-cornflower/5',
          'border border-plum/20',
          'rounded-lg p-4',
          'shadow-lg shadow-plum/10'
        )}
      >
        <div className="flex items-center gap-3">
          {/* Album Art */}
          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
            <img
              src={getImageUrl(song.poster_path)}
              alt={displayTitle}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Song Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-text-primary truncate">
              {displayTitle}
            </h3>
            <p className="text-sm text-gray-500 dark:text-text-secondary truncate">
              {artist}
            </p>
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={() => (isPlaying ? onPause() : onPlay())}
            className={cn(
              'w-10 h-10 rounded-full bg-plum',
              'flex items-center justify-center',
              'hover:bg-plum/90 transition-colors duration-200',
              'hover:scale-105 transition-transform'
            )}
          >
            {isPlaying ? (
              <FaPause className="w-4 h-4 text-white" />
            ) : (
              <FaPlay className="w-4 h-4 text-white ml-0.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

