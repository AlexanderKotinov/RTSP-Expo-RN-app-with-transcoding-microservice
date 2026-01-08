# RTSP Stream Viewer - React Native Expo App

A React Native Expo application that allows you to view RTSP streams on mobile devices.

## 📱 Features

- ✅ Clean and modern UI
- ✅ RTSP URL input
- ✅ Preset sample streams for testing
- ✅ Stream playback interface
- ✅ Cross-platform (iOS & Android)

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. Clone or navigate to the project directory:
```bash
cd /Users/okotinov/projects/rtsp
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 📹 Important: RTSP Streaming Limitations

Direct RTSP streaming in React Native has limitations because:

1. **Mobile browsers don't support RTSP directly**
2. **Native video players have limited RTSP support**

### Solutions for Production:

#### Option 1: Media Server (Recommended)
Use a media server to convert RTSP to HLS or WebRTC:

**Using FFmpeg:**
```bash
ffmpeg -i rtsp://your-camera-url \
  -c:v copy -c:a copy \
  -f hls -hls_time 2 -hls_list_size 3 \
  -hls_flags delete_segments \
  output.m3u8
```

**Using Node-Media-Server:**
```bash
npm install node-media-server
```

```javascript
const NodeMediaServer = require('node-media-server');

const config = {
  rtmp: {
    port: 1935,
    chunk_size: 60000,
    gop_cache: true,
    ping: 30,
    ping_timeout: 60
  },
  http: {
    port: 8000,
    allow_origin: '*'
  },
  trans: {
    ffmpeg: '/usr/local/bin/ffmpeg',
    tasks: [
      {
        app: 'live',
        hls: true,
        hlsFlags: '[hls_time=2:hls_list_size=3:hls_flags=delete_segments]'
      }
    ]
  }
};

const nms = new NodeMediaServer(config);
nms.run();
```

#### Option 2: Use VLC Media Player Library
For direct RTSP playback, use `react-native-vlc-media-player`:

```bash
npm install react-native-vlc-media-player
```

Then configure native modules for iOS and Android.

#### Option 3: WebRTC Proxy
Use a WebRTC gateway to stream RTSP content.

## 🛠️ App Configuration

### Adding Custom RTSP URLs

Edit `App.js` and add your URLs to the `presetUrls` array:

```javascript
const presetUrls = [
  {
    name: 'Your Camera Name',
    url: 'rtsp://username:password@ip-address:554/stream',
  },
];
```

## 📱 Running on Devices

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

### Web (for testing UI only)
```bash
npm run web
```

## 🔒 Security Notes

- Never hardcode credentials in production apps
- Use environment variables for sensitive data
- Implement proper authentication for stream access
- Use HTTPS/WSS for secure streaming

## 📦 Dependencies

- `expo` - Expo framework
- `react-native` - React Native framework
- `expo-av` - Audio/Video playback
- `react-native-webview` - WebView component

## 🐛 Troubleshooting

### Stream Not Playing
1. Verify RTSP URL is accessible
2. Check if camera requires authentication
3. Ensure network allows RTSP connections
4. Consider using HLS conversion for better compatibility

### App Crashes
1. Clear cache: `expo start -c`
2. Reinstall dependencies: `rm -rf node_modules && npm install`
3. Check Expo Go app is updated

## 📝 License

MIT

## 🤝 Contributing

Feel free to submit issues and pull requests!

## 📞 Support

For issues related to RTSP streaming, consider:
- Checking camera documentation
- Testing with VLC Media Player first
- Consulting with network administrator
