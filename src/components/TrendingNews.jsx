import { Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const TrendingNews = ({ news }) => {
  if (!news || news.length === 0) return null;
  
  // Pick top 3 "trending" items. In this API, we can just use the first 3
  const trendingItems = news.slice(0, 3);

  return (
    <div className="glass-panel rounded-2xl p-6 mb-8 border border-accent/20 bg-gradient-to-br from-card/80 to-accent/5">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="text-accent w-5 h-5 animate-pulse" />
        <h2 className="text-xl font-bold">Trending Now</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {trendingItems.map((item, index) => (
          <motion.a
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <div className="flex gap-4 items-center bg-cardHover/50 p-3 rounded-xl hover:bg-cardHover transition-colors border border-border/50 hover:border-accent/30 h-full">
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={item.imageurl} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>
              <h3 className="text-sm font-semibold line-clamp-2 group-hover:text-accent transition-colors">
                {item.title}
              </h3>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default TrendingNews;
