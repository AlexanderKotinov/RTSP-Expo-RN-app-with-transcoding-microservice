# 📡 API Documentation

Complete guide to using the RTSP Media Server API.

## Base URLs

- **Custom API**: http://localhost:3000
- **Node Media Server**: http://localhost:8000

---

## Custom API Endpoints (Port 3000)

### 1. Get Server Info
**GET** `/`

Returns server information and available endpoints.

```bash
curl http://localhost:3000/
```

**Response:**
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

---

### 2. Health Check
**GET** `/api/health`

Check if the API server is running.

```bash
curl http://localhost:3000/api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-08T05:44:16.289Z"
}
```

---

### 3. Get Active Streams
**GET** `/api/streams`

Get list of active streams (placeholder endpoint).

```bash
curl http://localhost:3000/api/streams
```

**Response:**
```json
{
  "streams": []
}
```

---

### 4. Start Stream Conversion ⭐
**POST** `/api/stream/start`

Start converting an RTSP stream to HLS format.

**⚠️ Important:** This is a **POST** request, not GET!

**Request Body:**
```json
{
  "rtspUrl": "rtsp://camera-url",
  "streamKey": "unique-stream-name"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{
    "rtspUrl": "rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4",
    "streamKey": "mybunny"
  }'
```

**Success Response:**
```json
{
  "success": true,
  "message": "Stream conversion started",
  "hlsUrl": "http://localhost:8000/live/mybunny.m3u8",
  "command": "ffmpeg -i \"rtsp://...\" -c:v libx264 -preset veryfast -c:a aac -f flv rtmp://localhost:1935/live/mybunny"
}
```

**Error Response (400):**
```json
{
  "error": "rtspUrl and streamKey are required"
}
```

**Parameters:**
- `rtspUrl` (required): The RTSP stream URL
- `streamKey` (required): Unique identifier for this stream

**Note:** This endpoint returns the command to run manually. You need to execute the ffmpeg command yourself to actually start the stream.

---

### 5. Stop Stream
**POST** `/api/stream/stop`

Stop a streaming session.

**Request Body:**
```json
{
  "streamKey": "unique-stream-name"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/stream/stop \
  -H "Content-Type: application/json" \
  -d '{
    "streamKey": "mybunny"
  }'
```

**Success Response:**
```json
{
  "success": true,
  "message": "Stream stopped"
}
```

**Error Response (400):**
```json
{
  "error": "streamKey is required"
}
```

---

## Node Media Server API (Port 8000)

### 1. Server Statistics
**GET** `/api/server`

Get Node Media Server statistics and status.

```bash
curl http://localhost:8000/api/server
```

**Response:**
```json
{
  "os": {
    "arch": "arm64",
    "platform": "darwin",
    "release": "24.6.0"
  },
  "cpu": {
    "num": 14,
    "load": 7,
    "model": "Apple M4 Pro",
    "speed": 2400
  },
  "mem": {
    "totle": 25769803776,
    "free": 68255744
  },
  "nodejs": {
    "uptime": 1556,
    "version": "v22.20.0",
    "mem": {
      "rss": 56721408,
      "heapTotal": 12206080,
      "heapUsed": 10563368
    }
  },
  "clients": {
    "accepted": 0,
    "active": 0,
    "idle": 0,
    "rtmp": 0,
    "http": 0,
    "ws": 0
  },
  "version": "2.6.3"
}
```

---

### 2. Node Media Server Streams
**GET** `/api/streams`

Get information about active streams on Node Media Server.

```bash
curl http://localhost:8000/api/streams
```

**Response (when streams are active):**
```json
{
  "live": {
    "mybunny": {
      "publisher": {
        "app": "live",
        "stream": "mybunny",
        "clientId": "XXXX",
        "connectCreated": "2026-01-08T05:00:00.000Z",
        "bytes": 1234567,
        "ip": "127.0.0.1",
        "audio": {
          "codec": "AAC",
          "profile": "LC",
          "samplerate": 44100,
          "channels": 2
        },
        "video": {
          "codec": "H264",
          "width": 640,
          "height": 360,
          "profile": "Main",
          "level": 3.1,
          "fps": 30
        }
      },
      "subscribers": []
    }
  }
}
```

---

### 3. Access HLS Stream
**GET** `/live/{streamKey}.m3u8`

Access the HLS stream playlist (only available when stream is active).

```bash
# Check if stream is available
curl http://localhost:8000/live/mybunny.m3u8

# Play in VLC or browser
vlc http://localhost:8000/live/mybunny.m3u8
```

---

## 🎬 Complete Workflow Example

### Step 1: Start the media server
```bash
cd /Users/okotinov/projects/rtsp
node server/media-server.js
```

### Step 2: Check server is running
```bash
curl http://localhost:3000/
```

### Step 3: Get the ffmpeg command
```bash
curl -X POST http://localhost:3000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{
    "rtspUrl": "rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4",
    "streamKey": "test"
  }'
```

### Step 4: Run the ffmpeg command (in a new terminal)
```bash
ffmpeg -i "rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4" \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/test
```

### Step 5: Check stream is active
```bash
curl http://localhost:8000/api/streams
```

### Step 6: Access the HLS stream
```bash
# In your React Native app or video player
http://localhost:8000/live/test.m3u8

# Or test with curl
curl http://localhost:8000/live/test.m3u8

# Or open in VLC
open -a VLC http://localhost:8000/live/test.m3u8
```

---

## 🔍 Common Errors

### "Cannot GET /api/stream/start"
❌ **Problem**: Using GET instead of POST

✅ **Solution**: Use POST request with JSON body:
```bash
curl -X POST http://localhost:3000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{"rtspUrl": "rtsp://...", "streamKey": "test"}'
```

### "404 Not Found on http://localhost:8000/"
❌ **Problem**: Port 8000 root doesn't exist

✅ **Solution**: Use proper endpoints:
- `http://localhost:8000/api/server`
- `http://localhost:8000/api/streams`
- `http://localhost:8000/live/streamkey.m3u8`

### "rtspUrl and streamKey are required"
❌ **Problem**: Missing required parameters

✅ **Solution**: Include both parameters in JSON body:
```json
{
  "rtspUrl": "rtsp://your-camera-url",
  "streamKey": "unique-name"
}
```

---

## 📱 Using in React Native App

### With Fetch API:
```javascript
// Start stream conversion
const startStream = async (rtspUrl, streamKey) => {
  const response = await fetch('http://YOUR_IP:3000/api/stream/start', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      rtspUrl,
      streamKey,
    }),
  });
  
  const data = await response.json();
  
  if (data.success) {
    // Use the HLS URL
    const hlsUrl = data.hlsUrl;
    // Play: http://YOUR_IP:8000/live/streamKey.m3u8
  }
};

// Example usage
startStream(
  'rtsp://camera-url',
  'mycamera'
);
```

### With Axios:
```javascript
import axios from 'axios';

const startStream = async (rtspUrl, streamKey) => {
  try {
    const response = await axios.post('http://YOUR_IP:3000/api/stream/start', {
      rtspUrl,
      streamKey,
    });
    
    if (response.data.success) {
      return response.data.hlsUrl;
    }
  } catch (error) {
    console.error('Stream start failed:', error);
  }
};
```

---

## 🎯 Quick Reference

| Endpoint | Method | Port | Purpose |
|----------|--------|------|---------|
| `/` | GET | 3000 | Server info |
| `/api/health` | GET | 3000 | Health check |
| `/api/streams` | GET | 3000 | List streams |
| `/api/stream/start` | **POST** | 3000 | Start conversion |
| `/api/stream/stop` | **POST** | 3000 | Stop stream |
| `/api/server` | GET | 8000 | Server stats |
| `/api/streams` | GET | 8000 | NMS streams |
| `/live/{key}.m3u8` | GET | 8000 | HLS stream |

---

## 💡 Tips

1. **Always use POST** for `/api/stream/start` and `/api/stream/stop`
2. **Include Content-Type header**: `Content-Type: application/json`
3. **Send JSON body** with required parameters
4. **Run the ffmpeg command manually** after getting it from the API
5. **Use port 3000** for control, **port 8000** for streaming

Happy streaming! 🎊
