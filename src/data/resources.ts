export type ResourceFormat =
  | 'Flipbook'
  | 'Google Drive'
  | 'YouTube Playlist'
  | 'Training Series';

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  format: ResourceFormat;
  url: string | null;
  hasVerifiedUrl: boolean;
}

export const churchResources: ResourceItem[] = [
  {
    id: '469981676',
    title: 'Statement of Faith',
    description:
      'Read the core doctrinal beliefs and foundational convictions of Bukangliwayway Baptist Church.',
    format: 'Flipbook',
    url: 'https://heyzine.com/flip-book/db8bd0e443.html',
    hasVerifiedUrl: true,
  },
  {
    id: '467959261',
    title: 'Audio Bible',
    description:
      'Listen to downloadable and streamable Scripture recordings hosted on Google Drive.',
    format: 'Google Drive',
    url: 'https://drive.google.com/drive/folders/1gKHNdBO5MnVroVaxPJGQxpw6ZOFj13Me?usp=sharing',
    hasVerifiedUrl: true,
  },
  {
    id: '480990636',
    title: 'Composition Songs - Official Roster',
    description:
      'Original congregational worship compositions and official music roster on YouTube.',
    format: 'YouTube Playlist',
    url: 'https://www.youtube.com/playlist?list=PLS56EQ45A3BQ',
    hasVerifiedUrl: true,
  },
  {
    id: '493088609',
    title: 'Discipleship Group Training Lessons',
    description:
      'Structured small-group discipleship and leadership training sessions on YouTube.',
    format: 'Training Series',
    url: null,
    hasVerifiedUrl: false,
  },
];
