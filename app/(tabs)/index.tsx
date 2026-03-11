import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Platform, Pressable, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Velkommen</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Intro */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Velkommen til Little Beacon Chatbot</ThemedText>
        <ThemedText>
          Stil generelle spørgsmål eller log ind og få adgang til styring af services.
        </ThemedText>
      </ThemedView>

      {/*  Chatbot */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle"> Gå direkte til Chatbot</ThemedText>

        <Link href="/chatbot" asChild>
          <Pressable style={styles.button}>
            <ThemedText style={styles.buttonText}>Gå til Chatbot</ThemedText>
          </Pressable>
        </Link>

        <ThemedText>
          Denne knap vil navigere til chatbot-skærmen, når den oprettes.
        </ThemedText>
      </ThemedView>

      {/* STEP 3 – Login */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Login</ThemedText>

        <Link href="/login" asChild>
          <Pressable style={styles.buttonSecondary}>
            <ThemedText style={styles.buttonText}>Log ind</ThemedText>
          </Pressable>
        </Link>

        <ThemedText>Login-funktionalitet implementeres i senere sprint.</ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 12,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },

  button: {
    backgroundColor: '#1D3D47',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonSecondary: {
    backgroundColor: '#A1CEDC',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});