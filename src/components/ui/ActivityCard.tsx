'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ActivityCardProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  duration?: string;
  color: 'blue' | 'red' | 'yellow' | 'green' | 'purple';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  className?: string;
}

const colorVariants = {
  blue: {
    bg: 'bg-blue-500',
    border: 'border-blue-500',
    text: 'text-blue-600',
    iconBg: 'bg-blue-100',
    cardBg: 'bg-blue-50'
  },
  red: {
    bg: 'bg-red-500',
    border: 'border-red-500', 
    text: 'text-red-600',
    iconBg: 'bg-red-100',
    cardBg: 'bg-red-50'
  },
  yellow: {
    bg: 'bg-yellow-500',
    border: 'border-yellow-500',
    text: 'text-yellow-600', 
    iconBg: 'bg-yellow-100',
    cardBg: 'bg-yellow-50'
  },
  green: {
    bg: 'bg-green-500',
    border: 'border-green-500',
    text: 'text-green-600',
    iconBg: 'bg-green-100', 
    cardBg: 'bg-green-50'
  },
  purple: {
    bg: 'bg-purple-500',
    border: 'border-purple-500',
    text: 'text-purple-600',
    iconBg: 'bg-purple-100',
    cardBg: 'bg-purple-50'
  }
};

export default function ActivityCard({ 
  icon, 
  title, 
  subtitle, 
  duration,
  color, 
  size = 'medium',
  onClick,
  className 
}: ActivityCardProps) {
  const colors = colorVariants[color];
  
  const sizeClasses = {
    small: 'p-4 min-h-[120px]',
    medium: 'p-6 min-h-[160px]',
    large: 'p-8 min-h-[200px]'
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-2xl border-2 transition-all duration-200 cursor-pointer hover:scale-105 hover:shadow-lg',
        colors.border,
        colors.cardBg,
        sizeClasses[size],
        onClick && 'hover:shadow-xl',
        className
      )}
    >
      {/* Background decoration */}
      <div className={cn(
        'absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-20',
        colors.bg
      )} />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Icon */}
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
          colors.iconBg
        )}>
          <div className={cn('text-xl', colors.text)}>
            {icon}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className={cn('font-bold text-lg mb-1', colors.text)}>
              {title}
            </h3>
            {subtitle && (
              <p className="text-gray-600 text-sm">
                {subtitle}
              </p>
            )}
          </div>

          {duration && (
            <div className="mt-4">
              <p className={cn('font-semibold text-sm', colors.text)}>
                {duration}
              </p>
            </div>
          )}
        </div>

        {/* Corner accent */}
        <div className={cn(
          'absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px]',
          colors.bg.replace('bg-', 'border-t-')
        )} />
      </div>
    </div>
  );
}

// Recent Activity Card Component
interface RecentActivityCardProps {
  title: string;
  time: string;
  duration: string;
  color: 'blue' | 'red' | 'yellow' | 'green' | 'purple';
  onClick?: () => void;
}

export function RecentActivityCard({ 
  title, 
  time, 
  duration, 
  color,
  onClick 
}: RecentActivityCardProps) {
  const colors = colorVariants[color];

  return (
    <div 
      onClick={onClick}
      className={cn(
        'p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:scale-102 hover:shadow-md bg-white',
        colors.border
      )}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className={cn('font-semibold text-sm uppercase tracking-wide mb-1', colors.text)}>
            {title}
          </p>
          <p className="text-gray-600 text-sm">
            {time}
          </p>
        </div>
        <div className="text-right">
          <p className={cn('font-bold text-sm', colors.text)}>
            {duration}
          </p>
        </div>
      </div>
    </div>
  );
}
