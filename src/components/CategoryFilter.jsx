import { motion } from 'framer-motion';

const categories = ['All', 'Bitcoin', 'Altcoins', 'NFT', 'Regulation'];

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex space-x-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
            activeCategory === category 
              ? 'text-white' 
              : 'text-textMuted hover:text-white bg-card hover:bg-cardHover border border-border/50'
          }`}
        >
          {activeCategory === category && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/30"
              initial={false}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
