import React from 'react';
import { Bell, BarChart3, MessageCircle, User } from 'lucide-react';

function Header({ user, activeView, setActiveView, alertCount }) {
  const navItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'alerts', icon: Bell, label: 'Alerts', badge: alertCount },
    { id: 'chat', icon: MessageCircle, label: 'AI Coach' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-gray-700">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-text-primary">AlphaFlow AI</h1>
            <p className="text-sm text-text-secondary">Your AI Trading Coach</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="text-right">
              <div className="text-xs text-text-secondary">
                {user.subscriptionTier === 'free' ? 'Free' : user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex space-x-1">
          {navItems.map(({ id, icon: Icon, label, badge }) => (
            <button
              key={id}
              onClick={() => setActiveView(id)}
              className={`flex-1 relative flex flex-col items-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                activeView === id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
              }`}
            >
              <Icon size={18} />
              <span className="text-xs mt-1">{label}</span>
              {badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {badge > 9 ? '9+' : badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;