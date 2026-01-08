# Media Server for RTSP to HLS Conversion

This server converts RTSP streams to HLS format for consumption by the React Native app.

## Installation

```bash
cd server
npm install
```

## Requirements

- Node.js v14 or higher
- FFmpeg installed on your system

### Installing FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install ffmpeg
```

**Windows:**
Download from https://ffmpeg.org/download.html

## Configuration

Edit `media-server.js` and update the FFmpeg path if needed:
```javascript
ffmpeg: '/usr/local/bin/ffmpeg', // Update this path
```

To find your FFmpeg path:
```bash
which ffmpeg
```

## Usage

### Start the server:
```bash
npm start
```

### API Endpoints

#### Start a stream
```bash
curl -X POST http://localhost:3000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{
    "rtspUrl": "rtsp://your-camera-url",
    "streamKey": "mystream"
  }'
```

Response:
```json
{
  "success": true,
  "message": "Stream conversion started",
  "hlsUrl": "http://localhost:8000/live/mystream.m3u8"
}
```

#### Health check
```bash
curl http://localhost:3000/api/health
```

## Using with the React Native App

1. Start the media server
2. Send RTSP URL to the server API
3. Use the returned HLS URL in the app
4. Play the HLS stream using expo-av or WebView

## Ports

- **3000**: API Server
- **8000**: HTTP Media Server (HLS streams)
- **1935**: RTMP Server (for stream ingestion)

## Example: Complete Flow

1. Start media server:
```bash
npm start
```

2. Convert RTSP to HLS using FFmpeg:
```bash
ffmpeg -i rtsp://your-camera-url \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/mystream
```

3. Access HLS stream:
```
http://localhost:8000/live/mystream.m3u8
```

4. Use this URL in your React Native app with expo-av or WebView

## Production Considerations

- Use NGINX with RTMP module for better performance
- Implement authentication and authorization
- Add rate limiting and stream validation
- Use environment variables for configuration
- Set up SSL/TLS for HTTPS streaming
- Monitor server resources and stream quality
