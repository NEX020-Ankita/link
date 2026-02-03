
import React from 'react';
import { Search, LayoutGrid } from 'lucide-react';
import { NAV_ITEMS, CURRENT_USER } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 h-[52px]">
      <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo and Search */}
        <div className="flex items-center gap-2 flex-1">
          <div className="bg-[#0a66c2] p-1 rounded">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
            </svg>
          </div>
          
          <div className="relative max-w-[280px] w-full hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-[#edf3f8] border-none rounded py-1.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-[#0a66c2] transition-all outline-none"
            />
          </div>
          
          {/* Mobile Search Icon */}
          <button className="sm:hidden text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={22} />
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="flex items-center h-full">
          <ul className="flex items-center gap-1 md:gap-4 lg:gap-8 h-full">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="h-full flex flex-col items-center justify-center cursor-pointer group relative">
                <div className={`${item.active ? 'text-black' : 'text-gray-500'} group-hover:text-black transition-colors flex flex-col items-center`}>
                  {item.icon}
                  <span className="text-[10px] lg:text-xs mt-0.5 hidden md:block whitespace-nowrap">{item.label}</span>
                </div>
                {item.active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />}
              </li>
            ))}
            
            {/* User Profile Trigger */}
            <li className="h-full flex flex-col items-center justify-center cursor-pointer border-r border-gray-200 pr-4">
              <img src={CURRENT_USER.avatar} alt="Me" className="w-6 h-6 rounded-full" />
              <div className="flex items-center text-gray-500 text-[10px] lg:text-xs mt-0.5">
                <span className="hidden md:block">Me</span>
                <svg className="w-3 h-3 ml-0.5" viewBox="0 0 12 12"><path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </li>

            {/* Business/For You */}
            <li className="hidden lg:flex flex-col items-center justify-center cursor-pointer pl-4 group">
              <LayoutGrid size={24} className="text-gray-500 group-hover:text-black" />
              <div className="flex items-center text-gray-500 text-xs mt-0.5 group-hover:text-black">
                <span>For Business</span>
                <svg className="w-3 h-3 ml-0.5" viewBox="0 0 12 12"><path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
};

export default Header;
