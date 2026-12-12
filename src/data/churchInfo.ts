export interface SocialChannel {
  platform: 'YouTube' | 'Facebook';
  label: string;
  url: string;
}

export interface ScriptureReference {
  verse: string;
  reference: string;
}

export interface LogoSymbolItem {
  symbol: string;
  meaning: string;
  scripture?: string;
  accentColor: string;
}

export const YOUTUBE_PLAYLISTS_FALLBACK_URL =
  'https://www.youtube.com/@BukangliwaywayBaptistChurchPH/playlists';

export const churchInfo = {
  name: 'Bukangliwayway Baptist Church',
  handle: '@BukangliwaywayBaptistChurchPH',
  tagline: 'Resources Library',
  heroHeadline: 'A New Day in Christ',
  brandTheme: 'Liwayway: New Beginnings',
  missionSummary:
    'Rooted in renewal in Christ — hope, prayer, protection, and guidance — Bukangliwayway Baptist Church exists to proclaim the Word of God, equip believers through discipleship, and walk together in the faithful mercies of the Lord that are new every morning.',
  location:
    'Blk 25 Lot 29 J. Vickers St., Katarungan Village, Muntinlupa City, Philippines',
  locationNote:
    'Located in Katarungan Village, Muntinlupa City, Metro Manila. Please verify exact street directions and weekly gathering announcements with the church office.',
  worshipSchedule: {
    status: 'To be confirmed',
    note: 'Weekly worship service schedules, prayer meetings, and special fellowship times are currently being confirmed. Please visit our official Facebook page for the latest weekly announcements and updates.',
    facebookUrl: 'https://www.facebook.com/BukangliwaywayBaptistChurch',
  },
  socials: [
    {
      platform: 'YouTube',
      label: 'Bukangliwayway Baptist Church PH',
      url: 'https://www.youtube.com/@BukangliwaywayBaptistChurchPH',
    },
    {
      platform: 'Facebook',
      label: 'Bukangliwayway Baptist Church',
      url: 'https://www.facebook.com/BukangliwaywayBaptistChurch',
    },
  ] as SocialChannel[],
  scriptures: {
    main: {
      verse:
        'The steadfast love of the LORD never ceases; His mercies never come to an end; they are new every morning.',
      reference: 'Lamentations 3:22–23',
    },
    shield: {
      verse: 'In all circumstances take up the shield of faith...',
      reference: 'Ephesians 6:16',
    },
    dawn: {
      verse: 'For the LORD God is a sun and shield...',
      reference: 'Psalm 84:11',
    },
    faithfulness: {
      verse:
        'Your steadfast love, O LORD, extends to the heavens, your faithfulness to the clouds.',
      reference: 'Psalm 36:5',
    },
  } as Record<string, ScriptureReference>,
  logoSymbolism: [
    {
      symbol: 'Praying Hands',
      meaning:
        'Represents humble dependence on God in every season through continual prayer and devotion.',
      scripture: '1 Timothy 2:8',
      accentColor: 'var(--color-warm-flesh)',
    },
    {
      symbol: 'Shield',
      meaning:
        "Signifies God's steadfast protection and the shield of faith that guards believers.",
      scripture: 'Ephesians 6:16',
      accentColor: 'var(--color-morning-blue)',
    },
    {
      symbol: 'Cross',
      meaning:
        'Stands at the center of our crest as a constant reminder of the centrality of Christ and His redeeming grace.',
      scripture: 'Psalm 84:11',
      accentColor: 'var(--color-dawn-gold)',
    },
    {
      symbol: 'Sunrise (“Liwayway”)',
      meaning:
        'Proclaims new beginnings and the promise that the Lord’s mercies are renewed every morning.',
      scripture: 'Lamentations 3:22–23',
      accentColor: 'var(--color-rose-dawn)',
    },
  ] as LogoSymbolItem[],
};
