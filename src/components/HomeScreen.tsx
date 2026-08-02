
import { SafeAreaView, StatusBar } from 'react-native';
import { styles } from '../styles/home.styles';
import ControlButton from './ControlButton';
import RPMDisplay from './RPMDisplay';
import useMicrophone from '../hooks/useMicrophone';

const HomeScreen = () => {
const { isRunning, start, stop } = useMicrophone();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

    <RPMDisplay
  rpm={0}
  isRunning={isRunning}
/>
    <ControlButton
  isRunning={isRunning}
 onPress={isRunning ? stop : start}
/>
    </SafeAreaView>
  );
};

export default HomeScreen;