export interface Imessage {
  id: number;
  content: string;
  userId: number;
  username: string;
  likes: number;
  reports: number;
  likedBy: number[];
  createdAt: string;
}

export interface ImessageStats {
  totalMessages: number;
  totalUsers: number;
  totalLikes: number;
  totalReports: number;
}
