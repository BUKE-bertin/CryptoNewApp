import { useState, useEffect, useCallback } from 'react';
import { fetchCryptoNews } from '../services/api';

export const useCryptoNews = (category) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const getNews = useCallback(async (isBackground = false) => {
    if (!isBackground) setLoading(true);
    setError(null);
    try {
      const data = await fetchCryptoNews(category);
      setNews(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || 'Failed to fetch news. Please try again later.');
    } finally {
      if (!isBackground) setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    getNews();

    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      getNews(true); // pass true for background refresh (no loading skeleton)
    }, 60000);

    return () => clearInterval(interval);
  }, [getNews]);

  return { news, loading, error, lastUpdated, refetch: getNews };
};

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('crypto_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleBookmark = (article) => {
    setBookmarks(prev => {
      const isBookmarked = prev.some(item => item.id === article.id);
      let newBookmarks;
      if (isBookmarked) {
        newBookmarks = prev.filter(item => item.id !== article.id);
      } else {
        newBookmarks = [...prev, article];
      }
      localStorage.setItem('crypto_bookmarks', JSON.stringify(newBookmarks));
      return newBookmarks;
    });
  };

  const isBookmarked = (id) => bookmarks.some(item => item.id === id);

  return { bookmarks, toggleBookmark, isBookmarked };
};
