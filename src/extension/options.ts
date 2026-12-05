export type TwinterOptions = {
  primaryColour: string;
  accentColour: string;
  renameGrok: boolean;
  cleanUrls: boolean;
  UI: {
    premium: boolean;
    grok: boolean;
    live: boolean;
    news: boolean;
    trending: boolean; // What’s happening
    whoToFollow: boolean;
    sidebar: boolean;
  };
  filters: {
    checkmarkUsers: boolean;
    phobes: boolean;
  };
};

const options: TwinterOptions = {
  primaryColour: '#901444',
  accentColour: '#916fca',
  renameGrok: true,
  cleanUrls: true,
  UI: {
    premium: false,
    grok: false,
    live: false,
    news: true,
    trending: true,
    whoToFollow: true,
    sidebar: false,
  },
  filters: {
    checkmarkUsers: false,
    phobes: false,
  },
};

export default options;
