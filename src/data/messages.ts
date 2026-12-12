export type MessageCategory =
  | 'Worship Service'
  | 'Events & Retreats'
  | "Tithes & Lord's Supper"
  | 'Standalone Message';

export interface FeaturedMessage {
  id: string;
  title: string;
  scripture: string;
  speaker: string;
  date: string;
  youtubeVideoId: string;
  url: string;
  thumbnailUrl: string;
  hasVerifiedUrl: boolean;
}

export interface MediaItem {
  id: string;
  title: string;
  year: 2025 | 2026;
  period?: string;
  category: MessageCategory;
  url: string | null;
  hasVerifiedUrl: boolean;
  notes?: string;
}

export const MESSAGE_CATEGORIES: readonly MessageCategory[] = [
  'Worship Service',
  'Events & Retreats',
  "Tithes & Lord's Supper",
  'Standalone Message',
] as const;

export const MESSAGE_YEARS: readonly (2026 | 2025)[] = [2026, 2025] as const;

export const featuredMessage: FeaturedMessage = {
  id: '629059731',
  title: 'Mabuting Katiwala ng Lakas at Kalusugan',
  scripture: 'Marcos 12:30',
  speaker: 'Pastor Edward Loyola',
  date: 'November 1, 2026',
  youtubeVideoId: 'RIyMZsH2wFA',
  url: 'https://youtu.be/RIyMZsH2wFA',
  thumbnailUrl: 'https://i.ytimg.com/vi/RIyMZsH2wFA/maxresdefault.jpg',
  hasVerifiedUrl: true,
};

export const mediaArchive: MediaItem[] = [
  // --- 2026 Worship Service Message Videos ---
  {
    id: '629059888',
    title: 'November 2026 Worship Service Messages',
    year: 2026,
    period: 'November',
    category: 'Worship Service',
    url: 'https://www.youtube.com/playlist?list=PLKhTUqon7yBc',
    hasVerifiedUrl: true,
  },
  {
    id: '605409073',
    title: 'Quarter 4 2026 Worship Service Messages',
    year: 2026,
    period: 'Q4',
    category: 'Worship Service',
    url: 'https://www.youtube.com/playlist?list=PLSME8-YzGGX8',
    hasVerifiedUrl: true,
  },
  {
    id: '581317646',
    title: 'Quarter 3 2026 Worship Service Messages',
    year: 2026,
    period: 'Q3',
    category: 'Worship Service',
    url: 'https://www.youtube.com/playlist?list=PLLYGROywcECk',
    hasVerifiedUrl: true,
  },
  {
    id: '554750353',
    title: 'Quarter 2 2026 Worship Service Messages',
    year: 2026,
    period: 'Q2',
    category: 'Worship Service',
    url: 'https://youtube.com/playlist?list=PLQHZIgrsVzY3_ZqN4GowNmiXtK41G-kId&si=nG2LelxZwSbJbG1H',
    hasVerifiedUrl: true,
  },
  {
    id: '533288108',
    title: 'Quarter 1 2026 Worship Service Messages',
    year: 2026,
    period: 'Q1',
    category: 'Worship Service',
    url: 'https://youtube.com/playlist?list=PLQHZIgrsVzY13_xluV31swja9AI6Iw9Pw&si=KzUvEPY8YSOYGUjk',
    hasVerifiedUrl: true,
  },

  // --- 2025 Worship Service Message Videos ---
  {
    id: '465764696',
    title: 'Quarter 1 2025 - Worship Service Messages',
    year: 2025,
    period: 'Q1',
    category: 'Worship Service',
    url: null,
    hasVerifiedUrl: false,
    notes:
      'Button-only item in saved Linktree HTML; link to YouTube channel playlists or update URL.',
  },
  {
    id: '465765090',
    title: 'Quarter 2 2025 - Worship Service Messages',
    year: 2025,
    period: 'Q2',
    category: 'Worship Service',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '488646496',
    title: 'Quarter 3 2025 - Worship Service Messages',
    year: 2025,
    period: 'Q3',
    category: 'Worship Service',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '503852076',
    title: 'Quarter 4 2025 - Worship Service Messages',
    year: 2025,
    period: 'Q4',
    category: 'Worship Service',
    url: null,
    hasVerifiedUrl: false,
  },

  // --- 2026 Events Videos ---
  {
    id: '571576151',
    title: 'Youth Retreat 2026',
    year: 2026,
    category: 'Events & Retreats',
    url: 'https://www.youtube.com/playlist?list=PLQHZIgrsVzY1L28Z2emIsUYSM6u3NbzjF',
    hasVerifiedUrl: true,
  },
  {
    id: '562603952',
    title: 'Family & Youth Camp 2026',
    year: 2026,
    category: 'Events & Retreats',
    url: 'https://www.youtube.com/watch?v=8uGOKQDFp0Q&list=PLQHZIgrsVzY3ezbfo7W92WOGwFtV6FFuX',
    hasVerifiedUrl: true,
  },

  // --- 2025 Events Videos ---
  {
    id: '553483364',
    title: 'Muntinlupa National High School Outreach 2025-2026',
    year: 2025,
    category: 'Events & Retreats',
    url: 'https://youtube.com/playlist?list=PLQHZIgrsVzY1KJrajqV7MZmvTTYB2pl56&si=5dK3em582odVrmMh',
    hasVerifiedUrl: true,
  },
  {
    id: '480993637',
    title: '2025 Events Highlights',
    year: 2025,
    category: 'Events & Retreats',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '503852648',
    title: 'Workers Retreat 2025 Videos',
    year: 2025,
    category: 'Events & Retreats',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '482005583',
    title: 'Youth and Young Professionals Retreat 2025',
    year: 2025,
    category: 'Events & Retreats',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '480992766',
    title: 'Balatan Bible Center Workers Training',
    year: 2025,
    category: 'Events & Retreats',
    url: null,
    hasVerifiedUrl: false,
  },

  // --- Tithes and Lord's Supper Videos ---
  {
    id: '538739080',
    title: '2026 Tithes Exhortation',
    year: 2026,
    category: "Tithes & Lord's Supper",
    url: 'https://youtube.com/playlist?list=PLQHZIgrsVzY3XBDmhVZjLGPXnKrmHuTNm&si=clvGOQa9jc9082tn',
    hasVerifiedUrl: true,
  },
  {
    id: '553482795',
    title: 'Lord’s Supper Messages 2026',
    year: 2026,
    category: "Tithes & Lord's Supper",
    url: 'https://youtube.com/playlist?list=PLQHZIgrsVzY2i33q8sUkGMvxuh-bJMnkK&si=iNQ6SKjTpoOZYvIZ',
    hasVerifiedUrl: true,
  },
  {
    id: '480977931',
    title: '2025 Tithes Exhortation',
    year: 2025,
    category: "Tithes & Lord's Supper",
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: '509940902',
    title: 'Lord’s Supper Messages 2025',
    year: 2025,
    category: "Tithes & Lord's Supper",
    url: null,
    hasVerifiedUrl: false,
  },

  // --- Additional Tagalog Sermon Titles Referenced in Linktree Metadata ---
  {
    id: 'bio-1',
    title: 'Ang Salita ng Diyos Lang ang May Karapatang Humubog sa Iglesya',
    year: 2026,
    category: 'Standalone Message',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: 'bio-2',
    title: 'Kapag Ang Pagsunod ay May Kapalit',
    year: 2026,
    category: 'Standalone Message',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: 'bio-3',
    title: 'Tinawag sa Kabanalan',
    year: 2026,
    category: 'Standalone Message',
    url: null,
    hasVerifiedUrl: false,
  },
  {
    id: 'bio-4',
    title: 'Mabuting Katiwala',
    year: 2026,
    category: 'Standalone Message',
    url: null,
    hasVerifiedUrl: false,
  },
];
