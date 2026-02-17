import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import DateFilter from './components/DateFilter';
import FeaturedNews from './components/FeaturedNews';
import LayerSection from './components/LayerSection';
import Footer from './components/Footer';
import { loadLatestNews } from './utils/dataLoader';
import './styles/index.css';

function App() {
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState('today');

  useEffect(() => {
    async function fetchNews() {
      try {
        const data = await loadLatestNews();
        if (data) {
          setNewsData(data);
        } else {
          setError('无法加载新闻数据');
        }
      } catch (err) {
        setError('加载新闻时出错');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    // TODO: 实现周/月筛选逻辑
    console.log('Filter changed to:', filterId);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cyber-darker">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="relative w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-evolution/30 rounded-full" />
            <div className="absolute inset-0 border-4 border-evolution border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-gray-400 font-mono text-sm">
            <span className="text-evolution">&gt;</span> 加载中...
          </p>
        </motion.div>
      </div>
    );
  }

  if (error || !newsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cyber-darker">
        <div className="text-center">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-400 font-mono text-lg">{error}</p>
        </div>
      </div>
    );
  }

  const layerOrder = ['evolution', 'startup', 'usage', 'miracle'];

  return (
    <div className="min-h-screen bg-cyber-darker">
      <Header
        updateTime={newsData.updateTime}
        totalCount={newsData.totalCount}
      />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* 日期筛选器 */}
        <DateFilter
          onFilterChange={handleFilterChange}
          currentDate={newsData.date}
        />

        {/* 重点新闻 */}
        {newsData.featured && (
          <FeaturedNews featured={newsData.featured} />
        )}

        {/* 分隔线 */}
        <div className="my-16 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

        {/* 各层级新闻 */}
        {layerOrder.map((layerKey, index) => {
          const layer = newsData.layers[layerKey];
          return layer ? (
            <LayerSection
              key={layerKey}
              layer={layer}
              index={index}
            />
          ) : null;
        })}
      </main>

      <Footer sources={newsData.sources} />
    </div>
  );
}

export default App;
