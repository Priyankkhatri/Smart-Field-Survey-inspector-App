import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import AppHeader from '../../components/AppHeader';

const priorities = ['Low', 'Medium', 'High'];

export default function NewSurveyScreen() {
  const [siteName, setSiteName] = useState('');
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [date, setDate] = useState('');

  const handleSubmit = () => {
    if (!siteName.trim() || !clientName.trim() || !date.trim()) {
      Alert.alert('Missing Fields', 'Site Name, Client Name and Date are required.');
      return;
    }

    Alert.alert('Survey Saved', `Site: ${siteName}\nClient: ${clientName}\nPriority: ${priority}`);

    setSiteName('');
    setClientName('');
    setDescription('');
    setPriority('Medium');
    setDate('');
  };

  return (
    <View style={styles.page}>
      <AppHeader title="New Survey" subtitle="Fill in the site details" />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Site Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Warehouse A"
          placeholderTextColor="#94a3b8"
          value={siteName}
          onChangeText={setSiteName}
        />

        <Text style={styles.label}>Client Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. ABC Pvt Ltd"
          placeholderTextColor="#94a3b8"
          value={clientName}
          onChangeText={setClientName}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Short notes about the survey"
          placeholderTextColor="#94a3b8"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {priorities.map((item) => (
            <Pressable
              key={item}
              style={[styles.priorityChip, priority === item && styles.priorityChipActive]}
              onPress={() => setPriority(item)}>
              <Text
                style={[styles.priorityText, priority === item && styles.priorityTextActive]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Date *</Text>
        <TextInput
          style={styles.input}
          placeholder="DD-MM-YYYY"
          placeholderTextColor="#94a3b8"
          value={date}
          onChangeText={setDate}
        />

        <Pressable style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Survey</Text>
        </Pressable>
      </ScrollView>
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
    paddingBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#14532d',
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d7e5d1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0f172a',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityChip: {
    borderWidth: 1,
    borderColor: '#d7e5d1',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  priorityChipActive: {
    backgroundColor: '#14532d',
    borderColor: '#14532d',
  },
  priorityText: {
    color: '#334155',
    fontWeight: '600',
  },
  priorityTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    marginTop: 24,
    backgroundColor: '#b45309',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
