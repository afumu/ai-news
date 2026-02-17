import { motion } from 'framer-motion';
import { formatRelativeTime } from '../utils/dataLoader';

export default function FeaturedNews({ featured }) {
  if (!featured || featured.length === 0) return null;

  const mainNews = featured[0];
  const sideNews = featured.slice(1, 3);

  return (
    <motion.section
      className="mb-16"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* 标题 */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-1 w-24 bg-gradient-to-r from-featured to-transparent rounded-full" />
          <h2 className="text-3xl font-display font-bold text-white glow-text" style={{ color: '#FF0080' }}>
            重点关注
          </h2>
        </div>
        <p className="text-gray-400">今日最值得关注的AI新闻动态</p>
      </div>

      {/* 新闻布局 */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* 主要新闻 - 占2列 */}
        <motion.a
          href={mainNews.url}
          target="_blank"
          rel="noopener noreferrer"
          className="lg:col-span-2 group relative overflow-hidden rounded-xl border border-featured/30 bg-gradient-to-br from-cyber-dark to-cyber-darker hover:border-featured transition-all duration-300"
          whileHover={{ scale: 1.02 }}
        >
          {/* 背景光效 */}
          <div className="absolute inset-0 bg-gradient-to-br from-featured/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* 扫描线效果 */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-featured/5 to-transparent animate-scan" />
          </div>

          {mainNews.imageUrl && (
            <div className="relative h-64 overflow-hidden">
              <img
                src={mainNews.imageUrl}
                alt={mainNews.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-cyber-darker/50 to-transparent" />

              {/* 层级标签 */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 text-xs font-mono font-semibold bg-featured/20 backdrop-blur-sm border border-featured/50 rounded text-featured uppercase">
                  {mainNews.layer === 'evolution' && 'Evolution'}
                  {mainNews.layer === 'startup' && 'Startup'}
                  {mainNews.layer === 'usage' && 'Usage'}
                  {mainNews.layer === 'miracle' && 'Miracle'}
                </span>
              </div>
            </div>
          )}

          <div className="relative p-6">
            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-featured transition-colors">
              {mainNews.title}
            </h3>

            <p className="text-gray-300 leading-relaxed mb-4">
              {mainNews.summary}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {mainNews.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-xs font-mono bg-cyber-blue/20 text-evolution border border-evolution/30 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-300">{mainNews.source}</span>
                <span>•</span>
                <time>{formatRelativeTime(mainNews.publishDate)}</time>
              </div>

              <svg
                className="w-5 h-5 text-featured group-hover:translate-x-2 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </div>
          </div>
        </motion.a>

        {/* 侧边新闻 */}
        <div className="flex flex-col gap-6">
          {sideNews.map((news, index) => (
            <motion.a
              key={news.id}
              href={news.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-xl border border-gray-700 bg-gradient-to-br from-cyber-dark to-cyber-darker hover:border-featured/50 transition-all duration-300 flex-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              {/* 背景光效 */}
              <div className="absolute inset-0 bg-gradient-to-br from-featured/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative p-5">
                {/* 层级标签 */}
                <div className="mb-3">
                  <span className="px-2 py-0.5 text-xs font-mono font-semibold bg-gray-800 border border-gray-700 rounded text-gray-400 uppercase">
                    {news.layer === 'evolution' && 'Evolution'}
                    {news.layer === 'startup' && 'Startup'}
                    {news.layer === 'usage' && 'Usage'}
                    {news.layer === 'miracle' && 'Miracle'}
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-2 line-clamp-2 group-hover:text-featured transition-colors">
                  {news.title}
                </h4>

                <p className="text-sm text-gray-400 leading-relaxed mb-3 line-clamp-2">
                  {news.summary}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-medium text-gray-400">{news.source}</span>
                  <time>{formatRelativeTime(news.publishDate)}</time>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
