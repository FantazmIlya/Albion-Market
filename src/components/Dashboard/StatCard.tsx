import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  gradient?: string;
  delay?: number;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  gradient = 'from-amber-400 to-orange-500',
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative overflow-hidden rounded-2xl p-5
        bg-white dark:bg-gray-800/80
        border border-gray-200/60 dark:border-gray-700/50
        shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      {/* Background gradient accent */}
      <div className={cn(
        'absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 blur-2xl',
        `bg-gradient-to-br ${gradient}`
      )} />

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{subtitle}</p>
          )}
          {trend && trendValue && (
            <div className="flex items-center gap-1 mt-2">
              <span className={cn(
                'text-xs font-medium px-1.5 py-0.5 rounded-md',
                trend === 'up' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' :
                trend === 'down' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
              )}>
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
              </span>
            </div>
          )}
        </div>
        
        <div className={cn(
          'w-11 h-11 rounded-2xl flex items-center justify-center text-xl',
          `bg-gradient-to-br ${gradient}`,
          'shadow-lg'
        )}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
