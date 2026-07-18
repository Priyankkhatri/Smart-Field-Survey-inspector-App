import { View, Text, StyleSheet } from 'react-native';

export default function HistoryScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.text}>History - coming in Module 8</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f8ef',
  },
  text: {
    fontSize: 16,
    color: '#14532d',
  },
});
