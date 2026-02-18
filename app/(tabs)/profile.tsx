import { GradientButton } from '@/components/GradientButton';
import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { useSubscription } from '@/src/context/SubscriptionContext';
import { MONTHS } from '@/src/data/mockData';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const { purchasedMonths, resetData } = useSubscription();
  const { t, monthName, toggleLocale } = useI18n();

  const handleReset = () => {
    Alert.alert(
      t('resetTitle'),
      t('resetMessage'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('reset'),
          style: 'destructive',
          onPress: resetData,
        },
      ]
    );
  };

  const purchasedDetails = purchasedMonths
    .map((id) => MONTHS.find((m) => m.id === id))
    .filter(Boolean);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <FontAwesome name="user" size={36} color={Colors.primary} />
          </View>
          <Text style={styles.name}>{t('fitnessMember')}</Text>
          <Text style={styles.email}>demo@fitnessapp.com</Text>
        </View>

        {/* Language Switcher */}
        <View style={styles.langSection}>
          <GradientButton title={`🌐 ${t('switchLang')}`} onPress={toggleLocale} variant="outline" />
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{purchasedMonths.length}</Text>
            <Text style={styles.statLabel}>{t('monthsUnlocked')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {purchasedDetails.reduce((sum, m) => sum + (m?.videos.length ?? 0), 0)}
            </Text>
            <Text style={styles.statLabel}>{t('videosAvailable')}</Text>
          </View>
        </View>

        {/* Purchased Months */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('yourPurchases')}</Text>
          {purchasedDetails.length === 0 ? (
            <View style={styles.emptyCard}>
              <FontAwesome name="shopping-bag" size={24} color={Colors.textMuted} />
              <Text style={styles.emptyText}>{t('noPurchases')}</Text>
              <Text style={styles.emptySubtext}>{t('subscribeToStart')}</Text>
            </View>
          ) : (
            purchasedDetails.map((month) =>
              month ? (
                <View key={month.id} style={styles.purchaseItem}>
                  <View style={styles.purchaseIcon}>
                    <FontAwesome name="check-circle" size={18} color={Colors.unlocked} />
                  </View>
                  <View style={styles.purchaseInfo}>
                    <Text style={styles.purchaseMonth}>{monthName(month.name)} {month.year}</Text>
                    <Text style={styles.purchaseVideos}>{month.videos.length} {t('workouts')}</Text>
                  </View>
                </View>
              ) : null
            )
          )}
        </View>

        {/* Debug Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('developerTools')}</Text>
          <View style={styles.debugCard}>
            <Text style={styles.debugText}>{t('resetDescription')}</Text>
            <View style={{ marginTop: 16 }}>
              <GradientButton title={t('resetAllData')} onPress={handleReset} variant="outline" />
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary + '18',
    borderWidth: 2,
    borderColor: Colors.primary + '40',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  email: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  langSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    padding: 32,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  emptySubtext: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  purchaseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  purchaseIcon: {
    marginRight: 12,
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseMonth: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  purchaseVideos: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  debugCard: {
    backgroundColor: Colors.bgCard,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  debugText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
