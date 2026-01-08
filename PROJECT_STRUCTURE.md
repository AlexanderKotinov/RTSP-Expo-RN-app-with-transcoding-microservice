# Project Structure

```
/Users/okotinov/projects/rtsp/
├── App.js                    # Main app (WebView-based RTSP viewer)
├── App.alternative.js        # Alternative app (expo-av based HLS viewer)
├── config.js                 # App configuration
├── package.json              # Project dependencies
├── app.json                  # Expo configuration
├── README.md                 # Full documentation
├── QUICKSTART.md             # Quick start guide
├── assets/                   # App icons and images
├── server/                   # Media conversion server
│   ├── media-server.js       # Node.js RTSP to HLS converter
│   ├── package.json          # Server dependencies
│   └── README.md             # Server documentation
└── node_modules/             # Dependencies
```

## Files Overview

### Main Application Files

1. **App.js** (Current)
   - WebView-based implementation
   - Shows information about RTSP streaming
   - Includes preset stream URLs
   - Modern dark theme UI

2. **App.alternative.js**
   - expo-av Video component implementation
   - For HLS/HTTP streams that are already converted
   - Native video controls
   - Better performance for compatible formats

### Configuration Files

3. **config.js**
   - Centralized app configuration
   - Theme colors
   - Default stream URLs
   - Stream settings

4. **app.json**
   - Expo configuration
   - App name, version, and metadata
   - Platform-specific settings
   - Permissions

### Documentation

5. **README.md**
   - Complete project documentation
   - Setup instructions
   - RTSP streaming solutions
   - Troubleshooting guide

6. **QUICKSTART.md**
   - Step-by-step quick start guide
   - Testing instructions
   - Common use cases

### Server Files

7. **server/media-server.js**
   - Node.js + Express API
   - Node-Media-Server for RTSP conversion
   - HLS output
   - API endpoints for stream management

8. **server/package.json**
   - Server dependencies
   - Scripts for running the server

## Key Features Implemented

✅ Clean, modern UI with dark theme
✅ RTSP URL input with validation
✅ Preset sample streams for testing
✅ Stream playback interface
✅ WebView-based streaming (current)
✅ expo-av based streaming (alternative)
✅ Media conversion server (Node.js)
✅ Comprehensive documentation
✅ Quick start guide
✅ Configuration management

## How to Switch Implementations

### Use WebView Version (Default - Current)
```bash
# Already active - no changes needed
npm start
```

### Use expo-av Version (For HLS Streams)
```bash
# Backup current version
mv App.js App.webview.js

# Use alternative version
mv App.alternative.js App.js

# Restart
npm start
```

### Switch Back to WebView Version
```bash
mv App.js App.alternative.js
mv App.webview.js App.js
npm start
```

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **expo-av** - Audio/Video playback
- **react-native-webview** - WebView component
- **Node.js** - Backend server
- **Express** - API framework
- **Node-Media-Server** - Media streaming server
- **FFmpeg** - Video conversion

## Next Steps

1. Test the app with `npm start`
2. Try the sample streams
3. Set up the media server for RTSP conversion
4. Add your own camera streams
5. Customize the UI and add features

## Important Notes

⚠️ **RTSP Limitations**: Mobile browsers don't support RTSP directly. You need:
- A media server to convert RTSP → HLS/WebRTC, OR
- Native player library like react-native-vlc-media-player

💡 **Best Practice**: Use the media server for production deployments

🔒 **Security**: Never hardcode credentials in the app
