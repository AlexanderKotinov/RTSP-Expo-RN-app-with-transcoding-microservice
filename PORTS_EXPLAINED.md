# Understanding the Server Ports

Your media server uses **3 different ports**, each with a specific purpose:

## 🔌 Port Overview

### Port 3000 - Express API Server (Your Custom API)
- **Purpose**: Custom REST API for controlling streams
- **Root**: http://localhost:3000
- **Access**: ✅ Returns JSON with server info

**Available Endpoints:**
- `GET /` - Server information
- `GET /api/health` - Health check
- `GET /api/streams` - List active streams
- `POST /api/stream/start` - Start stream conversion
- `POST /api/stream/stop` - Stop a stream

**Example:**
```bash
curl http://localhost:3000/
```

### Port 8000 - Node Media Server HTTP (HLS Streaming)
- **Purpose**: Serves HLS video streams and Node Media Server API
- **Root**: http://localhost:8000/ ❌ Returns 404 (this is normal!)
- **Why 404?**: This port is specifically for serving HLS streams, not a web interface

**Available Endpoints:**
- `GET /api/server` - Node Media Server stats ✅
- `GET /api/streams` - Node Media Server streams info ✅
- `GET /live/{streamKey}.m3u8` - HLS stream (when active)
- `GET /live/{streamKey}/index.m3u8` - HLS playlist (when active)

**Examples:**
```bash
# Get server stats
curl http://localhost:8000/api/server

# Get streams info
curl http://localhost:8000/api/streams

# Access HLS stream (when streaming)
curl http://localhost:8000/live/mystream.m3u8
```

**Server Stats Response:**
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
    "version": "v22.20.0"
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

### Port 1935 - RTMP Server (Stream Input)
- **Purpose**: Receives RTMP streams for conversion to HLS
- **URL**: rtmp://localhost:1935
- **Access**: Only via RTMP protocol (not HTTP)

**How to use:**
```bash
# Send RTSP stream to RTMP server for HLS conversion
ffmpeg -i rtsp://camera-url \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/mystream
```

## 🎯 Quick Reference

| Port | Protocol | Purpose | Root Accessible? |
|------|----------|---------|------------------|
| 3000 | HTTP | Custom API | ✅ Yes |
| 8000 | HTTP | HLS Streaming | ❌ No (by design) |
| 1935 | RTMP | Stream Input | N/A |

## 📺 Complete Streaming Workflow

### Step 1: Convert RTSP to RTMP
```bash
ffmpeg -i rtsp://your-camera-url \
  -c:v libx264 -preset veryfast \
  -c:a aac -f flv \
  rtmp://localhost:1935/live/mystream
```

### Step 2: Node Media Server automatically converts RTMP → HLS
The server automatically creates HLS streams at:
- `http://localhost:8000/live/mystream.m3u8`

### Step 3: Access HLS stream in your app
```javascript
// In your React Native app
const streamUrl = 'http://YOUR_COMPUTER_IP:8000/live/mystream.m3u8';
```

## 🔍 Troubleshooting

### "http://localhost:8000/ returns 404"
✅ **This is normal!** Port 8000 doesn't have a root endpoint. It's specifically for:
- Serving HLS streams at `/live/{streamKey}.m3u8`
- Node Media Server API at `/api/*`

### Check if server is working:
```bash
# Check Node Media Server stats (should work)
curl http://localhost:8000/api/server

# Check your custom API (should work)
curl http://localhost:3000/

# Check if stream exists (only works when streaming)
curl http://localhost:8000/api/streams
```

### View active streams:
```bash
# Node Media Server streams
curl http://localhost:8000/api/streams

# Or use your custom API
curl http://localhost:3000/api/streams
```

## 💡 Tips

1. **For API calls**: Use port **3000**
2. **For HLS streams**: Use port **8000** with `/live/{streamKey}.m3u8`
3. **For sending streams**: Use port **1935** with RTMP protocol
4. **Port 8000 root will always be 404** - this is by design!

## 📱 Using in React Native App

Update your `config.js`:
```javascript
const config = {
  // API server (for control)
  mediaServerUrl: 'http://YOUR_IP:3000',
  
  // For HLS streams (for playback)
  hlsServerUrl: 'http://YOUR_IP:8000/live',
  
  // Example stream URL
  // http://YOUR_IP:8000/live/mystream.m3u8
};
```

## 🎊 Summary

- ✅ `http://localhost:3000` - Your custom API (has root endpoint)
- ❌ `http://localhost:8000/` - 404 is expected! Use `/api/server` or `/live/*.m3u8`
- ✅ `http://localhost:8000/api/server` - Node Media Server stats
- ✅ `http://localhost:8000/live/mystream.m3u8` - HLS streams (when active)
