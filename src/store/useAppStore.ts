import { create } from 'zustand';
import {
  CurrentUser,
  Feedback,
  NotificationItem,
  NotificationPrefs,
  PublicUser,
  Shop,
} from '../types/models';

export function formatPublicName(full: string): string {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'User';
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

export function getInitials(full: string): string {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface AppState {
  isDarkMode: boolean;
  isAuthenticated: boolean;
  currentUser: CurrentUser;
  users: PublicUser[];
  shops: Shop[];
  feedbacks: Feedback[];
  notifications: NotificationItem[];
  snackbarMessage: string | null;

  toggleTheme: () => void;
  showSnackbar: (msg: string) => void;
  clearSnackbar: () => void;
  completeAuth: (name: string, email: string, phone: string) => void;
  signOut: () => void;
  toggleFollow: (userId: string) => void;
  blockUser: (userId: string) => void;
  submitFeedback: (shopId: string, rating: number, text: string, tags: string[]) => void;
  simulateModeratorPost: (feedbackId: string) => void;
  toggleNotifPref: (key: keyof NotificationPrefs) => void;
  markNotificationsRead: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  isDarkMode: false,
  isAuthenticated: true,
  snackbarMessage: null,

  currentUser: {
    id: 'me',
    fullName: 'Aarav Patel',
    publicName: 'Aarav P.',
    initials: 'AP',
    color: '#0D6E52',
    email: 'aarav.patel@example.com',
    phone: '+91 98250 12345',
    followers: ['u1', 'u2', 'u4'],
    following: ['u1', 'u2'],
    blockedUsers: [],
    interestTags: ['Foodie', 'Cafe Hopper'],
    notifPrefs: {
      newFollower: true,
      feedbackStatus: true,
      followingPosted: true,
    },
  },

  users: [
    {
      id: 'u1',
      publicName: 'Priya S.',
      initials: 'PS',
      color: '#3F6375',
      followersCount: 48,
      followingCount: 19,
      interestTags: ['Foodie', 'Salon Lover'],
    },
    {
      id: 'u2',
      publicName: 'Rohan M.',
      initials: 'RM',
      color: '#6A4C93',
      followersCount: 31,
      followingCount: 24,
      interestTags: ['Fitness', 'Foodie'],
    },
    {
      id: 'u3',
      publicName: 'Meera D.',
      initials: 'MD',
      color: '#9A5B00',
      followersCount: 62,
      followingCount: 15,
      interestTags: ['Salon Lover', 'Wellness'],
    },
    {
      id: 'u4',
      publicName: 'Kabir V.',
      initials: 'KV',
      color: '#2B6CB0',
      followersCount: 14,
      followingCount: 22,
      interestTags: ['Fitness'],
    },
  ],

  shops: [
    {
      id: 's1',
      name: 'Roast & Co. Specialty Cafe',
      category: 'Cafes & Dining',
      city: 'Ahmedabad',
      area: 'Navrangpura',
      phone: '+917926401122',
      whatsapp: '917926401122',
      mapsQuery: 'Navrangpura, Ahmedabad',
      verifiedCount: 28,
      trustScore: 89,
      breakdown: {
        satisfaction: 91,
        serviceQuality: 88,
        issueResolution: 84,
        responseRate: 94,
        positiveCount: 25,
        negativeCount: 3,
      },
      tags: ['Clean', 'Friendly staff', 'Quick service', 'Good coffee'],
      mcqs: [
        {
          q: 'How was the cleanliness & seating?',
          options: [
            { label: 'Spotless & comfortable', tag: 'Clean' },
            { label: 'Acceptable', tag: null },
            { label: 'Needs attention', tag: 'Needs upkeep' },
          ],
        },
        {
          q: 'How did the staff treat you?',
          options: [
            { label: 'Warm & attentive', tag: 'Friendly staff' },
            { label: 'Polite', tag: null },
            { label: 'Rushed or unhelpful', tag: 'Slow service' },
          ],
        },
        {
          q: 'How was the order speed & quality?',
          options: [
            { label: 'Fast & consistent', tag: 'Quick service' },
            { label: 'Fresh brew, slight wait', tag: 'Good coffee' },
            { label: 'Too slow', tag: 'Long wait' },
          ],
        },
      ],
    },
    {
      id: 's2',
      name: 'Glow Studio Salon & Spa',
      category: 'Salons & Spa',
      city: 'Ahmedabad',
      area: 'Prahlad Nagar',
      phone: '+917940128890',
      whatsapp: '917940128890',
      mapsQuery: 'Prahlad Nagar, Ahmedabad',
      verifiedCount: 19,
      trustScore: 84,
      breakdown: {
        satisfaction: 86,
        serviceQuality: 88,
        issueResolution: 79,
        responseRate: 85,
        positiveCount: 16,
        negativeCount: 3,
      },
      tags: ['Hygienic tools', 'Skilled stylists', 'Transparent pricing'],
      mcqs: [
        {
          q: 'How was hygiene & tool sanitization?',
          options: [
            { label: 'Freshly sanitized', tag: 'Hygienic tools' },
            { label: 'Standard', tag: null },
            { label: 'Not clean', tag: 'Hygiene concern' },
          ],
        },
        {
          q: 'How was the stylist expertise?',
          options: [
            { label: 'Listened well & skilled', tag: 'Skilled stylists' },
            { label: 'Average', tag: null },
            { label: 'Missed instructions', tag: 'Inconsistent' },
          ],
        },
        {
          q: 'Was pricing clear before billing?',
          options: [
            { label: '100% upfront', tag: 'Transparent pricing' },
            { label: 'Minor add-ons', tag: null },
            { label: 'Unexpected charges', tag: 'Billing issue' },
          ],
        },
      ],
    },
    {
      id: 's3',
      name: 'IronCore Strength Club',
      category: 'Fitness & Gyms',
      city: 'Ahmedabad',
      area: 'Satellite',
      phone: '+917926754401',
      whatsapp: '917926754401',
      mapsQuery: 'Satellite, Ahmedabad',
      verifiedCount: 14,
      trustScore: 78,
      breakdown: {
        satisfaction: 80,
        serviceQuality: 76,
        issueResolution: 72,
        responseRate: 82,
        positiveCount: 11,
        negativeCount: 3,
      },
      tags: ['Well-maintained gear', 'Helpful trainers', 'Clean locker room'],
      mcqs: [
        {
          q: 'How was the equipment condition?',
          options: [
            { label: 'Well-maintained', tag: 'Well-maintained gear' },
            { label: 'Mostly working', tag: null },
            { label: 'Needs repair', tag: 'Maintenance needed' },
          ],
        },
        {
          q: 'How helpful were floor trainers?',
          options: [
            { label: 'Proactive & supportive', tag: 'Helpful trainers' },
            { label: 'Available on request', tag: null },
            { label: 'Hard to find', tag: 'Low guidance' },
          ],
        },
      ],
    },
    {
      id: 's4',
      name: 'Kesar Artisanal Bakery',
      category: 'Cafes & Dining',
      city: 'Ahmedabad',
      area: 'Sindhu Bhavan Rd',
      phone: '+917948003319',
      whatsapp: '917948003319',
      mapsQuery: 'Sindhu Bhavan Road, Ahmedabad',
      verifiedCount: 3,
      trustScore: null,
      breakdown: null,
      tags: ['Fresh bakes', 'Friendly staff'],
      mcqs: [
        {
          q: 'How fresh were the baked items?',
          options: [
            { label: 'Warm & fresh', tag: 'Fresh bakes' },
            { label: 'Good', tag: null },
            { label: 'Stale', tag: 'Freshness issue' },
          ],
        },
        {
          q: 'How was counter service?',
          options: [
            { label: 'Welcoming & quick', tag: 'Friendly staff' },
            { label: 'Okay', tag: null },
            { label: 'Slow', tag: 'Long wait' },
          ],
        },
      ],
    },
  ],

  feedbacks: [
    {
      id: 'f1',
      userId: 'u1',
      shopId: 's1',
      rating: 5,
      text: 'Quiet morning vibe, super clean tables, and the pour-over arrived in 4 minutes. Staff even checked if the roast strength was right.',
      tags: ['Clean', 'Friendly staff', 'Quick service'],
      status: 'Posted',
      daysAgo: 2,
      timeLabel: '2d ago',
      ownerReply: 'Thank you Priya! Glad you enjoyed the morning pour-over.',
    },
    {
      id: 'f2',
      userId: 'u2',
      shopId: 's3',
      rating: 4,
      text: 'Squat racks and cables are in great shape even at 7 PM rush. Locker room stayed clean, though one treadmill belt needs tightening.',
      tags: ['Well-maintained gear', 'Clean locker room'],
      status: 'Posted',
      daysAgo: 5,
      timeLabel: '5d ago',
      ownerReply: 'Appreciate the heads-up Rohan — our technician serviced treadmill #3 yesterday.',
    },
    {
      id: 'f3',
      userId: 'u3',
      shopId: 's2',
      rating: 5,
      text: 'Showed me the exact rate card before starting. Stylist sanitized every comb right at the chair and did not push extra packages.',
      tags: ['Hygienic tools', 'Transparent pricing', 'Skilled stylists'],
      status: 'Posted',
      daysAgo: 9,
      timeLabel: '9d ago',
      ownerReply: null,
    },
    {
      id: 'f4',
      userId: 'me',
      shopId: 's1',
      rating: 5,
      text: 'Consistent cold brew every visit and zero waiting at the counter. Great place for a focused 1-hour work session.',
      tags: ['Clean', 'Good coffee', 'Quick service'],
      status: 'Posted',
      daysAgo: 12,
      timeLabel: '12d ago',
      ownerReply: 'Thanks for visiting Aarav!',
    },
    {
      id: 'f5',
      userId: 'me',
      shopId: 's4',
      rating: 4,
      text: 'Sourdough loaf was warm out of the oven and staff packed it nicely.',
      tags: ['Fresh bakes', 'Friendly staff'],
      status: 'Pending',
      daysAgo: 0,
      timeLabel: 'Just now',
      ownerReply: null,
    },
    {
      id: 'f6',
      userId: 'me',
      shopId: 's2',
      rating: 3,
      text: 'Good haircut but had to wait 20 mins past slot.',
      tags: ['Skilled stylists'],
      status: 'Not posted',
      notPostedReason: 'Duplicate submission within short window',
      daysAgo: 18,
      timeLabel: '18d ago',
      ownerReply: null,
    },
    {
      id: 'f7',
      userId: 'u4',
      shopId: 's1',
      rating: 4,
      text: 'Great espresso tonic and polite baristas. Seating fills up fast on weekends.',
      tags: ['Good coffee', 'Friendly staff'],
      status: 'Posted',
      daysAgo: 42,
      timeLabel: '42d ago',
      ownerReply: null,
    },
  ],

  notifications: [
    { id: 'n1', type: 'follower', text: 'Priya S. started following you', time: '2h ago', unread: true },
    { id: 'n2', type: 'status', text: 'Your feedback for Roast & Co. Specialty Cafe was posted', time: '12d ago', unread: false },
    { id: 'n3', type: 'following', text: 'Rohan M. posted verified feedback for IronCore Strength Club', time: '5d ago', unread: true },
  ],

  toggleTheme: () => set((s) => ({ isDarkMode: !s.isDarkMode })),
  showSnackbar: (msg) => set({ snackbarMessage: msg }),
  clearSnackbar: () => set({ snackbarMessage: null }),

  completeAuth: (name, email, phone) =>
    set((s) => ({
      isAuthenticated: true,
      currentUser: {
        ...s.currentUser,
        fullName: name.trim(),
        publicName: formatPublicName(name),
        initials: getInitials(name),
        email: email.trim(),
        phone: `+91 ${phone.trim()}`,
      },
      snackbarMessage: `Welcome ${formatPublicName(name)}!`,
    })),

  signOut: () => set({ isAuthenticated: false }),

  toggleFollow: (userId) => {
    const state = get();
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    const already = state.currentUser.following.includes(userId);
    const nextFollowing = already
      ? state.currentUser.following.filter((id) => id !== userId)
      : [...state.currentUser.following, userId];

    set({
      currentUser: { ...state.currentUser, following: nextFollowing },
      users: state.users.map((u) =>
        u.id === userId
          ? { ...u, followersCount: Math.max(0, u.followersCount + (already ? -1 : 1)) }
          : u
      ),
      snackbarMessage: already
        ? `Unfollowed ${target.publicName}`
        : `Following ${target.publicName}`,
    });
  },

  blockUser: (userId) => {
    const state = get();
    const target = state.users.find((u) => u.id === userId);
    if (!target) return;
    set({
      currentUser: {
        ...state.currentUser,
        blockedUsers: Array.from(new Set([...state.currentUser.blockedUsers, userId])),
        following: state.currentUser.following.filter((id) => id !== userId),
        followers: state.currentUser.followers.filter((id) => id !== userId),
      },
      snackbarMessage: `Blocked ${target.publicName}. They can no longer follow or view your profile.`,
    });
  },

  submitFeedback: (shopId, rating, text, tags) => {
    const newFb: Feedback = {
      id: `f_${Date.now()}`,
      userId: 'me',
      shopId,
      rating,
      text: text.trim() || 'Verified QR visit feedback submitted.',
      tags: tags.length ? tags : ['Verified visit'],
      status: 'Pending',
      daysAgo: 0,
      timeLabel: 'Just now',
      ownerReply: null,
    };
    set((s) => ({
      feedbacks: [newFb, ...s.feedbacks],
      snackbarMessage: 'Submitted for AI screening & moderator review (Pending)',
    }));
  },

  simulateModeratorPost: (feedbackId) => {
    const state = get();
    const fb = state.feedbacks.find((f) => f.id === feedbackId);
    if (!fb || fb.status !== 'Pending') return;
    const shop = state.shops.find((sh) => sh.id === fb.shopId);

    const updatedShops = state.shops.map((sh) => {
      if (sh.id !== fb.shopId) return sh;
      const nextCount = sh.verifiedCount + 1;
      const mergedTags = Array.from(new Set([...fb.tags, ...sh.tags]));
      const unlockedScore = nextCount >= 5 && sh.trustScore === null ? 86 : sh.trustScore;
      const unlockedBreakdown =
        nextCount >= 5 && sh.breakdown === null
          ? {
              satisfaction: 88,
              serviceQuality: 85,
              issueResolution: 82,
              responseRate: 90,
              positiveCount: 4,
              negativeCount: 1,
            }
          : sh.breakdown;
      return {
        ...sh,
        verifiedCount: nextCount,
        tags: mergedTags,
        trustScore: unlockedScore,
        breakdown: unlockedBreakdown,
      };
    });

    set({
      feedbacks: state.feedbacks.map((f) => (f.id === feedbackId ? { ...f, status: 'Posted' } : f)),
      shops: updatedShops,
      notifications: [
        {
          id: `n_${Date.now()}`,
          type: 'status',
          text: `Your feedback for ${shop?.name ?? 'the shop'} was posted!`,
          time: 'Just now',
          unread: true,
        },
        ...state.notifications,
      ],
      snackbarMessage: 'Moderator posted your feedback — now live on the shop profile!',
    });
  },

  toggleNotifPref: (key) =>
    set((s) => ({
      currentUser: {
        ...s.currentUser,
        notifPrefs: {
          ...s.currentUser.notifPrefs,
          [key]: !s.currentUser.notifPrefs[key],
        },
      },
      snackbarMessage: 'Notification preference updated',
    })),

  markNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, unread: false })),
    })),
}));
