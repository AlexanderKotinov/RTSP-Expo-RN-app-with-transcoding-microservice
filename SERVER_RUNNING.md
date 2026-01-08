# ✅ Media Server is Running!

Your RTSP to HLS media server is now running successfully on **http://localhost:3000**

## 📊 Server Status

- ✅ **API Server**: http://localhost:3000
- ✅ **Media Server**: http://localhost:8000
- ✅ **RTMP Server**: rtmp://localhost:1935

## 🔗 Available Endpoints

### Root Endpoint
```bash
curl http://localhost:3000
```

Response:
```json
{
  "name": "RTSP to HLS Media Server",
  "version": "1.0.0",
  "status": "running",
  "endpoints": {
    "health": "GET /api/health",
    "streams": "GET /api/streams",
    "startStream": "POST /api/stream/start",
    "stopStream": "POST /api/stream/stop"
  },
  "ports": {
    "api": 3000,
    "http": 8000,
    "rtmp": 1935
  }
}
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Get Active Streams
```bash
curl http://localhost:3000/api/streams
```

### Start a Stream
```bash
curl -X POST http://localhost:3000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{
    "rtspUrl": "rtsp://your-camera-url",
    "streamKey": "mystream"
  }'
```

This will return the HLS URL:
```json
{
  "success": true,
  "message": "Stream conversion started",
  "hlsUrl": "http://localhost:8000/live/mystream.m3u8"
}
```

### Stop a Stream
```bash
curl -X POST http://localhost:3000/api/stream/stop \
  -H "Content-Type: application/json" \
  -d '{
    "streamKey": "mystream"
  }'
```

## 🎥 How to Use with the React Native App

1. **Keep the server running** (it's running now in the background)

2. **Convert your RTSP stream to RTMP**, which the server will then convert to HLS:
```bash
ffmpeg -i rtsp://your-camera-url \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/mystream
```

3. **Access the HLS stream** in your app:
   - HLS URL: `http://YOUR_COMPUTER_IP:8000/live/mystream.m3u8`
   - Replace `YOUR_COMPUTER_IP` with your computer's local IP (e.g., 192.168.1.100)

4. **Update the config.js** in your React Native app:
```javascript
const config = {
  mediaServerUrl: 'http://YOUR_COMPUTER_IP:3000',
  // ...
};
```

## 🚀 To Restart the Server

If you need to restart the server:

```bash
# Stop the server (Ctrl+C in the terminal)

# Start it again
cd /Users/okotinov/projects/rtsp
node server/media-server.js
```

Or use the npm script:
```bash
cd /Users/okotinov/projects/rtsp/server
npm start
```

## 🔍 Finding Your Computer's IP Address

### macOS:
```bash
ipconfig getifaddr en0  # WiFi
# or
ifconfig | grep "inet " | grep -v 127.0.0.1
```

### Windows:
```bash
ipconfig
```

### Linux:
```bash
hostname -I
```

## 📱 Testing with the React Native App

1. Make sure your phone and computer are on the **same WiFi network**
2. Update the `mediaServerUrl` in `config.js` to use your computer's IP
3. Use the HLS stream URL in your app

## 🛑 To Stop the Server

Press `Ctrl+C` in the terminal where the server is running.

## 📝 Notes

- The server is now fixed with proper error handling
- The "version is not defined" error has been resolved
- All endpoints are working correctly
- FFmpeg is configured at: `/opt/homebrew/bin/ffmpeg`

Enjoy streaming! 🎊
