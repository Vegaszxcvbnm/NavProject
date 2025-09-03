import React from 'react';
import { StyleSheet, TouchableOpacity, View, Image } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const handleBackToLogin = () => {
    router.push('/login');
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../assets/images/react-logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        
        <ThemedText type="title" style={styles.welcomeText}>
          Welcome, Margod Ferrer!
        </ThemedText>
        
        <ThemedText type="subtitle" style={styles.subText}>
          You have successfully logged in.
        </ThemedText>
        
        <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
          <ThemedText style={styles.backButtonText}>Back to Login</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
  },
  logoContainer: {
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
  },
  welcomeText: {
    textAlign: 'center',
    marginBottom: 20,
  },
  subText: {
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
  },
  backButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
