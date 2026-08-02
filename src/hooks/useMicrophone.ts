import { useState, useRef } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

import audioService from '../services/audio.service';
import audioProcessorService from '../services/audioProcessor.service';
import rpmService from '../services/rpm.service';

const useMicrophone = () => {
  const [isRunning, setIsRunning] = useState(false);

  const rpmTimer = useRef<ReturnType<typeof setInterval> | null>(null);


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


  const start = async () => {
    const hasPermission = await requestPermission();

    if (!hasPermission) {
      console.log('Microphone Permission Denied');
      return;
    }


    // Initialize microphone
    audioService.init();


    // Receive audio data
    audioService.onData((data) => {
      const amplitude = audioProcessorService.processAudio(data);

      rpmService.detect(amplitude);
    });


    // Start microphone
    audioService.start();


    // Calculate RPM every 1 second
    rpmTimer.current = setInterval(() => {
      const rpm = rpmService.calculateRPM();

      console.log('RPM:', rpm);

    }, 1000);


    console.log('Microphone Started');

    setIsRunning(true);
  };


  const stop = () => {

    // Stop RPM timer
    if (rpmTimer.current) {
      clearInterval(rpmTimer.current);
      rpmTimer.current = null;
    }


    // Stop microphone
    audioService.stop();


    rpmService.reset();


    console.log('Microphone Stopped');

    setIsRunning(false);
  };


  return {
    isRunning,
    start,
    stop,
  };
};


export default useMicrophone;