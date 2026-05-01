import { Home, Flame, Bookmark, Compass, Settings } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'My Feed', icon: Home },
    { id: 'popular', label: 'Popular', icon: Flame },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  ];

  return (
    <aside className="w-64 fixed left-0 top-0 h-screen bg-background border-r border-border hidden lg:flex flex-col p-4 z-40">
      <div className="flex items-center gap-2 mb-8 px-2 mt-2">
        <div className="bg-primary p-1.5 rounded-lg">
          <Flame className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-textMain">
          Crypto.dev
        </h1>
      </div>

      <nav className="flex flex-col gap-1 flex-grow">
        <div className="text-xs font-bold text-textMuted uppercase tracking-wider mb-2 px-2">Menu</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
              activeTab === item.id 
                ? 'bg-card text-textMain border border-border/50 shadow-sm' 
                : 'text-textMuted hover:bg-card/50 hover:text-textMain'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-primary' : ''} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto border-t border-border pt-4">
        <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl font-medium text-textMuted hover:bg-card/50 hover:text-textMain transition-colors">
          <Settings size={20} />
          Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
