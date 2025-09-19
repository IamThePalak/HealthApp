import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  Switch,
} from 'react-native';

export default function DoctorDashboard() {
  const todayDate = new Date().toISOString().split('T')[0];

  // Availability state
  const [isAvailableToday, setIsAvailableToday] = useState(true);

  const toggleAvailability = () => {
    setIsAvailableToday((prev) => {
      const newStatus = !prev;
      Alert.alert('Availability Updated', `You are now ${newStatus ? 'available' : 'unavailable'} today.`);
      // TODO: Sync this status with backend or state management to show on patient dashboard
      return newStatus;
    });
  };

  const [selectedTab, setSelectedTab] = useState<'Patients' | 'Appointments' | 'Consultations' | 'Prescriptions' | 'Analytics'>('Patients');

  const [patients, setPatients] = useState([
    { id: 'p1', name: 'Anita Sharma', age: 29, condition: 'Diabetes', lastVisit: '2025-09-15' },
    { id: 'p2', name: 'Rajiv Singh', age: 45, condition: 'Hypertension', lastVisit: '2025-08-28' },
  ]);

  const [appointments, setAppointments] = useState([
    { id: 'a1', patient: 'Anita Sharma', date: '2025-09-19', time: '10:00 AM', status: 'Confirmed' },
    { id: 'a2', patient: 'Rajiv Singh', date: '2025-09-19', time: '02:30 PM', status: 'Pending' },
    { id: 'a3', patient: 'Deepa Kaur', date: '2025-09-21', time: '11:00 AM', status: 'Confirmed' },
  ]);

  // Filter appointments for today
  const todaysAppointments = appointments.filter(app => app.date === todayDate);

  const PatientItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>{item.name}, {item.age}</Text>
      <Text>Condition: {item.condition}</Text>
      <Text>Last Visit: {item.lastVisit}</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Patient Profile', `View details for ${item.name}`)}>
        <Text style={styles.btnText}>View Profile</Text>
      </TouchableOpacity>
    </View>
  );

  const AppointmentItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Appointment with {item.patient}</Text>
      <Text>Date: {item.date}</Text>
      <Text>Time: {item.time}</Text>
      <Text>Status: {item.status}</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Manage Appointment', `Manage appointment for ${item.patient}`)}>
        <Text style={styles.btnText}>Manage</Text>
      </TouchableOpacity>
    </View>
  );

  const ConsultationsView = () => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Teleconsultation Interface</Text>
      <Text>Start or join video/audio calls with patients here.</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Consultation', 'Start Consultation')}>
        <Text style={styles.btnText}>Start Consultation</Text>
      </TouchableOpacity>
    </View>
  );

  const PrescriptionsView = () => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Manage Prescriptions</Text>
      <Text>Create, edit, and send digital prescriptions.</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Prescriptions', 'Open prescription manager')}>
        <Text style={styles.btnText}>Open</Text>
      </TouchableOpacity>
    </View>
  );

  const AnalyticsView = () => (
    <View style={[styles.card, { alignItems: 'center', justifyContent: 'center', height: 200 }]}>
      <Text style={{ fontSize: 16, fontWeight: '700' }}>Consultation & Patient Analytics</Text>
      <Text style={{ marginTop: 12, color: '#555' }}>[Chart Placeholder]</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Doctor Dashboard</Text>
        <View style={styles.availabilityContainer}>
          <Text style={{ color: isAvailableToday ? '#2a6f97' : '#d9534f', fontWeight: '700', marginRight: 10 }}>
            {isAvailableToday ? 'Available Today' : 'Unavailable Today'}
          </Text>
          <Switch
            value={isAvailableToday}
            onValueChange={toggleAvailability}
            thumbColor={isAvailableToday ? '#2a6f97' : '#d9534f'}
            trackColor={{ false: '#f0a3a3', true: '#92d1ff' }}
          />
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabs}>
        {['Patients', 'Appointments', 'Consultations', 'Prescriptions', 'Analytics'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabBtn, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={selectedTab === tab ? styles.tabTextActive : styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {selectedTab === 'Patients' && (
          <FlatList
            data={patients}
            keyExtractor={(item) => item.id}
            renderItem={PatientItem}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}

        {selectedTab === 'Appointments' && (
          <>
            <View style={styles.todaySection}>
              <Text style={styles.todayTitle}>Today's Schedule ({todaysAppointments.length})</Text>
              {todaysAppointments.length === 0 ? (
                <Text style={styles.noItemsText}>No appointments today</Text>
              ) : (
                todaysAppointments.map((app) => (
                  <View key={app.id} style={styles.todayItem}>
                    <Text style={styles.todayItemText}>{app.time} - {app.patient} ({app.status})</Text>
                  </View>
                ))
              )}
            </View>

            <FlatList
              data={appointments}
              keyExtractor={(item) => item.id}
              renderItem={AppointmentItem}
              contentContainerStyle={{ paddingBottom: 100 }}
            />
          </>
        )}

        {selectedTab === 'Consultations' && <ConsultationsView />}

        {selectedTab === 'Prescriptions' && <PrescriptionsView />}

        {selectedTab === 'Analytics' && <AnalyticsView />}
      </ScrollView>
    </View>
  );
}



const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#f9fafc' },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2a6f97',
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#d7e6f0',
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: 10,
  },
  tabBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  tabActive: {
    backgroundColor: '#2a6f97',
  },
  tabText: { color: '#2a6f97', fontWeight: '700' },
  tabTextActive: { color: '#fff', fontWeight: '700' },
  content: {
    flex: 1,
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#2a6f97',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  itemTitle: {
    fontWeight: '800',
    fontSize: 18,
    color: '#17403a',
    marginBottom: 6,
  },
  btnPrimary: {
    backgroundColor: '#2a6f97',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginTop: 12,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  todaySection: {
    backgroundColor: '#e1f0ff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },
  todayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a4a7a',
    marginBottom: 8,
  },
  todayItem: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#aad0ff',
  },
  todayItemText: {
    fontSize: 16,
    color: '#2a6f97',
  },
  noItemsText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#777',
  },
});
