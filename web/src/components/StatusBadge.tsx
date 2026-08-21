import React from 'react';

interface StatusBadgeProps {
  statusText: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  statusText,
  variant = 'neutral',
  className = '',
}) => {
  const getColors = () => {
    switch (variant) {
      case 'success':
        return 'bg-[#DCFCE7] text-[#15803D] dark:bg-green-950/60 dark:text-green-300';
      case 'warning':
        return 'bg-[#FEF3C7] text-[#B45309] dark:bg-amber-950/60 dark:text-amber-300';
      case 'danger':
        return 'bg-[#FFDAD6] text-[#B71C1C] dark:bg-[#410002] dark:text-[#FFDAD6]';
      case 'info':
        return 'bg-[#E0F2FE] text-[#0369A1] dark:bg-sky-950/60 dark:text-sky-300';
      case 'neutral':
      default:
        return 'bg-[#FFF8F7] text-[#7D7575] dark:bg-[#2E2424] dark:text-[#A09392]';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-tight uppercase ${getColors()} ${className}`}
    >
      {statusText}
    </span>
  );
};
