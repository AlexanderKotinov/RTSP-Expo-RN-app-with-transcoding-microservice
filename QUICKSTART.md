# Quick Start Guide - RTSP Stream Viewer

## 🚀 Get Started in 5 Minutes

### Step 1: Start the Development Server

```bash
npm start
```

This will open the Expo Dev Tools in your browser and display a QR code.

### Step 2: Install Expo Go on Your Phone

- **iOS**: Download from the App Store
- **Android**: Download from Google Play Store

### Step 3: Scan the QR Code

- **iOS**: Use the Camera app to scan the QR code
- **Android**: Use the Expo Go app to scan the QR code

### Step 4: Test the App

The app will load on your phone. You can:

1. **Try Sample Streams**: Tap on one of the preset stream buttons
2. **Enter Custom URL**: Type your RTSP or HLS URL and tap "Start Stream"

## 📱 Using the App

### For RTSP Streams (Requires Conversion)

Since mobile browsers don't support RTSP directly, you need to convert RTSP to HLS:

#### Option A: Use VLC Media Player (Quick Test)

1. Open VLC on your computer
2. Go to Media → Stream
3. Add your RTSP URL
4. Choose HTTP streaming
5. Note the HTTP URL and use it in the app

#### Option B: Use the Included Media Server

1. Install dependencies:
```bash
cd server
npm install
```

2. Make sure FFmpeg is installed:
```bash
# macOS
brew install ffmpeg

# Check installation
ffmpeg -version
```

3. Start the server:
```bash
npm start
```

4. Convert your RTSP stream:
```bash
ffmpeg -i rtsp://your-camera-url \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/mystream
```

5. Use this URL in the app:
```
http://YOUR_COMPUTER_IP:8000/live/mystream.m3u8
```

### For HLS Streams (Direct Playback)

If you already have HLS (.m3u8) URLs, you can use the alternative version:

1. Rename the files:
```bash
mv App.js App.webview.js
mv App.alternative.js App.js
```

2. Restart the app:
```bash
npm start
```

## 🔧 Troubleshooting

### Stream Not Loading

1. **Check URL**: Make sure the URL is accessible
2. **Network**: Ensure your phone and stream server are on the same network
3. **Firewall**: Check if firewall is blocking the connection

### App Crashes

```bash
# Clear cache and restart
expo start -c
```

### Black Screen

- Wait a few seconds for the stream to buffer
- Try a different stream URL
- Check if the stream requires authentication

## 📝 Common RTSP URL Formats

```
rtsp://username:password@ip-address:554/stream
rtsp://192.168.1.100:554/live
rtsp://camera-url/h264_ulaw.sdp
```

## 🎯 Next Steps

1. **Add Authentication**: Implement user login
2. **Save Favorites**: Store frequently used streams
3. **Improve UI**: Customize colors and layout
4. **Add Features**: Recording, snapshots, etc.

## 📚 Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)
- [HLS Streaming Guide](https://developer.apple.com/streaming/)

## 💡 Tips

- Use WiFi instead of cellular for better streaming
- Keep the app in foreground for continuous playback
- Test with sample streams before using your own
- Check camera documentation for correct RTSP URL format

## 🆘 Need Help?

Check the main README.md for detailed documentation and setup instructions.
