import React from 'react';
import { FiTrash2, FiShuffle } from 'react-icons/fi';
import { useQueueStore } from '@/store/queueStore';

export const QueueControls: React.FC = () => {
  const { clearQueue, removeDuplicates, songs } = useQueueStore();

  if (songs.length === 0) return null;

  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex flex-col gap-2">
      <button
        onClick={removeDuplicates}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
      >
        <FiShuffle className="w-4 h-4" />
        Remove Duplicates
      </button>
      <button
        onClick={clearQueue}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-200"
      >
        <FiTrash2 className="w-4 h-4" />
        Clear Queue
      </button>
    </div>
  );
};

