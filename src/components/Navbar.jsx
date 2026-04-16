import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="relative w-96">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <Search size={18} />
        </span>
        <input
          type="text"
          placeholder="Search for transactions..."
          className="w-full bg-gray-50 border-none pl-10 pr-4 py-2 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-400 hover:text-primary transition-all relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l pl-6 border-gray-100">
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.email || 'N/A'}</p>
          </div>
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
            <User size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
