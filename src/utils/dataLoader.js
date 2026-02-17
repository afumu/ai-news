import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

// 加载最新新闻数据
export async function loadLatestNews() {
  try {
    // 默认加载今日数据
    const response = await fetch('/src/data/news-2026-02-17.json');
    if (!response.ok) {
      throw new Error('Failed to load news data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading news:', error);
    return null;
  }
}

// 加载指定日期的新闻数据
export async function loadNewsByDate(date) {
  try {
    const response = await fetch(`/src/data/news-${date}.json`);
    if (!response.ok) {
      throw new Error(`Failed to load news for date: ${date}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error loading news by date:', error);
    return null;
  }
}

// 格式化相对时间（例如：2小时前）
export function formatRelativeTime(dateString) {
  try {
    const date = new Date(dateString);
    return formatDistanceToNow(date, {
      addSuffix: true,
      locale: zhCN
    });
  } catch (error) {
    console.error('Error formatting time:', error);
    return dateString;
  }
}

// 获取各层级统计信息
export function getLayerStats(data) {
  if (!data || !data.layers) {
    return {};
  }

  const stats = {};
  Object.keys(data.layers).forEach(layerKey => {
    const layer = data.layers[layerKey];
    stats[layerKey] = {
      title: layer.title,
      count: layer.news?.length || 0,
      color: layer.color
    };
  });

  return stats;
}

// 获取所有新闻的标签统计
export function getTagStats(data) {
  if (!data || !data.layers) {
    return {};
  }

  const tagCounts = {};
  Object.values(data.layers).forEach(layer => {
    layer.news?.forEach(newsItem => {
      newsItem.tags?.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
  });

  return Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20); // 返回前20个热门标签
}
