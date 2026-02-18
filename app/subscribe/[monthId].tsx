import { GradientButton } from '@/components/GradientButton';
import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { useSubscription } from '@/src/context/SubscriptionContext';
import { getMonthById, SUBSCRIPTION_PRICE } from '@/src/data/mockData';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

export default function SubscribeScreen() {
  const { monthId } = useLocalSearchParams<{ monthId: string }>();
  const router = useRouter();
  const { buyMonth, isMonthUnlocked } = useSubscription();
  const { t, monthName } = useI18n();
  const [loading, setLoading] = useState(false);

  const month = getMonthById(monthId);

  if (!month) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{t('monthNotFound')}</Text>
      </View>
    );
  }

  const unlocked = isMonthUnlocked(month.id);
  const localized = monthName(month.name);

  const handlePurchase = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await buyMonth(month.id);
    setLoading(false);
    Alert.alert(
      t('purchaseComplete'),
      `${month.videos.length} ${t('purchaseCompleteMsg')} — ${localized} ${month.year}`,
      [{ text: t('startTraining'), onPress: () => router.back() }]
    );
  };

  if (unlocked) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['rgba(34,197,94,0.1)', 'transparent']}
          style={styles.contentCenter}
        >
          <View style={styles.successCircle}>
            <FontAwesome name="check" size={32} color={Colors.unlocked} />
          </View>
          <Text style={styles.successTitle}>{t('alreadyUnlocked')}</Text>
          <Text style={styles.successSubtitle}>
            {t('fullAccess')} — {localized} {month.year}
          </Text>
          <View style={{ marginTop: 24, width: '80%' }}>
            <GradientButton title={t('goBack')} onPress={() => router.back()} variant="accent" />
          </View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(139,92,246,0.12)', 'transparent']}
        style={styles.contentCenter}
      >
        {/* Close button */}
        <GradientButton title={t('close')} onPress={() => router.back()} variant="outline" />

        {/* Icon */}
        <View style={styles.iconCircle}>
          <FontAwesome name="star" size={32} color={Colors.primary} />
        </View>

        {/* Month Info */}
        <Text style={styles.title}>
          {t('unlock')} {localized}
        </Text>
        <Text style={styles.year}>{month.year}</Text>

        {/* Features */}
        <View style={styles.features}>
          <FeatureRow icon="play-circle" text={`${month.videos.length} ${t('premiumWorkouts')}`} />
          <FeatureRow icon="calendar" text={t('fullMonthAccess')} />
          <FeatureRow icon="refresh" text={t('unlimitedRewatch')} />
          <FeatureRow icon="mobile-phone" text={t('allDevices')} />
        </View>

        {/* Price */}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{SUBSCRIPTION_PRICE}</Text>
          <Text style={styles.pricePer}>{t('perMonth')}</Text>
        </View>

        {/* Purchase Button */}
        <View style={styles.purchaseButton}>
          <GradientButton
            title={loading ? t('processing') : `${t('purchaseFor')} ${SUBSCRIPTION_PRICE}`}
            onPress={handlePurchase}
            loading={loading}
            size="large"
          />
        </View>

        <Text style={styles.disclaimer}>{t('demoDisclaimer')}</Text>
      </LinearGradient>
    </View>
  );
}

function FeatureRow({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureRow}>
      <FontAwesome name={icon as any} size={16} color={Colors.primary} />
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  contentCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary + '18',
    borderWidth: 2,
    borderColor: Colors.primary + '30',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  year: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 28,
  },
  features: {
    width: '100%',
    gap: 14,
    marginBottom: 28,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 24,
  },
  price: {
    fontSize: 40,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  pricePer: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  purchaseButton: {
    width: '100%',
    marginBottom: 16,
  },
  disclaimer: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.unlocked + '18',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  successSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  errorText: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
  },
});
