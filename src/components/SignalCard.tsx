import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SignalCardProps {
  title: string;
  value: string | number;
  unit?: string;
}

const SignalCard: React.FC<SignalCardProps> = ({ title, value, unit = '' }) => {
  return (
    <View style={styles.card}>
      {/* ==============================
          Card Title
      ============================== */}
      <Text style={styles.title}>{title}</Text>

      {/* ==============================
          Card Value
      ============================== */}
      <View style={styles.valueContainer}>
        <Text style={styles.value}>{value}</Text>

        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
    </View>
  );
};

export default SignalCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',

    borderRadius: 12,

    padding: 18,

    marginBottom: 15,

    elevation: 3,
  },

  title: {
    fontSize: 16,

    fontWeight: '600',

    color: '#666',

    marginBottom: 10,
  },

  valueContainer: {
    flexDirection: 'row',

    alignItems: 'flex-end',
  },

  value: {
    fontSize: 34,

    fontWeight: 'bold',

    color: '#111',
  },

  unit: {
    fontSize: 18,

    marginLeft: 8,

    marginBottom: 4,

    color: '#777',
  },
});
