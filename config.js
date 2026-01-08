// App Configuration
// Modify these settings based on your setup

const config = {
  // Media server URL (when using backend conversion)
  mediaServerUrl: 'http://localhost:3000',
  
  // Default RTSP URLs for testing
  defaultStreams: [
    {
      name: 'Big Buck Bunny (Test Stream)',
      url: 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4',
    },
    {
      name: 'Sample Stream 1',
      url: 'rtsp://184.72.239.149/vod/mp4:BigBuckBunny_115k.mov',
    },
  ],

  // Stream settings
  streamSettings: {
    autoPlay: true,
    bufferSize: 5000,
    maxRetries: 3,
  },

  // UI Theme
  theme: {
    primary: '#4CAF50',
    secondary: '#FFA726',
    background: '#1a1a2e',
    headerBg: '#16213e',
    cardBg: '#0f3460',
    text: '#ffffff',
    textSecondary: '#aaa',
    error: '#f44336',
  },
};

export default config;
