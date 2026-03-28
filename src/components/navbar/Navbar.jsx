import React from 'react';
import { UserCircle, LayoutDashboard } from 'lucide-react';

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Side: Logo/Title */}
          <div className="flex items-center gap-2 text-indigo-600">
            <LayoutDashboard size={24} strokeWidth={2.5} />
            <h1 className="font-bold text-xl tracking-tight text-gray-900">
              Admin<span className="text-indigo-600">Panel</span>
            </h1>
          </div>

          {/* Right Side: User Profile */}
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-400 font-medium leading-none mb-1">Welcome back,</p>
              <p className="text-sm font-bold text-gray-700 leading-none">Mohamed</p>
            </div>
            <div className="bg-indigo-100 p-1.5 rounded-full text-indigo-600">
              <UserCircle size={24} />
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;