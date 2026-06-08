import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import CustomInput from '../../shared/CustomInput';
import CustomButton from '../../shared/CustomButton';
import { COLORS, SIZES } from '../../core/constants';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Form Validation Logic
  const handleLogin = () => {
    let validationErrors = {};
    const emailRegex = /\S+@\S+\.\S+/;

    if (!email) {
      validationErrors.email = 'Email field cannot be empty.';
    } else if (!emailRegex.test(email)) {
      validationErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      validationErrors.password = 'Password field cannot be empty.';
    } else if (password.length < 6) {
      validationErrors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Clear previous errors and kick off loading state
    setErrors({});
    setIsLoading(true);

    // Simulate an API Authentic Network Request
    setTimeout(() => {
      setIsLoading(false);
      navigation.replace('Home'); // Route into the app dashboard[cite: 1]
    }, 2000);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to manage your internship tracks</Text>
        </View>

        <View style={styles.formContainer}>
          <CustomInput
            label="Email Address"
            placeholder="e.g. intern@weintern.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address" // Keyboard type hint[cite: 1]
            error={errors.email}
          />

          <CustomInput
            label="Password"
            placeholder="Enter your security password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true} // Triggers show/hide toggle inside component[cite: 1]
            error={errors.password}
          />

          <CustomButton
            title="Sign In"
            onPress={handleLogin}
            isLoading={isLoading} // Triggers loading state wheel[cite: 1]
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: SIZES.padding,
  },
  headerContainer: {
    marginBottom: SIZES.margin * 2,
    alignItems: 'center',
  },
  title: {
    fontSize: SIZES.fontLarge + 4,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: SIZES.fontMedium,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
});