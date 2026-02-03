
import React, { useState } from 'react';
import { 
  ImageIcon, 
  Video, 
  CalendarDays, 
  Newspaper, 
  ThumbsUp, 
  MessageCircle, 
  Repeat2, 
  Send, 
  MoreHorizontal,
  Plus
} from 'lucide-react';
import { Post as PostType } from '../types';
import { CURRENT_USER } from '../constants';

interface FeedProps {
  posts: PostType[];
  onAddPost: (content: string) => void;
}

const Feed: React.FC<FeedProps> = ({ posts, onAddPost }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onAddPost(inputText);
      setInputText('');
    }
  };

  return (
    <div className="space-y-4">
      {/* Create Post Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm">
        <div className="flex gap-2 items-center mb-3">
          <img src={CURRENT_USER.avatar} alt="Me" className="w-12 h-12 rounded-full" />
          <form onSubmit={handleSubmit} className="flex-1">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Start a post" 
              className="w-full border border-gray-300 rounded-full py-3 px-4 text-sm font-semibold hover:bg-gray-100 cursor-pointer outline-none transition-colors"
            />
            <button type="submit" className="hidden">Post</button>
          </form>
        </div>
        
        <div className="flex justify-between items-center px-2">
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded transition-colors group">
            <ImageIcon className="text-[#378fe9]" size={20} />
            <span className="text-sm font-semibold text-gray-500 group-hover:text-black">Media</span>
          </button>
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded transition-colors group">
            <CalendarDays className="text-[#c37d16]" size={20} />
            <span className="text-sm font-semibold text-gray-500 group-hover:text-black">Event</span>
          </button>
          <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded transition-colors group">
            <Newspaper className="text-[#e06847]" size={20} />
            <span className="text-sm font-semibold text-gray-500 group-hover:text-black">Write article</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <hr className="flex-1 border-gray-300" />
        <div className="text-xs text-gray-500 flex items-center gap-1 cursor-pointer hover:bg-gray-200 p-1 rounded transition-colors">
          Sort by: <span className="text-black font-bold">Top</span>
          <svg className="w-3 h-3" viewBox="0 0 12 12"><path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

const PostCard: React.FC<{ post: PostType }> = ({ post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
      {/* Header */}
      <div className="p-3 flex justify-between items-start">
        <div className="flex gap-2">
          <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full cursor-pointer" />
          <div>
            <h3 className="text-sm font-bold hover:text-blue-600 hover:underline cursor-pointer">{post.author.name}</h3>
            <p className="text-xs text-gray-500 line-clamp-1">{post.author.headline}</p>
            <p className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
              {post.timestamp} • <span className="flex items-center"><svg className="w-2.5 h-2.5" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg></span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 text-[#0a66c2] hover:bg-blue-50 px-2 py-1 rounded transition-colors text-sm font-bold">
            <Plus size={16} /> Follow
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-3 pb-3 text-sm text-gray-800 whitespace-pre-wrap">
        {post.content}
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="border-t border-b border-gray-100">
          <img src={post.image} alt="Post visual" className="w-full object-cover max-h-[500px]" />
        </div>
      )}

      {/* Stats */}
      <div className="px-3 py-2 flex justify-between items-center text-xs text-gray-500 border-b border-gray-100">
        <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 hover:underline">
          <div className="flex -space-x-1">
            <div className="bg-blue-500 p-0.5 rounded-full ring-1 ring-white">
              <ThumbsUp size={10} className="text-white fill-white" />
            </div>
            <div className="bg-red-500 p-0.5 rounded-full ring-1 ring-white">
              <svg className="w-2.5 h-2.5 text-white fill-white" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </div>
          </div>
          <span>{post.likes + (liked ? 1 : 0)}</span>
        </div>
        <div className="flex gap-2">
          <span className="cursor-pointer hover:text-blue-600 hover:underline">{post.comments} comments</span>
        </div>
      </div>

      {/* Actions */}
      <div className="px-1 py-1 flex items-center justify-between">
        <button 
          onClick={() => setLiked(!liked)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded transition-colors group ${liked ? 'text-blue-600' : 'text-gray-500'}`}
        >
          <ThumbsUp size={20} className={liked ? 'fill-blue-600' : ''} />
          <span className="text-sm font-semibold">Like</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded transition-colors group text-gray-500">
          <MessageCircle size={20} />
          <span className="text-sm font-semibold">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded transition-colors group text-gray-500">
          <Repeat2 size={20} />
          <span className="text-sm font-semibold">Repost</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 hover:bg-gray-100 rounded transition-colors group text-gray-500">
          <Send size={20} />
          <span className="text-sm font-semibold">Send</span>
        </button>
      </div>
    </div>
  );
};

export default Feed;
