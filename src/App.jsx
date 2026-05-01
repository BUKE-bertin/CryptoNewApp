import { useState, useMemo } from 'react';
import { RefreshCw, AlertCircle, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CategoryFilter from './components/CategoryFilter';
import NewsCard from './components/NewsCard';
import SkeletonCard from './components/SkeletonCard';
import { useCryptoNews, useBookmarks } from './hooks/useCryptoNews';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('home'); // home, popular, discover, bookmarks
  
  const { news, loading, error, lastUpdated, refetch } = useCryptoNews(activeCategory);
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  const filteredNews = useMemo(() => {
    let source = activeTab === 'bookmarks' ? bookmarks : news;
    if (!searchTerm) return source;
    
    const lowercasedSearch = searchTerm.toLowerCase();
    return source.filter(article => 
      article.title.toLowerCase().includes(lowercasedSearch) ||
      article.body.toLowerCase().includes(lowercasedSearch) ||
      article.categories.toLowerCase().includes(lowercasedSearch)
    );
  }, [news, bookmarks, searchTerm, activeTab]);

  return (
    <div className="min-h-screen bg-background relative flex flex-col font-sans text-textMain">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="flex-1 lg:ml-64 p-6 w-full max-w-screen-2xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="flex-1">
            {activeTab === 'home' && (
              <CategoryFilter 
                activeCategory={activeCategory} 
                setActiveCategory={setActiveCategory} 
              />
            )}
            {activeTab === 'bookmarks' && (
              <h2 className="text-2xl font-bold mb-4">Your Bookmarks ({bookmarks.length})</h2>
            )}
            {activeTab === 'popular' && (
              <h2 className="text-2xl font-bold mb-4">Popular News</h2>
            )}
            {activeTab === 'discover' && (
              <h2 className="text-2xl font-bold mb-4">Discover Topics</h2>
            )}
          </div>
          
          <div className="flex items-center gap-4 self-end md:self-auto mb-4 md:mb-0">
            <div className="flex items-center gap-2 text-xs text-textMuted bg-card px-3 py-1.5 rounded-full border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <button 
              onClick={() => refetch()}
              className="p-2 rounded-lg bg-card border border-border hover:bg-cardHover hover:text-textMain transition-colors text-textMuted"
              title="Refresh News"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl flex items-center gap-3 mb-8"
          >
            <AlertCircle />
            <p>{error}</p>
            <button 
              onClick={() => refetch()}
              className="ml-auto bg-red-500/20 hover:bg-red-500/30 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {loading ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 pb-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="break-inside-avoid mb-6">
                <SkeletonCard />
              </div>
            ))}
          </div>
        ) : filteredNews.length > 0 ? (
          <motion.div 
            layout
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 pb-12"
          >
            <AnimatePresence>
              {filteredNews.map(article => (
                <NewsCard 
                  key={article.id} 
                  article={article} 
                  isBookmarked={isBookmarked(article.id)}
                  onBookmarkToggle={toggleBookmark}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="bg-card p-6 rounded-full border border-border mb-6">
              <Search className="w-10 h-10 text-textMuted" />
            </div>
            <h3 className="text-xl font-bold mb-2">No news found</h3>
            <p className="text-textMuted max-w-md">
              {activeTab === 'bookmarks' 
                ? "You haven't saved any articles yet. Bookmark articles to read them later."
                : "We couldn't find any news matching your criteria. Try adjusting your search or filters."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
