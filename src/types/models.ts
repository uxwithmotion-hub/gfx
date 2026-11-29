export type FeedbackStatus = 'Pending' | 'Posted' | 'Not posted';

export interface McqOption {
  label: string;
  tag: string | null;
}

export interface McqQuestion {
  q: string;
  options: McqOption[];
}

export interface TrustScoreBreakdown {
  satisfaction: number;
  serviceQuality: number;
  issueResolution: number;
  responseRate: number;
  positiveCount: number;
  negativeCount: number;
}

export interface Shop {
  id: string;
  name: string;
  category: 'Cafes & Dining' | 'Salons & Spa' | 'Fitness & Gyms';
  city: string;
  area: string;
  phone: string;
  whatsapp: string;
  mapsQuery: string;
  verifiedCount: number;
  trustScore: number | null;
  breakdown: TrustScoreBreakdown | null;
  tags: string[];
  mcqs: McqQuestion[];
}

export interface PublicUser {
  id: string;
  publicName: string;
  initials: string;
  color: string;
  followersCount: number;
  followingCount: number;
  interestTags: string[];
}

export interface NotificationPrefs {
  newFollower: boolean;
  feedbackStatus: boolean;
  followingPosted: boolean;
}

export interface CurrentUser {
  id: 'me';
  fullName: string;
  publicName: string;
  initials: string;
  color: string;
  email: string;
  phone: string;
  followers: string[];
  following: string[];
  blockedUsers: string[];
  interestTags: string[];
  notifPrefs: NotificationPrefs;
}

export interface Feedback {
  id: string;
  userId: string;
  shopId: string;
  rating: number;
  text: string;
  tags: string[];
  status: FeedbackStatus;
  notPostedReason?: string;
  daysAgo: number;
  timeLabel: string;
  ownerReply: string | null;
}

export interface NotificationItem {
  id: string;
  type: 'follower' | 'status' | 'following';
  text: string;
  time: string;
  unread: boolean;
}
