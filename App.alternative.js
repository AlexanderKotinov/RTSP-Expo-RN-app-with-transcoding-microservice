// Alternative App.js using expo-av for HLS/HTTP streams
// This version uses Video component from expo-av instead of WebView
// Use this if you have already converted RTSP to HLS format

import React, { useState, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';

const { width } = Dimensions.get('window');

export default function App() {
  const [streamUrl, setStreamUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [inputUrl, setInputUrl] = useState('');
  const videoRef = useRef(null);

  // Sample HLS URLs for testing (converted from RTSP)
  const presetUrls = [
    {
      name: 'Big Buck Bunny (HLS)',
      url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    },
    {
      name: 'Sample HLS Stream',
      url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    },
  ];

  const handleStartStream = () => {
    if (!inputUrl.trim()) {
      Alert.alert('Error', 'Please enter a stream URL');
      return;
    }

    setStreamUrl(inputUrl);
    setIsPlaying(true);
  };

  const handleStopStream = () => {
    setIsPlaying(false);
    setStreamUrl('');
  };

  const handlePresetSelect = (url) => {
    setInputUrl(url);
    setStreamUrl(url);
    setIsPlaying(true);
  };

  const handlePlaybackStatusUpdate = (status) => {
    if (status.error) {
      console.error('Playback error:', status.error);
      Alert.alert('Error', 'Failed to play stream. Please check the URL.');
      setIsPlaying(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>📹 HLS Stream Viewer</Text>
        <Text style={styles.subtitle}>Watch HLS/HTTP Streams</Text>
      </View>

      {!isPlaying ? (
        <ScrollView style={styles.content}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Stream URL (HLS/HTTP):</Text>
            <TextInput
              style={styles.input}
              placeholder="https://example.com/stream.m3u8"
              placeholderTextColor="#999"
              value={inputUrl}
              onChangeText={setInputUrl}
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

          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>ℹ️ Supported Formats:</Text>
            <Text style={styles.infoText}>
              This player supports HLS (HTTP Live Streaming) and direct HTTP
              video streams.
            </Text>
            <Text style={styles.infoPoint}>• HLS (.m3u8) streams</Text>
            <Text style={styles.infoPoint}>• HTTP video (.mp4, .mov)</Text>
            <Text style={styles.infoPoint}>• DASH streams</Text>
            <Text style={[styles.infoText, { marginTop: 10 }]}>
              For RTSP streams, use the media server to convert to HLS first.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.streamContainer}>
          <View style={styles.videoContainer}>
            <Video
              ref={videoRef}
              source={{ uri: streamUrl }}
              style={styles.video}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
              isLooping
              shouldPlay
              onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
            />
          </View>
          <View style={styles.controlsContainer}>
            <Text style={styles.streamInfo} numberOfLines={1}>
              {streamUrl}
            </Text>
            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopStream}
              activeOpacity={0.8}
            >
              <Text style={styles.stopButtonText}>⏹ Stop Stream</Text>
            </TouchableOpacity>
          </View>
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
  videoContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: width,
    height: width * (9 / 16), // 16:9 aspect ratio
    backgroundColor: '#000',
  },
  controlsContainer: {
    padding: 20,
    backgroundColor: '#16213e',
  },
  streamInfo: {
    color: '#4CAF50',
    fontSize: 12,
    marginBottom: 15,
  },
  stopButton: {
    backgroundColor: '#f44336',
    padding: 16,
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
