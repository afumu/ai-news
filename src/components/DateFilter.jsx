import { motion } from 'framer-motion';
import { useState } from 'react';

export default function DateFilter({ onFilterChange, currentDate }) {
  const [activeFilter, setActiveFilter] = useState('today');

  const filters = [
    { id: 'today', label: '今日', icon: '📅' },
    { id: 'week', label: '本周', icon: '📊' },
    { id: 'month', label: '本月', icon: '📈' },
  ];

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    onFilterChange(filterId);
  };

  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-wrap items-center gap-4">
        {/* 时间范围选择 */}
        <div className="flex items-center gap-2 bg-cyber-dark border border-gray-700 rounded-lg p-1">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              className={`
                relative px-4 py-2 rounded-md font-mono text-sm font-semibold transition-all duration-300
                ${activeFilter === filter.id
                  ? 'bg-evolution text-cyber-darker'
                  : 'text-gray-400 hover:text-white hover:bg-cyber-blue/20'
                }
              `}
            >
              {activeFilter === filter.id && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-evolution rounded-md"
                  style={{ zIndex: -1 }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{filter.icon}</span>
                {filter.label}
              </span>
            </button>
          ))}
        </div>

        {/* 日期显示 */}
        <div className="flex items-center gap-2 px-4 py-2 bg-cyber-dark border border-gray-700 rounded-lg">
          <svg className="w-5 h-5 text-evolution" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="font-mono text-sm text-gray-300">
            {new Date(currentDate).toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </span>
        </div>

        {/* 统计信息 */}
        <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-evolution/10 to-transparent border border-evolution/30 rounded-lg">
          <div className="w-2 h-2 bg-evolution rounded-full animate-pulse" />
          <span className="font-mono text-sm text-evolution">实时更新</span>
        </div>
      </div>
    </motion.div>
  );
}
