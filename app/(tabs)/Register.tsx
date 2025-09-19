import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated
} from 'react-native';
import { useRouter } from 'expo-router';

const ROLES = [
  { label: 'Pharma Owner', key: 'pharma_owner', emoji: '🛡️' },
  { label: 'Doctor', key: 'doctor', emoji: '👨‍⚕️' },
  { label: 'Patient', key: 'patient', emoji: '🧑‍💼' }
];

export default function Register() {
  const router = useRouter();
  const [role, setRole] = useState<'pharma_owner' | 'doctor' | 'patient' | ''>('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const validInput = role && email && password && confirm;

  const handleRegister = () => {
    if (!role || !email || !password || !confirm) {
      Alert.alert('Missing Fields', 'Select a role and fill out all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Mismatch', 'Passwords do not match.');
      return;
    }
    Alert.alert('Success', `Registered as ${role.charAt(0).toUpperCase() + role.slice(1)}!`);
    if (role === 'pharma_owner') router.replace('/PharmaOwnerDashboard');
    else if (role === 'doctor') router.replace('/DoctorDashboard');
    else router.replace('/Dashboard');
  };

  return (
    <KeyboardAvoidingView
      style={styles.bg}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        {/* Logo/header */}
        <View style={styles.logoBox}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🩺</Text>
          </View>
          <Text style={styles.brandName}>Telemedicine</Text>
        </View>
        {/* Card */}
        <Animated.View style={styles.card}>
          <Text style={styles.title}>Sign Up</Text>
          <Text style={styles.subtitle}>Create your secure account</Text>

          <View style={styles.segmented}>
            {ROLES.map((r, idx) => (
              <TouchableOpacity
                key={r.key}
                style={[
                  styles.segmentButton,
                  role === r.key && styles.segmentActive,
                  idx === 0 && styles.segmentFirst,
                  idx === ROLES.length - 1 && styles.segmentLast
                ]}
                onPress={() => setRole(r.key as 'pharma_owner' | 'doctor' | 'patient')}
                accessibilityLabel={`Select ${r.label} role`}
                accessibilityRole="button"
                activeOpacity={0.88}
              >
                <Text
                  style={[
                    styles.segmentEmoji,
                    role === r.key && styles.segmentEmojiActive
                  ]}
                >
                  {r.emoji}
                </Text>
                <Text
                  style={[
                    styles.segmentText,
                    role === r.key && styles.segmentTextActive
                  ]}
                >
                  {r.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            accessibilityLabel="Email input"
            placeholderTextColor="#b0b9c7"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            secureTextEntry
            accessibilityLabel="Password input"
            placeholderTextColor="#b0b9c7"
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            value={confirm}
            onChangeText={setConfirm}
            autoCapitalize="none"
            secureTextEntry
            accessibilityLabel="Confirm password input"
            placeholderTextColor="#b0b9c7"
          />

          <TouchableOpacity
            style={[styles.primaryBtn, !validInput && styles.disabledBtn]}
            onPress={handleRegister}
            disabled={!validInput}
            activeOpacity={0.87}
          >
            <Text style={styles.primaryBtnText}>Register</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.replace('/Login')}>
            <Text style={styles.linkText}>
              Already have an account? <Text style={styles.uline}>Login</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#e6eefc' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 22 },
  logoBox: { alignItems: 'center', marginBottom: 18 },
  logoCircle: {
    backgroundColor: '#2678a3',
    height: 62,
    width: 62,
    borderRadius: 31,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 9,
    shadowColor: '#2678a3',
    shadowOpacity: 0.15,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  logoEmoji: { fontSize: 29, color: '#fff' },
  brandName: {
    fontWeight: '900',
    color: '#2678a3',
    fontSize: 21,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#fff',
    width: '98%',
    borderRadius: 18,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#2678a3',
    shadowOpacity: 0.09,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#17403a', marginBottom: 6 },
  subtitle: { color: '#6d93af', fontSize: 15, marginBottom: 13 },
  segmented: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f0f6fb',
    borderRadius: 14,
    padding: 4,
    marginBottom: 19,
    marginTop: 1,
    gap: 0,
    width: '100%',
    shadowColor: '#9ed3ff',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 }
  },
  segmentButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 11,
    marginHorizontal: 2,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    gap: 4
  },
  segmentActive: {
    backgroundColor: '#2678a3',
    shadowColor: '#2678a3',
    shadowOpacity: 0.11,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 2 }
  },
  segmentFirst: {
    marginLeft: 0
  },
  segmentLast: {
    marginRight: 0
  },
  segmentEmoji: {
    fontSize: 16,
    marginRight: 4,
    color: '#2678a3'
  },
  segmentEmojiActive: {
    color: '#fff'
  },
  segmentText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2678a3',
  },
  segmentTextActive: {
    color: '#fff',
  },
  input: {
    width: '100%',
    borderWidth: 1.1,
    borderColor: '#76b3df',
    backgroundColor: '#f6fafd',
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 11,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: '#17403a',
    shadowColor: '#b5d7ec',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 }
  },
  primaryBtn: {
    backgroundColor: '#2678a3',
    borderRadius: 14,
    paddingVertical: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 6,
    elevation: 2,
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.35,
  },
  linkText: {
    color: '#2678a3',
    fontWeight: '700',
    marginTop: 3,
    fontSize: 14,
    textAlign: 'center',
  },
  uline: { textDecorationLine: 'underline' },
  disabledBtn: { backgroundColor: '#b2c4d2' },
});
