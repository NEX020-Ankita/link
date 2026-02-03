
import React from 'react';
import { 
  Home, 
  Users, 
  Briefcase, 
  MessageSquareText, 
  Bell, 
  Search,
  LayoutGrid,
  Image as ImageIcon,
  Video,
  CalendarDays,
  Newspaper,
  ThumbsUp,
  MessageCircle,
  Repeat2,
  Send,
  MoreHorizontal,
  Plus,
  Info
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Home', icon: <Home size={24} />, active: true },
  { label: 'My Network', icon: <Users size={24} />, active: false },
  { label: 'Jobs', icon: <Briefcase size={24} />, active: false },
  { label: 'Messaging', icon: <MessageSquareText size={24} />, active: false },
  { label: 'Notifications', icon: <Bell size={24} />, active: false },
];

export const CURRENT_USER = {
  name: 'Alex Rivera',
  headline: 'Senior Frontend Engineer | React & TypeScript Expert',
  avatar: 'https://picsum.photos/seed/alex/150/150',
  banner: 'https://picsum.photos/seed/banner/800/200',
  profileViews: 1248,
  postImpressions: 5432,
};

export const INITIAL_POSTS = [
  {
    id: '1',
    author: {
      name: 'Sarah Chen',
      avatar: 'https://picsum.photos/seed/sarah/150/150',
      headline: 'Product Manager at TechFlow',
    },
    content: "Excited to share that we just launched our new developer portal! It's been a long journey of user research, prototyping, and iterating based on community feedback. 🚀\n\nCheck it out and let me know your thoughts!",
    timestamp: '2h',
    likes: 452,
    comments: 84,
    image: 'https://picsum.photos/seed/tech/800/400',
  },
  {
    id: '2',
    author: {
      name: 'David Miller',
      avatar: 'https://picsum.photos/seed/david/150/150',
      headline: 'Software Architecture Consultant',
    },
    content: "The best code is the code you don't write. Simplify your architectures, reduce dependencies, and focus on the core business logic. Your future self (and your teammates) will thank you. #SoftwareEngineering #CleanCode",
    timestamp: '5h',
    likes: 1205,
    comments: 156,
  }
];

export const NEWS_ITEMS = [
  { id: '1', title: 'The future of remote work in 2024', time: '12h ago', readers: '45,234 readers' },
  { id: '2', title: 'Tech layoffs: What you need to know', time: '1d ago', readers: '122,109 readers' },
  { id: '3', title: 'Nvidia reaches new heights', time: '4h ago', readers: '12,431 readers' },
  { id: '4', title: 'Why soft skills are hard to master', time: '2d ago', readers: '8,765 readers' },
];
