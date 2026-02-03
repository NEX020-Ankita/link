
import React from 'react';
/* Added Users to the imports from lucide-react */
import { Bookmark, Plus, Users } from 'lucide-react';
import { CURRENT_USER } from '../constants';

const SidebarLeft: React.FC = () => {
  return (
    <aside className="space-y-2">
      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div 
          className="h-14 bg-cover bg-center" 
          style={{ backgroundImage: `url(${CURRENT_USER.banner})` }}
        />
        <div className="px-3 pb-4">
          <div className="flex justify-center -mt-8 mb-4">
            <img 
              src={CURRENT_USER.avatar} 
              alt={CURRENT_USER.name} 
              className="w-16 h-16 rounded-full border-2 border-white object-cover"
            />
          </div>
          <div className="text-center mb-4">
            <h2 className="text-base font-semibold hover:underline cursor-pointer">{CURRENT_USER.name}</h2>
            <p className="text-xs text-gray-500 mt-1">{CURRENT_USER.headline}</p>
          </div>
          
          <div className="border-t border-gray-200 py-3 space-y-1">
            <div className="flex justify-between items-center text-xs px-1 group cursor-pointer hover:bg-gray-100 py-1 transition-colors">
              <span className="text-gray-500 font-medium group-hover:text-black">Profile viewers</span>
              <span className="text-blue-600 font-semibold">{CURRENT_USER.profileViews}</span>
            </div>
            <div className="flex justify-between items-center text-xs px-1 group cursor-pointer hover:bg-gray-100 py-1 transition-colors">
              <span className="text-gray-500 font-medium group-hover:text-black">Post impressions</span>
              <span className="text-blue-600 font-semibold">{CURRENT_USER.postImpressions}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-center gap-2 text-xs font-semibold p-1 hover:bg-gray-100 cursor-pointer transition-colors">
              <Bookmark size={14} className="text-gray-500" fill="currentColor" />
              <span>My items</span>
            </div>
          </div>
        </div>
      </div>

      {/* Community Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 sticky top-16">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer">Recent</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold hover:bg-gray-100 p-1 cursor-pointer">
                <span>#</span> <span>frontend</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold hover:bg-gray-100 p-1 cursor-pointer">
                <span>#</span> <span>reactjs</span>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer">Groups</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-gray-500 font-semibold hover:bg-gray-100 p-1 cursor-pointer">
                <Users size={14} /> <span>JS Developers</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3 text-center">
            <button className="w-full text-xs font-semibold text-gray-500 hover:bg-gray-100 py-2 rounded transition-colors">
              Discover more
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarLeft;
