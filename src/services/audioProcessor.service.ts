import { Buffer } from 'buffer';

class AudioProcessorService {
  processAudio(data: string) {
    try {
      const buffer = Buffer.from(data, 'base64');

      let total = 0;
      const sampleCount = buffer.length / 2;

      for (let i = 0; i < buffer.length - 1; i += 2) {
        let sample = buffer[i] | (buffer[i + 1] << 8);

        // 16 bit signed conversion
        if (sample > 32767) {
          sample -= 65536;
        }

        total += Math.abs(sample);
      }

      const amplitude = total / sampleCount;

      return amplitude;

    } catch (error) {
      console.log('Audio Processing Error:', error);
      return 0;
    }
  }
}

export default new AudioProcessorService();