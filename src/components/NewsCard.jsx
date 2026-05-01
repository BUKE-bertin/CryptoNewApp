import { formatDistanceToNow } from 'date-fns';
import { ExternalLink, BookmarkPlus, BookmarkCheck, ArrowUpCircle, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const NewsCard = ({ article, isBookmarked, onBookmarkToggle }) => {
  // Use formatDistanceToNow for a "12h ago" style like daily.dev
  const date = new Date(article.published_on * 1000);
  const timeAgo = formatDistanceToNow(date, { addSuffix: true });

  // Mock some upvotes based on article id to make it look active
  const upvotes = parseInt(article.id.slice(-3), 16) % 300 || 42;
  const comments = parseInt(article.id.slice(-2), 16) % 50 || 7;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-card hover:bg-cardHover border border-border rounded-2xl overflow-hidden flex flex-col h-full group transition-colors shadow-sm break-inside-avoid mb-6"
    >
      <a href={article.url} target="_blank" rel="noopener noreferrer" className="flex flex-col flex-grow p-4 pb-0">
        {/* Header: Source and Date */}
        <div className="flex items-center gap-2 mb-3">
          <img 
            src={article.source_info?.img || 'https://via.placeholder.com/20'} 
            alt={article.source_info?.name} 
            className="w-5 h-5 rounded-md object-cover bg-white"
          />
          <span className="text-xs font-semibold text-textMain hover:underline">{article.source_info?.name || 'Crypto News'}</span>
          <span className="text-textMuted text-xs px-1">•</span>
          <span className="text-textMuted text-xs">{timeAgo.replace('about ', '')}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold mb-3 leading-snug group-hover:text-primary transition-colors line-clamp-3">
          {article.title}
        </h3>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap mb-4">
          {article.categories.split('|').slice(0, 3).map((cat, idx) => (
            <span key={idx} className="bg-background text-textMuted text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md">
              #{cat}
            </span>
          ))}
        </div>

        {/* Image (if exists) */}
        {article.imageurl && (
          <div className="relative w-full rounded-xl overflow-hidden mb-4">
            <img 
              src={article.imageurl} 
              alt={article.title}
              className="w-full h-auto object-cover max-h-60"
              loading="lazy"
            />
          </div>
        )}
      </a>
      
      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 mt-auto border-t border-border/30">
        <div className="flex items-center gap-4 text-textMuted">
          <button className="flex items-center gap-1.5 hover:text-primary transition-colors group/btn">
            <ArrowUpCircle size={18} className="group-hover/btn:fill-primary/20" />
            <span className="text-xs font-medium">{upvotes}</span>
          </button>
          <button className="flex items-center gap-1.5 hover:text-textMain transition-colors group/btn">
            <MessageSquare size={16} />
            <span className="text-xs font-medium">{comments}</span>
          </button>
        </div>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            onBookmarkToggle(article);
          }}
          className={`p-2 rounded-lg hover:bg-border transition-colors ${isBookmarked ? 'text-primary' : 'text-textMuted hover:text-white'}`}
          aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
        >
          {isBookmarked ? <BookmarkCheck size={20} className="fill-primary/20" /> : <BookmarkPlus size={20} />}
        </button>
      </div>
    </motion.div>
  );
};

export default NewsCard;
