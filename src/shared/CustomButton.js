import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react';
import { COLORS, SIZES } from '../core/constants';

export default function CustomButton({ 
  title, 
  onPress, 
  isLoading = false, 
  variant = 'primary', 
  disabled = false 
}) {
  const isPrimary = variant === 'primary';
  
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isPrimary ? styles.btnPrimary : styles.btnSecondary,
        (disabled || isLoading) && styles.btnDisabled
      ]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        // Task 1B & Task 3: Interactive loading state
        <ActivityIndicator color={isPrimary ? '#FFF' : COLORS.primary} />
      ) : (
        <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textSecondary]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 50,
    borderRadius: SIZES.radius,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SIZES.margin / 2,
    flexDirection: 'row',
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
  },
  btnSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: SIZES.fontMedium,
    fontWeight: '700',
  },
  textPrimary: {
    color: '#FFFFFF',
  },
  textSecondary: {
    color: COLORS.textPrimary,
  },
});