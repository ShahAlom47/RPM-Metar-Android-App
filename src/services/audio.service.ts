import LiveAudioStream from 'react-native-live-audio-stream';

class AudioService {
  init() {
    LiveAudioStream.init({
      sampleRate: 44100,
      channels: 1,
      bitsPerSample: 16,
      audioSource: 6,
      bufferSize: 4096,
      wavFile: 'temp.wav',
    });
  }

  start() {
    LiveAudioStream.start();
  }

  stop() {
    LiveAudioStream.stop();
  }

  onData(callback: (data: string) => void) {
    LiveAudioStream.on('data', callback);
  }
}

export default new AudioService();