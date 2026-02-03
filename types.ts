
export interface User {
  name: string;
  headline: string;
  avatar: string;
  banner?: string;
  profileViews: number;
  postImpressions: number;
}

export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    headline: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  image?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  time: string;
  readers: string;
}
