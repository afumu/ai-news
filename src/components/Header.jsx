import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Header({ updateTime, totalCount }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <motion.header
      className="relative overflow-hidden bg-cyber-dark border-b border-gray-800"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* 网格背景 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgba(0, 217, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 217, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* 光效装饰 */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-evolution/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-miracle/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* 标题区域 */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-1 h-12 bg-gradient-to-b from-evolution via-startup to-miracle rounded-full" />
                <h1 className="text-5xl md:text-6xl font-display font-black text-white">
                  AI<span className="text-evolution glow-text">新闻</span>日报
                </h1>
              </div>
              <p className="text-lg md:text-xl text-gray-400 font-mono ml-4">
                // 基于ESUM框架的智能新闻聚合平台
              </p>
            </div>

            {/* 装饰性代码块 */}
            <div className="hidden lg:block">
              <div className="bg-cyber-darker/50 border border-gray-700 rounded-lg p-4 font-mono text-xs text-gray-500">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-gray-600">terminal</span>
                </div>
                <div className="space-y-1">
                  <div><span className="text-evolution">$</span> npm run aggregate</div>
                  <div><span className="text-startup">✓</span> 24 news collected</div>
                  <div><span className="text-usage">✓</span> ESUM classified</div>
                </div>
              </div>
            </div>
          </div>

          {/* 信息栏 */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {/* 更新时间 */}
            <div className="flex items-center gap-2 bg-cyber-darker/50 backdrop-blur-sm border border-gray-700 px-4 py-2 rounded-lg">
              <svg className="w-5 h-5 text-evolution" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-mono text-gray-300">
                {new Date(updateTime).toLocaleString('zh-CN', {
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>

            {/* 新闻数量 */}
            <div className="flex items-center gap-2 bg-cyber-darker/50 backdrop-blur-sm border border-gray-700 px-4 py-2 rounded-lg">
              <svg className="w-5 h-5 text-startup" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <span className="text-sm font-mono text-gray-300">
                <span className="text-startup font-bold">{totalCount}</span> 条新闻
              </span>
            </div>

            {/* ESUM说明按钮 */}
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="flex items-center gap-2 bg-cyber-darker/50 backdrop-blur-sm border border-gray-700 px-4 py-2 rounded-lg hover:border-evolution transition-colors group"
            >
              <svg className="w-5 h-5 text-gray-400 group-hover:text-evolution transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-mono text-gray-300 group-hover:text-evolution transition-colors">
                ESUM框架
              </span>
            </button>

            {/* 在线状态 */}
            <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-evolution/10 to-transparent border border-evolution/30 rounded-lg">
              <div className="relative">
                <div className="w-2 h-2 bg-evolution rounded-full" />
                <div className="absolute inset-0 w-2 h-2 bg-evolution rounded-full animate-ping" />
              </div>
              <span className="text-sm font-mono text-evolution">ONLINE</span>
            </div>
          </div>

          {/* ESUM框架说明 */}
          <motion.div
            initial={false}
            animate={{
              height: showInfo ? 'auto' : 0,
              opacity: showInfo ? 1 : 0,
              marginTop: showInfo ? 16 : 0
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-cyber-darker/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-evolution">&gt;</span>
                ESUM四层框架
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm font-mono">
                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-evolution/20 border border-evolution/50 flex items-center justify-center text-evolution font-bold">
                      E
                    </div>
                    <strong className="text-white">变革层 Evolution</strong>
                  </div>
                  <p className="text-gray-400 ml-11">底层技术研究和支撑基础的升级、变革</p>
                </div>
                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-startup/20 border border-startup/50 flex items-center justify-center text-startup font-bold">
                      S
                    </div>
                    <strong className="text-white">创业层 Startup</strong>
                  </div>
                  <p className="text-gray-400 ml-11">使用AI核心技术创业，创造新的智能服务</p>
                </div>
                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-usage/20 border border-usage/50 flex items-center justify-center text-usage font-bold">
                      U
                    </div>
                    <strong className="text-white">使用层 Usage</strong>
                  </div>
                  <p className="text-gray-400 ml-11">利用AI技术和工具，来降本增效</p>
                </div>
                <div className="group">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-miracle/20 border border-miracle/50 flex items-center justify-center text-miracle font-bold">
                      M
                    </div>
                    <strong className="text-white">奇迹层 Miracle</strong>
                  </div>
                  <p className="text-gray-400 ml-11">关于AI长期的未来思考，甚至科学幻想</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* 底部扫描线 */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-evolution to-transparent" />
    </motion.header>
  );
}

