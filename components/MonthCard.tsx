import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { Month } from '@/src/types';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MonthCardProps {
  month: Month;
  isCurrent: boolean;
  isUnlocked: boolean;
  onPress: () => void;
  localizedName: string;
}

export function MonthCard({ month, isCurrent, isUnlocked, onPress, localizedName }: MonthCardProps) {
  const { t } = useI18n();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.container}
    >
      <LinearGradient
        colors={
          isCurrent
            ? [Colors.gradientCard[0], Colors.gradientCard[1]]
            : ['rgba(30,30,42,0.6)', 'rgba(19,19,26,0.8)']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {isCurrent && <View style={styles.currentBadge}>
          <Text style={styles.currentBadgeText}>{t('current')}</Text>
        </View>}

        <View style={styles.header}>
          <View style={styles.monthInfo}>
            <Text style={styles.monthName}>{localizedName}</Text>
            <Text style={styles.yearText}>{month.year}</Text>
          </View>
          <View style={[styles.statusBadge, isUnlocked ? styles.unlockedBadge : styles.lockedBadge]}>
            <FontAwesome
              name={isUnlocked ? 'unlock' : 'lock'}
              size={11}
              color={isUnlocked ? Colors.unlocked : Colors.locked}
            />
            <Text style={[styles.statusText, isUnlocked ? styles.unlockedText : styles.lockedText]}>
              {isUnlocked ? t('unlocked') : t('locked')}
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.videoCount}>
            <FontAwesome name="play-circle" size={14} color={Colors.textSecondary} />
            <Text style={styles.videoCountText}>{month.videos.length} {t('workouts')}</Text>
          </View>
          <FontAwesome name="chevron-right" size={14} color={Colors.textMuted} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  gradient: {
    padding: 20,
  },
  currentBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary + '40',
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primaryLight,
    letterSpacing: 1.2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  monthInfo: {
    flex: 1,
  },
  monthName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: 0.3,
  },
  yearText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 4,
  },
  unlockedBadge: {
    backgroundColor: Colors.unlocked + '15',
  },
  lockedBadge: {
    backgroundColor: Colors.locked + '15',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  unlockedText: {
    color: Colors.unlocked,
  },
  lockedText: {
    color: Colors.locked,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  videoCountText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
