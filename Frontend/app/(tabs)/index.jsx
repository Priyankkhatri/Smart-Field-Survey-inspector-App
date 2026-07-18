import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const profileItems = [
  { icon: 'person-outline', label: 'Full name', value: 'Priyank Khatri' },
  { icon: 'mail-outline', label: 'Email', value: 'Add later' },
  { icon: 'call-outline', label: 'Phone', value: 'Add later' },
  { icon: 'location-outline', label: 'Location', value: 'Add later' },
];

const moduleNotes = [
  'Keep this screen simple for Module 1.',
  'Replace placeholders with your real details later.',
  'Build the rest of the project one small step at a time.',
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.badge}>Module 1</Text>
        <Text style={styles.title}>Smart Field Survey</Text>
        <Text style={styles.name}>Priyank Khatri</Text>
        <Text style={styles.subtitle}>
          Beginner-friendly starter app with placeholders for the details you will add later.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Profile details</Text>
        {profileItems.map((item) => (
          <View key={item.label} style={styles.row}>
            <View style={styles.iconWrap}>
              <Ionicons name={item.icon} size={18} color="#0f766e" />
            </View>
            <View style={styles.rowText}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Text style={styles.rowValue}>{item.value}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Module 1 notes</Text>
        {moduleNotes.map((note) => (
          <View key={note} style={styles.noteRow}>
            <View style={styles.dot} />
            <Text style={styles.noteText}>{note}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#eaf2f4',
  },
  content: {
    padding: 20,
    gap: 16,
  },
  hero: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#0f172a',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#14b8a6',
    color: '#042f2e',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  title: {
    marginTop: 16,
    color: '#cbd5e1',
    fontSize: 18,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  name: {
    marginTop: 8,
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 12,
    color: '#94a3b8',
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
  sectionTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d7f3ef',
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    color: '#475569',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  rowValue: {
    marginTop: 2,
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '600',
  },
  noteRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  dot: {
    width: 8,
    height: 8,
    marginTop: 7,
    borderRadius: 4,
    backgroundColor: '#0f766e',
  },
  noteText: {
    flex: 1,
    color: '#334155',
    fontSize: 14,
    lineHeight: 20,
  },
});
