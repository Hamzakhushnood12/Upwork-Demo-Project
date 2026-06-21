import { imageUrl } from '@/utils/text';

export const tabBadges = {
  profile: 2,
  network: 2,
  messages: 12,
  contacts: 2,
  search: 0,
};

export const interestChips = [
  { id: 'tennis', label: 'Tennis', emoji: '🎾' },
  { id: 'golf', label: 'Golf', emoji: '⛳' },
  { id: 'travel', label: 'Travel', emoji: '✈️' },
  { id: 'videography', label: 'Videography', emoji: '🎬' },
  { id: 'learning', label: 'Learning & Profe...', emoji: '📚' },
];

export const profileData = {
  name: 'Ariana Luterman',
  verified: true,
  subtitle: 'Triathlete, Creator',
  location: 'Cardiff-by-the-Sea, Encinitas, CA',
  followers: '72.5k Followers',
  heroImage: imageUrl('ariana', 400, 533),
  avatar: imageUrl('ariana-avatar', 80, 80),
  stats: [
    { value: '64', label: 'PROFILE VIEWS', period: 'Last 7 days', change: '20%' },
    { value: '35', label: 'DP CHATS', period: 'Last 7 days', change: '14%' },
    { value: '18', label: 'CONN...', period: 'Last 7 days', change: '8%' },
  ],
  dpConversationsCount: 260,
  dpConversation: {
    text: 'What does Ariana do for work?',
    type: 'Anonymous Ask',
  },
};

export interface NetworkUser {
  id: string;
  name: string;
  verified: boolean;
  subtitle: string;
  connections: number;
  location: string;
  heroImage: string;
  avatar: string;
  interests: string[];
  proSkills: string[];
  proSkillsExtra: number;
  role: string;
  online: boolean;
}

export const networkUsers: NetworkUser[] = [
  {
    id: 'logan',
    name: 'Logan Armstrong',
    verified: true,
    subtitle: 'Creator, Entrepreneur',
    connections: 264,
    location: 'Cardiff-by-the-Sea, Encinitas, CA',
    heroImage: imageUrl('logan', 400, 300),
    avatar: imageUrl('logan-avatar', 48, 48),
    interests: ['🎾', '⛳'],
    proSkills: ['🎨', '📸'],
    proSkillsExtra: 2,
    role: '@ Startup Fou...',
    online: true,
  },
  {
    id: 'sophia',
    name: 'Sophia Chen',
    verified: true,
    subtitle: 'Designer, Traveler',
    connections: 189,
    location: 'Mission Beach, San Diego, CA',
    heroImage: imageUrl('sophia', 400, 300),
    avatar: imageUrl('sophia-avatar', 48, 48),
    interests: ['✈️', '🎬'],
    proSkills: ['🎨', '💻'],
    proSkillsExtra: 1,
    role: '@ Creative Dir...',
    online: false,
  },
  {
    id: 'marcus',
    name: 'Marcus Webb',
    verified: false,
    subtitle: 'Athlete, Coach',
    connections: 142,
    location: 'La Jolla, CA',
    heroImage: imageUrl('marcus', 400, 300),
    avatar: imageUrl('marcus-avatar', 48, 48),
    interests: ['🎾', '🏃'],
    proSkills: ['🏋️', '📊'],
    proSkillsExtra: 2,
    role: '@ Fitness Pro',
    online: true,
  },
];

export interface Conversation {
  id: string;
  name: string;
  verified: boolean;
  preview: string;
  timestamp: string;
  avatar: string;
  online?: boolean;
  isGroup?: boolean;
  groupAvatars?: string[];
  chatBadge?: number;
  dpLabel?: string;
  location?: string;
  readReceipt?: boolean;
  route?: 'digital-persona' | 'group';
}

export const conversations: Conversation[] = [
  {
    id: 'evan',
    name: 'Evan Nicolini',
    verified: true,
    preview: "Sounds great, let's do it!",
    timestamp: 'Now',
    avatar: imageUrl('evan', 96, 96),
    online: true,
    chatBadge: 2,
    dpLabel: "Evan's DP",
    location: 'San Diego',
    route: 'digital-persona',
  },
  {
    id: 'emmitt',
    name: 'Emmitt Burk',
    verified: false,
    preview: 'Can you send the file over?',
    timestamp: '1 Hour',
    avatar: imageUrl('emmitt', 96, 96),
    online: false,
  },
  {
    id: 'chelsea',
    name: 'Chelsea Smithback',
    verified: true,
    preview: 'What would you like to ask about Chelsea?',
    timestamp: '2 Hours',
    avatar: imageUrl('chelsea', 96, 96),
    online: false,
    dpLabel: "Chelsea's DP",
    route: 'digital-persona',
  },
  {
    id: 'mirra-team',
    name: 'MIRRA Team',
    verified: false,
    preview: 'Evan: It looks good, but we need to...',
    timestamp: 'Yesterday',
    avatar: imageUrl('mirra-team', 96, 96),
    isGroup: true,
    groupAvatars: [imageUrl('evan', 48, 48), imageUrl('team', 48, 48)],
    route: 'group',
  },
  {
    id: 'california-explorers',
    name: 'California Explorers',
    verified: false,
    preview: "You: Let's visit the museum first",
    timestamp: 'Sunday',
    avatar: imageUrl('bridge', 96, 96),
    readReceipt: true,
    route: 'group',
  },
];

export interface ConnectionRequest {
  id: string;
  name: string;
  verified: boolean;
  title: string;
  avatar: string;
  heroImage: string;
  location: string;
  interests: string[];
  proSkills: string[];
  proSkillsExtra: number;
  thingsInCommon?: number;
}

export const connectionRequests: ConnectionRequest[] = [
  {
    id: 'evan-req',
    name: 'Evan Nicolini',
    verified: true,
    title: 'Founder · Custom Esignature',
    avatar: imageUrl('evan', 112, 112),
    heroImage: imageUrl('evan-hero', 200, 200),
    location: 'Mission Beach, San Diego',
    interests: ['🎾', '⛳', '✈️'],
    proSkills: ['💼'],
    proSkillsExtra: 2,
  },
  {
    id: 'chelsea-req',
    name: 'Chelsea Smithback',
    verified: true,
    title: 'Resident Naturopathic Doctor',
    avatar: imageUrl('chelsea', 112, 112),
    heroImage: imageUrl('chelsea-hero', 200, 200),
    location: 'San Diego, CA',
    interests: ['🌿', '🧘'],
    proSkills: ['⚕️'],
    proSkillsExtra: 1,
    thingsInCommon: 3,
  },
];

export const contactsMeta = {
  savedCount: 2,
  connectionsCount: 3,
  requestCount: 2,
  location: 'Mission Beach, San Di...',
};

export const networkMeta = {
  memberCount: '120k',
  location: 'Mission Beach, San Di...',
};

export const digitalPersonaData = {
  userId: 'evan',
  name: 'Evan',
  fullName: 'Evan Nicolini',
  avatar: imageUrl('evan', 120, 120),
  introMessage:
    "Hey what's up. I'm trained to think and speak just like Evan, so ask me anything you would normally text me. First, let me know if you want to stay anonymous or use your name?",
  watermark: "Hey, you're chatting with Evan's digital persona.",
};

export interface GroupMessage {
  id: string;
  type: 'incoming' | 'outgoing' | 'mention' | 'profile';
  sender?: string;
  text: string;
  timestamp: string;
  avatar?: string;
  mention?: string;
  reactions?: { emoji: string; count: number }[];
  read?: boolean;
  profileData?: {
    name: string;
    verified: boolean;
    role: string;
    location: string;
    avatar: string;
    interests: string[];
  };
}

export const groupChatData = {
  id: 'sf-pickleball',
  name: 'San Francisco Pickleball Community',
  members: '12.8K Members',
  online: '285 Online',
  avatar: imageUrl('golden-gate', 120, 120),
  messages: [
    {
      id: '1',
      type: 'incoming',
      sender: 'Olivia Brown',
      text: 'Anyone free for doubles this Saturday morning?',
      timestamp: '9:40 am',
      avatar: imageUrl('olivia', 64, 64),
      reactions: [
        { emoji: '❤️', count: 34 },
        { emoji: '⚡', count: 123 },
      ],
    },
    {
      id: '2',
      type: 'profile',
      sender: 'Olivia Brown',
      text: '',
      timestamp: '',
      profileData: {
        name: 'Olivia Brown',
        verified: true,
        role: 'Admin',
        location: 'San Francisco',
        avatar: imageUrl('olivia', 80, 80),
        interests: ['🏓', '🎾', '🏃'],
      },
    },
    {
      id: '3',
      type: 'mention',
      sender: 'James Lee',
      mention: '@ Olivia Brown',
      text: 'Count me in! @Olivia Brown can you book the court?',
      timestamp: '9:42 am',
      avatar: imageUrl('james', 64, 64),
    },
    {
      id: '4',
      type: 'outgoing',
      text: "I'll be there! Bringing two friends along.",
      timestamp: '2 Minutes',
      read: true,
    },
  ] as GroupMessage[],
};

export interface SearchResult {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  avatar: string;
  type: 'network' | 'contact';
  interests: string[];
}

export const searchIndex: SearchResult[] = [
  ...networkUsers.map((user) => ({
    id: user.id,
    name: user.name,
    subtitle: user.subtitle,
    location: user.location,
    avatar: user.avatar,
    type: 'network' as const,
    interests: user.interests,
  })),
  ...connectionRequests.map((req) => ({
    id: req.id,
    name: req.name,
    subtitle: req.title,
    location: req.location,
    avatar: req.avatar,
    type: 'contact' as const,
    interests: req.interests,
  })),
];

export const mockChatResponses: Record<string, string> = {
  anonymous:
    "Got it — you're staying anonymous. Ask me anything about Evan's work, interests, or background!",
  default:
    "That's a great question! Evan would probably say he's passionate about building products that make life easier. What else would you like to know?",
  work: 'Evan is the Founder of a Custom E-signature startup based in Mission Beach, San Diego.',
  hello: "Hey! Good to hear from you. What's on your mind?",
};
