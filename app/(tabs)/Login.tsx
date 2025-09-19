import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validInput = email.length > 0 && password.length > 0;

  const handleLogin = () => {
    if (email.toLowerCase().trim() === 'user@example.com' && password === 'password') {
      router.replace('/Dashboard');
    } else {
      Alert.alert(
        'Login Failed',
        'Please enter correct email and password.\nDemo: user@example.com | password'
      );
    }
  };

  return (
    <KeyboardAvoidingView style={styles.bg} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        {/* LOGO */}
        <View style={styles.logoBox}>
          {/* To use a real logo, replace emoji below with: 
              <Image source={require('@/assets/telemedicine-logo.png')} style={styles.logoImg} /> 
          */}
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🩺</Text>
          </View>
          <Text style={styles.brandName}>Telemedicine</Text>
        </View>

        {/* CARD FORM */}
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>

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

          <TouchableOpacity
            style={[styles.primaryBtn, !validInput && styles.disabledBtn]}
            onPress={handleLogin}
            disabled={!validInput}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/Register')}>
            <Text style={styles.linkText}>
              Don&apos;t have an account?{' '}
              <Text style={styles.uline}>Register</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#e6eefc' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 22 },
  logoBox: { alignItems: 'center', marginBottom: 17 },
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
  // Uncomment if using real image:
  // logoImg: { width: 48, height: 48, resizeMode: 'contain' },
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
    paddingHorizontal: 23,
    alignItems: 'center',
    shadowColor: '#2678a3',
    shadowOpacity: 0.09,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#17403a', marginBottom: 7 },
  subtitle: { color: '#6d93af', fontSize: 15, marginBottom: 17 },
  input: {
    width: '100%',
    borderWidth: 1.1,
    borderColor: '#76b3df',
    backgroundColor: '#f6fafd',
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 11,
    paddingHorizontal: 15,
    paddingVertical: 10,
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
    marginTop: 8,
    elevation: 2,
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.4,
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
