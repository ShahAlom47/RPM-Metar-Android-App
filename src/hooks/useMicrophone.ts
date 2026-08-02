import { useState, useRef } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

import audioService from '../services/audio.service';
import audioProcessorService from '../services/audioProcessor.service';
import rpmService from '../services/rpm.service';

const useMicrophone = () => {
  // ==========================================
  // UI States
  // ==========================================

  const [isRunning, setIsRunning] = useState(false);
  const [rpm, setRPM] = useState(0);
  const [amplitude, setAmplitude] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const [threshold, setThreshold] = useState(
    rpmService.getThreshold(),
  );
  const [debounce, setDebounce] = useState(
    rpmService.getDebounce(),
  );

  // ==========================================
  // Timer Reference
  // ==========================================

  const rpmTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  // ==========================================
  // Request Microphone Permission
  // ==========================================

  const requestPermission = async () => {
    if (Platform.OS !== 'android') return true;

    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      {
        title: 'Microphone Permission',
        message: 'RPM Meter needs microphone access to detect RPM.',
        buttonPositive: 'Allow',
        buttonNegative: 'Cancel',
      },
    );

    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  // ==========================================
  // Start Listening
  // ==========================================

  const start = async () => {
    const hasPermission = await requestPermission();

    if (!hasPermission) {
      console.log('Microphone Permission Denied');
      return;
    }

    // Reset Previous Values
    rpmService.reset();

    setRPM(0);
    setAmplitude(0);
    setPulseCount(0);

    // Initialize Microphone
    audioService.init();

    // Receive Audio Data
    audioService.onData((data) => {
      const amp = audioProcessorService.processAudio(data);

      setAmplitude(amp);

      rpmService.detect(amp);

      setPulseCount(rpmService.getPulseCount());
    });

    // Start Microphone
    audioService.start();

    // Update RPM Every Second
    rpmTimer.current = setInterval(() => {
      const currentRPM = rpmService.calculateRPM();

      setRPM(currentRPM);

      // pulseCount reset হওয়ার পরে UI update
      setPulseCount(rpmService.getPulseCount());

      console.log('RPM:', currentRPM);
    }, 1000);

    console.log('Microphone Started');

    setIsRunning(true);
  };

  // ==========================================
  // Stop Listening
  // ==========================================

  const stop = () => {
    if (rpmTimer.current) {
      clearInterval(rpmTimer.current);
      rpmTimer.current = null;
    }

    audioService.stop();

    rpmService.reset();

    setRPM(0);
    setAmplitude(0);
    setPulseCount(0);

    console.log('Microphone Stopped');

    setIsRunning(false);
  };

  // ==========================================
  // Threshold Controls
  // ==========================================

  const increaseThreshold = () => {
    const value = threshold + 5;

    rpmService.setThreshold(value);

    setThreshold(value);
  };

  const decreaseThreshold = () => {
    const value = Math.max(0, threshold - 5);

    rpmService.setThreshold(value);

    setThreshold(value);
  };

  // ==========================================
  // Debounce Controls
  // ==========================================

  const increaseDebounce = () => {
    const value = debounce + 10;

    rpmService.setDebounce(value);

    setDebounce(value);
  };

  const decreaseDebounce = () => {
    const value = Math.max(0, debounce - 10);

    rpmService.setDebounce(value);

    setDebounce(value);
  };

  // ==========================================
  // Reset
  // ==========================================

  const reset = () => {
    rpmService.reset();

    setRPM(0);
    setAmplitude(0);
    setPulseCount(0);
  };

  // ==========================================
  // Export
  // ==========================================

  return {
    isRunning,

    rpm,
    amplitude,
    pulseCount,

    threshold,
    debounce,

    start,
    stop,
    reset,

    increaseThreshold,
    decreaseThreshold,

    increaseDebounce,
    decreaseDebounce,
  };
};

export default useMicrophone;