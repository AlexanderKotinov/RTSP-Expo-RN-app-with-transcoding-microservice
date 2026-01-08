// RTSP to HLS Converter Server
// This is a sample Node.js server that converts RTSP streams to HLS format
// Install dependencies: npm install express node-media-server cors

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

const NodeMediaServer = require('node-media-server');
const express = require('express');
const cors = require('cors');

// Configuration for Node Media Server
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
    mediaroot: './media',
    allow_origin: '*',
    api: true
  },
  trans: {
    ffmpeg: '/opt/homebrew/bin/ffmpeg', // Update this path based on your system
    tasks: [
      {
        app: 'live',
        hls: true,
        hlsFlags: '[hls_time=2:hls_list_size=3:hls_flags=delete_segments]',
        hlsKeep: true, // Set to true to keep segments
        dash: false
      }
    ]
  }
};

// Initialize Node Media Server
let nms;
try {
  nms = new NodeMediaServer(config);
  console.log('✅ Node Media Server initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize Node Media Server:', error.message);
  console.error('Please make sure node-media-server is properly installed');
  process.exit(1);
}

// Express app for API endpoints
const app = express();
app.use(cors());
app.use(express.json());

// API endpoint to start streaming from RTSP source
app.post('/api/stream/start', (req, res) => {
  const { rtspUrl, streamKey } = req.body;
  
  if (!rtspUrl || !streamKey) {
    return res.status(400).json({ 
      error: 'rtspUrl and streamKey are required' 
    });
  }

  // In production, you would use child_process to run ffmpeg
  // Example: convert RTSP to RTMP, then NMS converts to HLS
  const streamCommand = `ffmpeg -i "${rtspUrl}" -c:v libx264 -preset veryfast -c:a aac -f flv rtmp://localhost:1935/live/${streamKey}`;
  
  res.json({
    success: true,
    message: 'Stream conversion started',
    hlsUrl: `http://localhost:8000/live/${streamKey}.m3u8`,
    command: streamCommand
  });
});

// API endpoint to stop streaming
app.post('/api/stream/stop', (req, res) => {
  const { streamKey } = req.body;
  
  if (!streamKey) {
    return res.status(400).json({ 
      error: 'streamKey is required' 
    });
  }

  // Stop the stream (implementation depends on your setup)
  res.json({
    success: true,
    message: 'Stream stopped'
  });
});

// Get list of active streams
app.get('/api/streams', (req, res) => {
  // This would query Node Media Server API
  res.json({
    streams: []
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'RTSP to HLS Media Server',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: 'GET /api/health',
      streams: 'GET /api/streams',
      startStream: 'POST /api/stream/start',
      stopStream: 'POST /api/stream/stop'
    },
    ports: {
      api: 3000,
      http: 8000,
      rtmp: 1935
    },
    note: 'Port 8000 is for HLS streams (e.g., http://localhost:8000/live/stream.m3u8) and Node Media Server API (http://localhost:8000/api/server)'
  });
});

// Start the servers
const API_PORT = 3000;

try {
  nms.run();
  console.log('✅ Node Media Server started');
} catch (error) {
  console.error('❌ Failed to start Node Media Server:', error.message);
}

app.listen(API_PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${API_PORT}`);
  console.log(`📹 Media Server running on http://localhost:8000`);
  console.log(`📡 RTMP Server running on rtmp://localhost:1935`);
  console.log('\nTo convert RTSP to HLS, use:');
  console.log('POST http://localhost:3000/api/stream/start');
  console.log('Body: { "rtspUrl": "rtsp://...", "streamKey": "mystream" }');
});

// Handle server events
nms.on('preConnect', (id, args) => {
  console.log('[NodeEvent on preConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.on('postConnect', (id, args) => {
  console.log('[NodeEvent on postConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.on('doneConnect', (id, args) => {
  console.log('[NodeEvent on doneConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.on('prePublish', (id, StreamPath, args) => {
  console.log('[NodeEvent on prePublish]', `id=${id} StreamPath=${StreamPath} args=${JSON.stringify(args)}`);
});

nms.on('postPublish', (id, StreamPath, args) => {
  console.log('[NodeEvent on postPublish]', `id=${id} StreamPath=${StreamPath} args=${JSON.stringify(args)}`);
});

nms.on('donePublish', (id, StreamPath, args) => {
  console.log('[NodeEvent on donePublish]', `id=${id} StreamPath=${StreamPath} args=${JSON.stringify(args)}`);
});
