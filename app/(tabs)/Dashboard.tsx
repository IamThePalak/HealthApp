import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  GestureResponderEvent,
} from 'react-native';
import { useRouter } from 'expo-router';

type MedicineStatus = 'available' | 'out' | '';

const ActionCard: React.FC<{
  title: string;
  description: string;
  onPress: (event: GestureResponderEvent) => void;
}> = ({ title, description, onPress }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={`Navigate to ${title}`}
    activeOpacity={0.8}
  >
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardDesc}>{description}</Text>
  </TouchableOpacity>
);

const MedicineStatusText: React.FC<{ status: MedicineStatus }> = ({ status }) => {
  if (!status) return null;
  return (
    <Text style={status === 'available' ? styles.available : styles.outOfStock}>
      {status === 'available' ? 'Available' : 'Out of Stock'}
    </Text>
  );
};

const Dashboard: React.FC = () => {
  const router = useRouter();

  const [medicineQuery, setMedicineQuery] = useState('');
  const [medicineStatus, setMedicineStatus] = useState<MedicineStatus>('');

  const handleMedicineSearch = useCallback(() => {
    const query = medicineQuery.trim().toLowerCase();
    if (query.length === 0) {
      setMedicineStatus('');
    } else if (query === 'paracetamol') {
      setMedicineStatus('available');
    } else {
      setMedicineStatus('out');
    }
  }, [medicineQuery]);

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {/* Health Awareness Banner */}
      <View style={styles.bannerBox} accessible accessibilityRole="banner">
        <Text style={styles.bannerText}>
          🌟 Remember to take short walks every hour to stay healthy!
        </Text>
      </View>

      {/* Main Quick Action Cards */}
      <View style={styles.cardRow}>
        <ActionCard
          title="Consult Doc"
          description="Audio / Chat / Voice"
          onPress={() => router.push('/ConsultDoc')}
        />
        <ActionCard
          title="My Health Records"
          description="Visits, downloads, share"
          onPress={() => router.push('/HealthRecords')}
        />
      </View>

      {/* Medicine Availability Section */}
      <View style={styles.medicineBox}>
        <Text style={styles.sectionTitle}>Medicine Availability</Text>
        <View style={styles.medicineRow}>
          <TextInput
            style={styles.input}
            placeholder="Search medicine name"
            value={medicineQuery}
            onChangeText={setMedicineQuery}
            onSubmitEditing={handleMedicineSearch}
            returnKeyType="search"
            accessible
            accessibilityLabel="Medicine search input"
          />
          <TouchableOpacity
            style={styles.searchBtn}
            onPress={handleMedicineSearch}
            accessibilityRole="button"
            accessibilityLabel="Search medicine"
            activeOpacity={0.7}
          >
            <Text style={styles.searchBtnText}>Search</Text>
          </TouchableOpacity>
        </View>
        <MedicineStatusText status={medicineStatus} />
      </View>

      {/* AI Symptom Checker */}
      <TouchableOpacity
        style={styles.systemChecker}
        onPress={() => router.push('/ai-symptom-checker')}
        accessibilityRole="button"
        accessibilityLabel="Navigate to AI Symptom Checker"
        activeOpacity={0.8}
      >
        <Text style={styles.cardTitle}>🩺 AI Symptom Checker</Text>
      </TouchableOpacity>

      {/* Useful Links & Tips */}
      <View style={styles.usefulBox} accessible accessibilityRole="contentinfo">
        <Text style={styles.sectionTitle}>Health Tips</Text>
        <Text style={styles.tipText}>• Stay hydrated</Text>
        <Text style={styles.tipText}>• Follow your medication schedule</Text>
        <Text style={styles.tipText}>• Schedule regular checkups</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 22, backgroundColor: '#f9f9fb' },
  bannerBox: {
    backgroundColor: '#d1e7dd',
    padding: 16,
    borderRadius: 12,
    marginBottom: 18,
  },
  bannerText: { color: '#256029', fontWeight: '600', fontSize: 16, textAlign: 'center' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  card: {
    flex: 0.48,
    backgroundColor: '#72d1c6',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 12,
    alignItems: 'center',
    minHeight: 110,
    shadowColor: '#17403a',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  cardTitle: { fontSize: 20, color: '#17403a', fontWeight: '700' },
  cardDesc: { fontSize: 13, color: '#eee', marginTop: 8 },
  medicineBox: { backgroundColor: '#e9f6fc', padding: 18, borderRadius: 14, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#2678a3', marginBottom: 8 },
  medicineRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  input: {
    flex: 1,
    borderColor: '#acd1e8',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  searchBtn: {
    marginLeft: 12,
    backgroundColor: '#2678a3',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    minHeight: 44,
    shadowColor: '#1d5a72',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  searchBtnText: { color: '#fff', fontWeight: '700', fontSize: 16, textAlign: 'center' },
  available: {
    color: '#218838',
    fontWeight: '600',
    fontSize: 16,
    marginTop: 6,
    textAlign: 'center',
  },
  outOfStock: {
    color: '#b92d2b',
    fontWeight: '600',
    fontSize: 16,
    marginTop: 6,
    textAlign: 'center',
  },
  systemChecker: {
    backgroundColor: '#c6e8f2',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 80,
    justifyContent: 'center',
    shadowColor: '#3b8ad9',
    shadowOpacity: 0.25,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 7,
  },
  usefulBox: { backgroundColor: '#fff', padding: 16, borderRadius: 12 },
  tipText: { color: '#42736d', fontSize: 15, marginVertical: 3 },
});

export default Dashboard;

