import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SIZES } from '../../core/constants';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    // Task 1A: Auto-navigation to Login Screen after 3 seconds delay
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* App Logo displayed prominently */}
        <Text style={styles.logoIcon}>🎓</Text>
        {/* Welcome Text with branding */}
        <Text style={styles.brandingText}>WeIntern</Text>
        <Text style={styles.subText}>Pvt Ltd</Text>
      </View>
      
      {/* Loading Animation (progress spinner) */}
      <ActivityIndicator size="large" color={COLORS.secondary} style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoIcon: {
    fontSize: 80,
    marginBottom: 10,
  },
  brandingText: {
    fontSize: SIZES.fontLarge + 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  subText: {
    fontSize: SIZES.fontMedium,
    color: COLORS.accent,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginTop: 4,
  },
  loader: {
    position: 'absolute',
    bottom: 60,
  },
});