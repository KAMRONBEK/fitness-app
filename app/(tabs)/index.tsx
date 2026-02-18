import { MonthCard } from '@/components/MonthCard';
import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { useSubscription } from '@/src/context/SubscriptionContext';
import { MONTHS, getCurrentMonthId } from '@/src/data/mockData';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { isMonthUnlocked } = useSubscription();
  const { t, monthName } = useI18n();
  const currentMonthId = getCurrentMonthId();

  const { currentMonths, pastMonths, futureMonths } = useMemo(() => {
    const current: typeof MONTHS = [];
    const past: typeof MONTHS = [];
    const future: typeof MONTHS = [];

    for (const month of MONTHS) {
      if (month.id === currentMonthId) {
        current.push(month);
      } else if (month.id < currentMonthId) {
        past.push(month);
      } else {
        future.push(month);
      }
    }
    return { currentMonths: current, pastMonths: past.reverse(), futureMonths: future };
  }, [currentMonthId]);

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <LinearGradient
          colors={['rgba(139,92,246,0.15)', 'transparent']}
          style={styles.hero}
        >
          <Text style={styles.heroTitle}>{t('heroTitle')}</Text>
          <Text style={styles.heroSubtitle}>{t('heroSubtitle')}</Text>
        </LinearGradient>

        {/* Current Month */}
        {currentMonths.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('thisMonth')}</Text>
            {currentMonths.map((m) => (
              <MonthCard
                key={m.id}
                month={m}
                isCurrent
                isUnlocked={isMonthUnlocked(m.id)}
                onPress={() => router.push(`/month/${m.id}`)}
                localizedName={monthName(m.name)}
              />
            ))}
          </View>
        )}

        {/* Future Months */}
        {futureMonths.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('comingUp')}</Text>
            {futureMonths.map((m) => (
              <MonthCard
                key={m.id}
                month={m}
                isCurrent={false}
                isUnlocked={isMonthUnlocked(m.id)}
                onPress={() => router.push(`/month/${m.id}`)}
                localizedName={monthName(m.name)}
              />
            ))}
          </View>
        )}

        {/* Past Months */}
        {pastMonths.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('previousMonths')}</Text>
            {pastMonths.map((m) => (
              <MonthCard
                key={m.id}
                month={m}
                isCurrent={false}
                isUnlocked={isMonthUnlocked(m.id)}
                onPress={() => router.push(`/month/${m.id}`)}
                localizedName={monthName(m.name)}
              />
            ))}
          </View>
        )}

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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  hero: {
    paddingTop: 60,
    paddingBottom: 28,
    marginHorizontal: -20,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 40,
  },
  heroSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 8,
    lineHeight: 22,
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
});
