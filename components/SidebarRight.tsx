
import React from 'react';
import { Info, Plus } from 'lucide-react';
import { NEWS_ITEMS } from '../constants';

const SidebarRight: React.FC = () => {
  return (
    <aside className="space-y-2">
      {/* News Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-semibold">LinkedIn News</h2>
          <Info size={16} className="text-gray-600 cursor-help" />
        </div>

        <ul className="space-y-3">
          {NEWS_ITEMS.map((item) => (
            <li key={item.id} className="group cursor-pointer">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 group-hover:bg-blue-600 transition-colors" />
                <div>
                  <h3 className="text-sm font-semibold group-hover:underline line-clamp-2">{item.title}</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">{item.time} • {item.readers}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <button className="mt-4 w-full flex items-center gap-1 justify-center py-1 px-2 rounded hover:bg-gray-100 text-sm font-semibold text-gray-500 transition-colors">
          Show more
          <svg className="w-4 h-4" viewBox="0 0 12 12"><path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {/* Sticky Ad / Info */}
      <div className="sticky top-16 space-y-2">
        <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm text-center">
          <div className="flex justify-end">
            <span className="text-[10px] text-gray-500">Ad • • •</span>
          </div>
          <p className="text-[10px] text-gray-500 mt-1">Unlock new opportunities with Premium</p>
          <div className="flex justify-center my-4">
            <div className="relative">
              <img src="https://picsum.photos/seed/alex/60/60" className="w-16 h-16 rounded-full border-2 border-white shadow-md relative z-10" />
              <img src="https://picsum.photos/seed/logo/60/60" className="w-16 h-16 rounded absolute -right-4 top-0 border-2 border-white shadow-md" />
            </div>
          </div>
          <p className="text-sm text-gray-700 font-medium px-4">Alex, keep up with the latest trends in React</p>
          <button className="mt-4 border-2 border-blue-600 text-blue-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-50 transition-colors">
            Try for free
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 py-4">
          {['About', 'Accessibility', 'Help Center', 'Privacy & Terms', 'Ad Choices', 'Advertising', 'Business Services', 'Get the LinkedIn app', 'More'].map(link => (
            <a key={link} href="#" className="text-[11px] text-gray-500 hover:text-blue-600 hover:underline">{link}</a>
          ))}
        </div>
        
        <div className="flex items-center justify-center gap-1 text-[11px] text-gray-800 font-medium">
          <div className="bg-blue-600 text-white font-black px-1 rounded-sm text-[8px]">Linked <span className="text-white">In</span></div>
          <span>LinkedIn Corporation © 2024</span>
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
