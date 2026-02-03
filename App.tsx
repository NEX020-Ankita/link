
import React, { useState } from 'react';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import Feed from './components/Feed';
import SidebarRight from './components/SidebarRight';
import { INITIAL_POSTS } from './constants';
import { Post as PostType } from './types';

const App: React.FC = () => {
  const [posts, setPosts] = useState<PostType[]>(INITIAL_POSTS);

  const handleAddPost = (content: string) => {
    const newPost: PostType = {
      id: Date.now().toString(),
      author: {
        name: 'Alex Rivera',
        avatar: 'https://picsum.photos/seed/alex/150/150',
        headline: 'Senior Frontend Engineer | React & TypeScript Expert',
      },
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      <Header />
      
      <main className="max-w-6xl mx-auto pt-20 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column - Hidden on small, 3 cols on medium+ */}
          <div className="hidden md:block md:col-span-3">
            <SidebarLeft />
          </div>

          {/* Center Column - Full width on small, 6 cols on large, 9 cols on medium */}
          <div className="col-span-1 md:col-span-9 lg:col-span-6">
            <Feed posts={posts} onAddPost={handleAddPost} />
          </div>

          {/* Right Column - Hidden on medium, 3 cols on large */}
          <div className="hidden lg:block lg:col-span-3">
            <SidebarRight />
          </div>
          
        </div>
      </main>

      {/* Floating Action Button for Mobile Posting */}
      <button className="md:hidden fixed bottom-6 right-6 bg-[#0a66c2] text-white p-4 rounded-full shadow-lg active:scale-95 transition-transform">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
      </button>
    </div>
  );
};

export default App;
