import { View, Text, StyleSheet } from 'react-native';
import AppHeader from '../../components/AppHeader';

export default function DashboardScreen() {
  const studentName = 'Priyank Khatri';
  const studentId = 'CS-2024-101';
  const course = 'React Native Mini Project';
  const todaySurveyCount = 3;

  return (
    <View style={styles.page}>
      <AppHeader title="Smart Field Survey" subtitle="Field inspection made easy" />

      <View style={styles.content}>
        <Text style={styles.welcomeText}>Welcome back,</Text>
        <Text style={styles.nameText}>{studentName}</Text>

        {/* Student Details Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student Details</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{studentName}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Student ID</Text>
            <Text style={styles.value}>{studentId}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Course</Text>
            <Text style={styles.value}>{course}</Text>
          </View>
        </View>

        {/* Today's Survey Count Card */}
        <View style={styles.countCard}>
          <Text style={styles.countLabel}>Today&apos;s Survey Count</Text>
          <Text style={styles.countNumber}>{todaySurveyCount}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f4f8ef',
  },
  content: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 16,
    color: '#4b5563',
  },
  nameText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#14532d',
    marginTop: 4,
  },
  card: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d7e5d1',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#14532d',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: {
    fontSize: 14,
    color: '#64748b',
  },
  value: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '600',
  },
  countCard: {
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#b45309',
    alignItems: 'center',
  },
  countLabel: {
    fontSize: 14,
    color: '#ffedd5',
  },
  countNumber: {
    fontSize: 36,
    fontWeight: '800',
    color: '#ffffff',
    marginTop: 4,
  },
});
