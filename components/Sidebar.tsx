import React from 'react';
import { Compass, LayoutDashboard, BotMessageSquare, Link } from 'lucide-react';

interface SidebarProps {
  onNavigate: (view: string) => void;
  onNavigateToDashboard: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, onNavigateToDashboard }) => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', view: 'dashboard' },
    { icon: <Link size={20} />, label: 'Sources', view: 'sources' },
  ];

  const handleNavigation = (view: string) => {
    if (view === 'dashboard') {
      onNavigateToDashboard();
    } else {
      onNavigate(view);
    }
  };

  return (
    <aside className="w-64 bg-[#161B22] border-r border-gray-700 p-6 flex-shrink-0 hidden md:flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <Compass className="text-cyan-400" size={32} />
        <h1 className="text-2xl font-bold text-white">GeoScout AI</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavigation(item.view)}
            className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors duration-200"
          >
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto p-4 bg-gray-800/50 rounded-lg">
         <div className="flex items-center gap-2">
           <BotMessageSquare size={20} className="text-cyan-400"/>
           <h3 className="font-semibold text-white">AI Tutor</h3>
         </div>
         <p className="text-xs text-gray-400 mt-2">
           Have questions about GEO? Ask our AI tutor for help anytime. It's available on the bottom right of your screen.
         </p>
      </div>
    </aside>
  );
};

export default Sidebar;
