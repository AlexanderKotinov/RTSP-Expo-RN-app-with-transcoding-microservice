import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [rtspUrl, setRtspUrl] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPresets, setShowPresets] = useState(true);

  // Sample RTSP URLs for testing
  const presetUrls = [
    {
      name: 'Big Buck Bunny (Test Stream)',
      url: 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4',
    },
    {
      name: 'Sample Stream 1',
      url: 'rtsp://184.72.239.149/vod/mp4:BigBuckBunny_175k.mov',
    },
  ];

  const handleStartStream = () => {
    if (!rtspUrl.trim()) {
      Alert.alert('Error', 'Please enter an RTSP URL');
      return;
    }

    if (!rtspUrl.toLowerCase().startsWith('rtsp://')) {
      Alert.alert('Error', 'URL must start with rtsp://');
      return;
    }

    setIsLoading(true);
    // Convert RTSP to HLS/HTTP stream using a proxy server
    // Note: In production, you'll need a backend server to convert RTSP to HLS
    const convertedUrl = convertRtspToStreamable(rtspUrl);
    setStreamUrl(convertedUrl);
    setShowPresets(false);
  };

  const convertRtspToStreamable = (rtspUrl) => {
    // This creates an HTML page that attempts to display the RTSP stream
    // For actual production use, you need a media server (like Wowza, ffmpeg, or Node-Media-Server)
    // to convert RTSP to HLS or WebRTC
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
          <style>
            body {
              margin: 0;
              padding: 0;
              background: #000;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            }
            .container {
              text-align: center;
              color: #fff;
              padding: 20px;
            }
            .info {
              background: rgba(255, 255, 255, 0.1);
              padding: 20px;
              border-radius: 10px;
              margin-bottom: 20px;
            }
            .url {
              word-break: break-all;
              color: #4CAF50;
              margin: 10px 0;
            }
            .note {
              font-size: 14px;
              color: #FFA726;
              margin-top: 20px;
              line-height: 1.6;
            }
            video {
              max-width: 100%;
              height: auto;
              background: #000;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="info">
              <h2>📹 RTSP Stream Viewer</h2>
              <p>Attempting to connect to:</p>
              <p class="url">${rtspUrl}</p>
              <div class="note">
                <p><strong>⚠️ Important Note:</strong></p>
                <p>Direct RTSP playback in mobile browsers is not supported. You need:</p>
                <ul style="text-align: left; display: inline-block;">
                  <li>A media server to convert RTSP → HLS/WebRTC</li>
                  <li>Options: ffmpeg, Wowza, Node-Media-Server</li>
                  <li>Or use a native player library</li>
                </ul>
              </div>
            </div>
          </div>
          <script>
            // Attempt to display stream info
            console.log('RTSP URL:', '${rtspUrl}');
          </script>
        </body>
      </html>
    `;
    return `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
  };

  const handlePresetSelect = (url) => {
    setRtspUrl(url);
  };

  const handleStopStream = () => {
    setStreamUrl('');
    setIsLoading(false);
    setShowPresets(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>📹 RTSP Stream Viewer</Text>
        <Text style={styles.subtitle}>Watch RTSP Streams</Text>
      </View>

      {!streamUrl ? (
        <ScrollView style={styles.content}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>RTSP URL:</Text>
            <TextInput
              style={styles.input}
              placeholder="rtsp://example.com:554/stream"
              placeholderTextColor="#999"
              value={rtspUrl}
              onChangeText={setRtspUrl}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
            <TouchableOpacity
              style={styles.button}
              onPress={handleStartStream}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>▶️ Start Stream</Text>
            </TouchableOpacity>
          </View>

          {showPresets && (
            <View style={styles.presetsContainer}>
              <Text style={styles.presetsTitle}>📺 Sample Streams:</Text>
              {presetUrls.map((preset, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.presetButton}
                  onPress={() => handlePresetSelect(preset.url)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.presetName}>{preset.name}</Text>
                  <Text style={styles.presetUrl} numberOfLines={1}>
                    {preset.url}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>ℹ️ Setup Instructions:</Text>
            <Text style={styles.infoText}>
              For production use, you need a media server to convert RTSP to a
              web-compatible format:
            </Text>
            <Text style={styles.infoPoint}>
              • Option 1: Use ffmpeg to convert RTSP → HLS
            </Text>
            <Text style={styles.infoPoint}>
              • Option 2: Use Wowza Streaming Engine
            </Text>
            <Text style={styles.infoPoint}>
              • Option 3: Use Node-Media-Server
            </Text>
            <Text style={styles.infoPoint}>
              • Option 4: Use react-native-vlc-media-player for native playback
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.streamContainer}>
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#4CAF50" />
              <Text style={styles.loadingText}>Loading stream...</Text>
            </View>
          )}
          <WebView
            source={{ uri: streamUrl }}
            style={styles.webview}
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              Alert.alert('Error', 'Failed to load stream');
            }}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            mediaPlaybackRequiresUserAction={false}
            allowsInlineMediaPlayback={true}
          />
          <TouchableOpacity
            style={styles.stopButton}
            onPress={handleStopStream}
            activeOpacity={0.8}
          >
            <Text style={styles.stopButtonText}>⏹ Stop Stream</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 20,
    backgroundColor: '#16213e',
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#0f3460',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  presetsContainer: {
    marginBottom: 30,
  },
  presetsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  presetButton: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA726',
  },
  presetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  presetUrl: {
    fontSize: 12,
    color: '#4CAF50',
  },
  infoContainer: {
    backgroundColor: '#0f3460',
    padding: 20,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
    marginBottom: 10,
  },
  infoPoint: {
    fontSize: 13,
    color: '#4CAF50',
    lineHeight: 22,
    paddingLeft: 10,
  },
  streamContainer: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -50 }, { translateY: -50 }],
    zIndex: 10,
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },
  stopButton: {
    backgroundColor: '#f44336',
    padding: 16,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#f44336',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  stopButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
