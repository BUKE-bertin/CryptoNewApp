import { Search, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = ({ searchTerm, setSearchTerm }) => {
  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border py-3 px-6 lg:ml-64">
      <div className="flex justify-between items-center gap-4">
        {/* Mobile Logo */}
        <div className="lg:hidden font-bold text-xl tracking-tight flex items-center">
          <span className="text-primary mr-1">C.</span>dev
        </div>

        {/* Search */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-xl mx-auto lg:mx-0 lg:flex-1"
        >
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-textMuted" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-border rounded-xl leading-5 bg-card text-textMain placeholder-textMuted focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all sm:text-sm hover:bg-cardHover"
            placeholder="Search news, topics, or coins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl text-textMuted hover:bg-card hover:text-textMain transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border border-background"></span>
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent border-2 border-border cursor-pointer"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
