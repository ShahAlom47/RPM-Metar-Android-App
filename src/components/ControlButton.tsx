import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from '../styles/home.styles';

type ControlButtonProps = {
  isRunning: boolean;
  onPress: () => void;
};

const ControlButton = ({
  isRunning,
  onPress,
}: ControlButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}>
      <Text style={styles.buttonText}>
        {isRunning ? 'STOP' : 'START'}
      </Text>
    </TouchableOpacity>
  );
};

export default ControlButton;