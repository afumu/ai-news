import { motion } from 'framer-motion';
import NewsCard from './NewsCard';

export default function LayerSection({ layer, index }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: index * 0.2
      }
    }
  };

  // 根据层级获取对应的霓虹色
  const getLayerColor = () => {
    const colorMap = {
      '变革层 Evolution': '#00D9FF',
      '创业层 Startup': '#00FF88',
      '使用层 Usage': '#FFB800',
      '奇迹层 Miracle': '#B026FF',
    };
    return colorMap[layer.title] || '#00D9FF';
  };

  const layerColor = getLayerColor();

  return (
    <motion.section
      className="mb-16"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* 层级标题区域 */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="h-1 w-24 rounded-full"
            style={{
              background: `linear-gradient(to right, ${layerColor}, transparent)`,
              boxShadow: `0 0 10px ${layerColor}40`
            }}
          />
          <h2
            className="text-3xl font-display font-bold text-white"
            style={{
              textShadow: `0 0 20px ${layerColor}60`
            }}
          >
            {layer.title}
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-gray-700 to-transparent" />
        </div>
        <p className="text-gray-400 font-mono text-sm ml-28">
          // {layer.description}
        </p>
      </div>

      {/* 新闻卡片网格 */}
      {layer.news && layer.news.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layer.news.map((newsItem) => (
            <NewsCard key={newsItem.id} news={newsItem} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-gray-800 rounded-lg bg-cyber-dark/50">
          <div className="text-gray-600 font-mono text-sm">
            <span className="text-gray-500">&gt;</span> 暂无新闻数据
          </div>
        </div>
      )}
    </motion.section>
  );
}
