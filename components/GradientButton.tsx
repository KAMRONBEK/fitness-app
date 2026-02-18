import { Colors } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'accent' | 'outline';
  size?: 'normal' | 'large';
}

export function GradientButton({
  title,
  onPress,
  loading = false,
  variant = 'primary',
  size = 'normal',
}: GradientButtonProps) {
  if (variant === 'outline') {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={loading}
        style={[styles.outlineButton, size === 'large' && styles.large]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.primary} />
        ) : (
          <Text style={styles.outlineText}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  }

  const gradientColors =
    variant === 'accent' ? Colors.gradientAccent : Colors.gradientPrimary;

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} disabled={loading}>
      <LinearGradient
        colors={[...gradientColors]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradient, size === 'large' && styles.large]}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={[styles.text, size === 'large' && styles.largeText]}>{title}</Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  large: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  largeText: {
    fontSize: 17,
  },
  outlineButton: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  outlineText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
