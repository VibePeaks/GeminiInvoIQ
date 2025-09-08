import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SoWDetailScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SoW Details</Text>
      {/* TODO: Implement SoW details */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
});

export default SoWDetailScreen;
