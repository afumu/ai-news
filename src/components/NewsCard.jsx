import { motion } from 'framer-motion';
import { formatRelativeTime } from '../utils/dataLoader';

export default function NewsCard({ news }) {
  return (
    <motion.a
      href={news.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <article className="h-full bg-gradient-to-br from-cyber-dark to-cyber-darker rounded-lg overflow-hidden border border-gray-700 hover:border-evolution/50 transition-all duration-300 relative">
        {/* 悬停光效 */}
        <div className="absolute inset-0 bg-gradient-to-br from-evolution/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* 扫描线效果 */}
        <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-evolution/10 to-transparent animate-scan" />
        </div>

        {news.imageUrl && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={news.imageUrl}
              alt={news.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-cyber-darker/50 to-transparent" />
          </div>
        )}

        <div className="relative p-5">
          <h3 className="text-lg font-display font-bold text-white mb-3 line-clamp-2 group-hover:text-evolution transition-colors">
            {news.title}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
            {news.summary}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {news.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 text-xs font-mono bg-cyber-blue/20 text-evolution border border-evolution/30 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-400">{news.source}</span>
              <span>•</span>
              <time>{formatRelativeTime(news.publishDate)}</time>
            </div>

            <svg
              className="w-4 h-4 text-evolution group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </article>
    </motion.a>
  );
}
