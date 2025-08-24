export type Profile = {
  id: string;
  username: string;
  first_name: string | null;
  last_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  website: string | null;
  location: string | null;
  privacy: 'public'|'private'|'followers_only';
  followers_count: number;
  following_count: number;
  posts_count: number;
  last_login: string | null;
  created_at: string;
  updated_at: string;
};

export type Post = {
  id: string;
  author: string;
  content: string;
  image_url: string | null;
  category: 'general'|'announcement'|'question';
  is_active: boolean;
  like_count: number;
  comment_count: number;
  created_at: string;
  updated_at: string;
  author_profile?: Profile;
};

export type Comment = {
  id: string;
  content: string;
  author: string;
  post: string;
  created_at: string;
  is_active: boolean;
  author_profile?: Profile;
};

export type Notification = {
  id: string;
  recipient: string;
  sender: string;
  notification_type: 'follow'|'like'|'comment';
  post: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
  sender_profile?: Profile;
};
