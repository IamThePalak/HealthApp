import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

type HealthRecord = {
  id: string;
  date: string;
  description: string;
};

const sampleRecords: HealthRecord[] = [
  { id: '1', date: '2025-09-01', description: 'Annual physical checkup' },
  { id: '2', date: '2025-07-15', description: 'Blood pressure monitoring' },
  { id: '3', date: '2025-05-20', description: 'Vaccination record' },
];

export default function HealthRecords() {
  const router = useRouter();

  const renderItem = ({ item }: { item: HealthRecord }) => (
    <View style={styles.recordItem}>
      <Text style={styles.recordDate}>{item.date}</Text>
      <Text style={styles.recordDesc}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Health Records</Text>

      <FlatList
        data={sampleRecords}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <Text style={styles.backBtnText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9fb',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2678a3',
    marginBottom: 20,
    textAlign: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  recordItem: {
    backgroundColor: '#72d1c6',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#17403a',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  recordDate: {
    fontWeight: '700',
    fontSize: 16,
    color: '#17403a',
  },
  recordDesc: {
    marginTop: 4,
    fontSize: 14,
    color: '#17403a',
  },
  backBtn: {
    marginTop: 'auto',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: '#2678a3',
    alignItems: 'center',
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
