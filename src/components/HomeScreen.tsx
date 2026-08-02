import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';

import { styles } from '../styles/home.styles';

import useMicrophone from '../hooks/useMicrophone';

import ControlButton from './ControlButton';
import SignalCard from './SignalCard';

const HomeScreen = () => {
  const {
    isRunning,

    rpm,
    amplitude,
    pulseCount,

    threshold,
    debounce,

    start,
    stop,
  } = useMicrophone();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <SignalCard
        title="RPM"
        value={rpm}
      />

      <SignalCard
        title="Amplitude"
        value={amplitude}
      />

      <SignalCard
        title="Pulse Count"
        value={pulseCount}
      />

      <SignalCard
        title="Threshold"
        value={threshold}
      />

      <SignalCard
        title="Debounce"
        value={debounce}
        unit="ms"
      />

      <ControlButton
        isRunning={isRunning}
        onPress={isRunning ? stop : start}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;