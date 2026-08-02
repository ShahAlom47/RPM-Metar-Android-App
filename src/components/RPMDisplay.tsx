import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles/home.styles';

type RPMDisplayProps = {
  rpm: number;
  isRunning: boolean;
};

const RPMDisplay = ({ rpm, isRunning }: RPMDisplayProps) => {
  return (
    <View style={styles.displayContainer}>
      <Text style={styles.title}>RPM Meter</Text>

      <Text style={styles.rpm}>{rpm} RPM</Text>

      <Text style={styles.status}>
        {isRunning ? 'Listening...' : 'Waiting for Signal'}
      </Text>
    </View>
  );
};

export default RPMDisplay;