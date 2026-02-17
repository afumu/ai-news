# AI新闻日报 - ESUM框架

基于ESUM四层框架的人工智能新闻聚合展示平台。

## 项目介绍

本项目将AI领域的新闻按照ESUM框架分为四个层次进行展示：

- **E - 变革层 (Evolution)**: 底层技术研究和支撑基础的升级、变革
- **S - 创业层 (Startup)**: 使用AI核心技术创业，创造新的智能服务
- **U - 使用层 (Usage)**: 利用AI技术和工具，来降本增效
- **M - 奇迹层 (Miracle)**: 关于AI长期的未来思考，甚至科学幻想

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **样式方案**: Tailwind CSS
- **动画库**: Framer Motion
- **日期处理**: date-fns
- **部署平台**: Vercel

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
news/
├── src/
│   ├── components/          # React组件
│   │   ├── Header.jsx      # 页面头部
│   │   ├── LayerSection.jsx # 层级区块
│   │   ├── NewsCard.jsx    # 新闻卡片
│   │   └── Footer.jsx      # 页面底部
│   ├── data/               # 新闻数据
│   │   ├── news-2026-02-17.json
│   │   └── news-2026-02-16.json
│   ├── styles/             # 样式文件
│   │   └── index.css
│   ├── utils/              # 工具函数
│   │   └── dataLoader.js
│   ├── App.jsx             # 主应用
│   └── main.jsx            # 入口文件
├── public/                 # 静态资源
├── index.html              # HTML模板
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
├── tailwind.config.js      # Tailwind配置
└── vercel.json             # Vercel部署配置
```

## 数据格式

新闻数据存储在 `src/data/` 目录下，文件命名格式为 `news-YYYY-MM-DD.json`。

### 数据结构示例

```json
{
  "date": "2026-02-17",
  "updateTime": "2026-02-17T10:30:00+08:00",
  "totalCount": 24,
  "layers": {
    "evolution": {
      "title": "变革层 Evolution",
      "description": "底层技术研究和支撑基础的升级、变革",
      "color": "#3B82F6",
      "news": [
        {
          "id": "e001",
          "title": "新闻标题",
          "summary": "新闻摘要",
          "url": "https://example.com/news",
          "source": "来源网站",
          "sourceUrl": "https://example.com",
          "publishDate": "2026-02-17T09:00:00+08:00",
          "tags": ["标签1", "标签2"],
          "imageUrl": "https://example.com/image.jpg"
        }
      ]
    }
  },
  "sources": [
    {
      "name": "机器之心",
      "url": "https://jiqizhixin.com",
      "count": 8
    }
  ]
}
```

## 部署到Vercel

### 方法一：通过Vercel CLI

```bash
# 安装Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

### 方法二：通过GitHub集成

1. 将代码推送到GitHub仓库
2. 在Vercel控制台导入项目
3. Vercel会自动检测Vite配置并部署

## 设计特色

- **现代杂志风格**: 采用Playfair Display和Crimson Pro字体，营造优雅的阅读体验
- **渐变色彩**: 四个层级使用不同的主题色，视觉层次分明
- **流畅动画**: 使用Framer Motion实现入场动画和交互效果
- **响应式设计**: 完美适配桌面、平板和移动设备

## 开发计划

### 第一阶段 ✅ (已完成)
- [x] 初始化React项目
- [x] 配置Tailwind CSS
- [x] 创建测试数据
- [x] 实现核心组件
- [x] 本地开发测试

### 第二阶段 (计划中)
- [ ] 开发AI新闻聚合Skill
- [ ] 实现自动新闻抓取和分类
- [ ] 自动生成每日JSON数据

### 第三阶段 (计划中)
- [ ] 添加搜索和筛选功能
- [ ] 实现历史数据浏览
- [ ] 添加RSS订阅功能
- [ ] 实现数据可视化图表

### 第四阶段 (计划中)
- [ ] 实现虚拟滚动优化
- [ ] 添加图片懒加载
- [ ] 优化首屏加载速度
- [ ] 添加PWA支持

## 贡献指南

欢迎提交Issue和Pull Request来改进项目！

### 添加新功能

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过Issue联系。

---

**注**: 本项目为演示项目，新闻数据为测试数据。实际使用时需要接入真实的新闻数据源。
# ai-news
# ai-news
