import React from 'react';
import { FiMusic, FiX } from 'react-icons/fi';
import { useQueueStore } from '@/store/queueStore';
import { cn } from '@/utils/helper';
import { Button } from 'react-aria-components';

interface QueueToggleProps {
  className?: string;
  isNotFoundPage?: boolean;
  showBg?: boolean;
}

export const QueueToggle: React.FC<QueueToggleProps> = ({
  className,
  isNotFoundPage = false,
  showBg = false,
}) => {
  const { isSidebarOpen, toggleSidebar, songs } = useQueueStore();
  const queueCount = songs.length;

  return (
    <Button
      onPress={toggleSidebar}
      className={cn(
        'flex items-center justify-center px-3 py-1.5 rounded-full transition-all duration-200 hover:scale-105 border border-gray-300 dark:border-gray-600',
        isNotFoundPage || showBg
          ? 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800'
          : 'bg-white/10 backdrop-blur-sm text-gray-300 hover:bg-white/20',
        'relative',
        className
      )}
    >
      {isSidebarOpen ? (
        <>
          <FiX className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Close Queue</span>
        </>
      ) : (
        <>
          <FiMusic className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">Queue</span>
        </>
      )}
      
      {/* Queue Count Badge */}
      {queueCount > 0 && (
        <span
          className={cn(
            'absolute -top-1 -right-1 rounded-full px-1.5 py-0.5 text-xs font-bold text-white',
            isSidebarOpen ? 'bg-white/20' : 'bg-plum'
          )}
        >
          {queueCount}
        </span>
      )}
    </Button>
  );
};

