import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  trendText: string;
  isAlertTrend?: boolean;
  icon: LucideIcon;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  trendText,
  isAlertTrend = false,
  icon: Icon,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-[#221A1A] p-4 sm:p-5 rounded-3xl border border-[#F4DDDB] dark:border-[#4D3F3E] flex flex-col justify-between h-32 sm:h-36 transition-all shadow-sm ${
        onClick ? 'cursor-pointer hover:border-[#B71C1C] hover:shadow-md active:scale-[0.99]' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 rounded-xl bg-[#FFF8F7] dark:bg-[#2E2424] flex items-center justify-center text-[#B71C1C] dark:text-[#FFDAD6]">
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isAlertTrend
              ? 'bg-[#FFDAD6] text-[#B71C1C] dark:bg-[#410002] dark:text-[#FFDAD6]'
              : 'text-green-700 bg-green-50 dark:bg-green-950/50 dark:text-green-300'
          }`}
        >
          {trendText}
        </span>
      </div>

      <div>
        <p className="text-xl sm:text-2xl font-bold leading-tight text-[#201A1A] dark:text-[#F0E5E4] tracking-tight">
          {value}
        </p>
        <p className="text-[11px] sm:text-xs text-[#7D7575] dark:text-[#A09392] font-semibold mt-0.5">
          {title}
        </p>
      </div>
    </div>
  );
};
