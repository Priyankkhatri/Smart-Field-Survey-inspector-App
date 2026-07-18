import { ScrollView, StyleSheet, Text, View } from 'react-native';

const checklist = [
  'Project title placeholder',
  'Client or company placeholder',
  'Survey site placeholder',
  'Contact details placeholder',
  'Any extra module notes you want to add later',
];

export default function ModuleOneScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Module 1</Text>
        <Text style={styles.title}>Setup checklist</Text>
        <Text style={styles.subtitle}>
          Use this tab as a simple placeholder page for the details you will fill in later.
        </Text>
      </View>

      <View style={styles.card}>
        {checklist.map((item, index) => (
          <View key={item} style={styles.row}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>{index + 1}</Text>
            </View>
            <Text style={styles.rowText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.cardAccent}>
        <Text style={styles.accentTitle}>Ready for your details</Text>
        <Text style={styles.accentText}>
          The structure is now minimal and beginner friendly. You can replace every placeholder
          with real information whenever you are ready.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f5f7fb',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  header: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#155e75',
  },
  kicker: {
    color: '#a5f3fc',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    marginTop: 12,
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 10,
    color: '#cffafe',
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dbe4e8',
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  numberCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0f2fe',
  },
  numberText: {
    color: '#075985',
    fontWeight: '700',
  },
  rowText: {
    flex: 1,
    color: '#0f172a',
    fontSize: 15,
    lineHeight: 21,
  },
  cardAccent: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#ecfeff',
    borderWidth: 1,
    borderColor: '#a5f3fc',
    gap: 10,
  },
  accentTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
  },
  accentText: {
    color: '#334155',
    fontSize: 14,
    lineHeight: 20,
  },
});
