import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function ConsultDoc() {
  const router = useRouter();

  return (
    <ScrollView 
      contentContainerStyle={styles.container} 
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Consult a Doctor</Text>

      {/* Consultation Options */}
      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => alert('Audio Consultation')}
        accessibilityRole="button"
        accessibilityLabel="Audio Consultation"
        activeOpacity={0.7}
      >
        <Text style={styles.optionText}>Audio Consultation</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => alert('Chat Consultation')}
        accessibilityRole="button"
        accessibilityLabel="Chat Consultation"
        activeOpacity={0.7}
      >
        <Text style={styles.optionText}>Chat Consultation</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => alert('Video Consultation')}
        accessibilityRole="button"
        accessibilityLabel="Video Consultation"
        activeOpacity={0.7}
      >
        <Text style={styles.optionText}>Video Consultation</Text>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel="Go back to previous screen"
        activeOpacity={0.7}
      >
        <Text style={styles.backBtnText}>Go Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#f9f9fb',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#17403a',
    marginBottom: 32,
    textAlign: 'center',
  },
  optionButton: {
    width: '100%',
    backgroundColor: '#72d1c6',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#17403a',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    marginVertical: 8,
  },
  optionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#17403a',
    letterSpacing: 0.5,
  },
  backBtn: {
    width: '100%',
    marginTop: 40,
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#2678a3',
    alignItems: 'center',
    backgroundColor: '#e1f0f4',
  },
  backBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2678a3',
  },
});

