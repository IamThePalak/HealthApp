import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';

// Separate component for Inventory Item
function InventoryItem({ item, onUpdateStock }) {
  const [newStock, setNewStock] = useState('');

  // Determine stock status
  let stockStatus = 'Available';
  let stockColor = '#2678a3';
  if (item.stock === 0) {
    stockStatus = 'Out of Stock';
    stockColor = '#d9534f';
  } else if (item.stock < 20) {
    stockStatus = 'Low Stock';
    stockColor = '#f0ad4e';
  }

  const handleStockUpdate = () => {
    const stockVal = parseInt(newStock);
    if (isNaN(stockVal) || stockVal < 0) {
      Alert.alert('Invalid Input', 'Please enter a valid non-negative number.');
      return;
    }
    onUpdateStock(item.id, stockVal);
    setNewStock('');
    Alert.alert('Stock Updated', `${item.name} stock updated to ${stockVal}`);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={{ color: stockColor, fontWeight: '700' }}>{stockStatus}</Text>
      <Text>Stock: {item.stock}</Text>
      <Text>Expiry: {item.expiry}</Text>
      <Text>Price: ₹{item.price}</Text>

      <View style={styles.updateStockRow}>
        <TextInput
          style={styles.stockInput}
          keyboardType="numeric"
          placeholder="Update stock"
          value={newStock}
          onChangeText={setNewStock}
          accessibilityLabel={`Update stock for ${item.name}`}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.btnPrimary} onPress={handleStockUpdate}>
          <Text style={styles.btnText}>Update</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function PharmaOwnerDashboard() {
  const [inventory, setInventory] = useState([
    { id: '1', name: 'Paracetamol', stock: 120, expiry: '2026-04-30', price: 25 },
    { id: '2', name: 'Amoxicillin', stock: 10, expiry: '2025-12-15', price: 40 },
    { id: '3', name: 'Ibuprofen', stock: 0, expiry: '2025-08-10', price: 30 },
  ]);
  const [orders, setOrders] = useState([
    { id: '101', customer: 'Dr. Rao', status: 'Pending', medicine: 'Paracetamol' },
    { id: '102', customer: 'Patient A', status: 'Shipped', medicine: 'Amoxicillin' },
  ]);
  const [selectedTab, setSelectedTab] = useState<'Inventory' | 'Orders' | 'Analytics' | 'Suppliers' | 'Support'>('Inventory');

  // Handler for updating stock in inventory
  const handleUpdateStock = (id, newStock) => {
    setInventory((prev) =>
      prev.map((med) => (med.id === id ? { ...med, stock: newStock } : med))
    );
  };

  const renderOrderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Order #{item.id}</Text>
      <Text>Customer: {item.customer}</Text>
      <Text>Medicine: {item.medicine}</Text>
      <Text>Status: {item.status}</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Update', `Update status for order #${item.id}`)}>
        <Text style={styles.btnText}>Update Status</Text>
      </TouchableOpacity>
    </View>
  );

  const AnalyticsView = () => (
    <View style={[styles.card, { alignItems: 'center', justifyContent: 'center', height: 200 }]}>
      <Text style={{ fontSize: 16, fontWeight: '700' }}>Sales & Revenue Analytics</Text>
      <Text style={{ marginTop: 12, color: '#555' }}>[Chart Placeholder]</Text>
    </View>
  );

  const SuppliersView = () => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Suppliers</Text>
      <Text>Manage supplier contacts, purchase orders, procurement.</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Add Supplier', 'Add supplier functionality')}>
        <Text style={styles.btnText}>Add Supplier</Text>
      </TouchableOpacity>
    </View>
  );

  const SupportView = () => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>Customer Support</Text>
      <Text>View & respond to queries from doctors, patients.</Text>
      <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Support', 'Open support interface')}>
        <Text style={styles.btnText}>Open Chat</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Pharma Owner Dashboard</Text>

      <View style={styles.tabs}>
        {['Inventory', 'Orders', 'Analytics', 'Suppliers', 'Support'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabBtn, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={selectedTab === tab ? styles.tabTextActive : styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        {selectedTab === 'Inventory' && (
          <>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => Alert.alert('Add Medicine', 'Add medicine functionality')}>
              <Text style={styles.btnText}>Add Medicine</Text>
            </TouchableOpacity>
            <FlatList
              data={inventory}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <InventoryItem item={item} onUpdateStock={handleUpdateStock} />}
              contentContainerStyle={{ paddingBottom: 100 }}
            />
          </>
        )}

        {selectedTab === 'Orders' && (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={renderOrderItem}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}

        {selectedTab === 'Analytics' && <AnalyticsView />}

        {selectedTab === 'Suppliers' && <SuppliersView />}

        {selectedTab === 'Support' && <SupportView />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#f0f4f9' },
  header: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    color: '#2678a3',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#dbe9f7',
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: 10,
  },
  tabBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  tabActive: {
    backgroundColor: '#2678a3',
  },
  tabText: { color: '#2678a3', fontWeight: '700' },
  tabTextActive: { color: '#fff', fontWeight: '700' },
  content: {
    flex: 1,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#2678a3',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  itemTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#17403a',
    marginBottom: 4,
  },
  btnPrimary: {
    backgroundColor: '#2678a3',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginVertical: 8,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
  },
  updateStockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  stockInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#2678a3',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#e6f0fb',
    color: '#17403a',
  },
});
