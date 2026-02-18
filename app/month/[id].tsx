import { GradientButton } from '@/components/GradientButton';
import { VideoListItem } from '@/components/VideoListItem';
import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { useSubscription } from '@/src/context/SubscriptionContext';
import { getMonthById, SUBSCRIPTION_PRICE } from '@/src/data/mockData';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function MonthDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isMonthUnlocked } = useSubscription();
  const { t, monthName } = useI18n();

  const month = getMonthById(id);
  if (!month) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{t('monthNotFound')}</Text>
      </View>
    );
  }

  const unlocked = isMonthUnlocked(month.id);
  const localized = monthName(month.name);

  const handleVideoPress = (videoId: string, isFree?: boolean) => {
    if (unlocked || isFree) {
      router.push(`/video/${videoId}`);
    } else {
      router.push(`/subscribe/${month.id}`);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Month Header */}
        <LinearGradient
          colors={['rgba(139,92,246,0.12)', 'transparent']}
          style={styles.header}
        >
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.monthName}>{localized}</Text>
              <Text style={styles.yearText}>{month.year}</Text>
            </View>
            <View style={[styles.statusBadge, unlocked ? styles.unlockedBadge : styles.lockedBadge]}>
              <FontAwesome
                name={unlocked ? 'unlock' : 'lock'}
                size={12}
                color={unlocked ? Colors.unlocked : Colors.locked}
              />
              <Text style={[styles.statusText, unlocked ? styles.unlockedText : styles.lockedText]}>
                {unlocked ? t('unlocked') : t('locked')}
              </Text>
            </View>
          </View>

          <Text style={styles.videoCountText}>
            {month.videos.length} {t('workoutsAvailable')}
          </Text>

          {!unlocked && (
            <View style={styles.subscribePrompt}>
              <GradientButton
                title={`${t('unlockFor')} ${SUBSCRIPTION_PRICE}`}
                onPress={() => router.push(`/subscribe/${month.id}`)}
                size="large"
              />
            </View>
          )}
        </LinearGradient>

        {/* Video List */}
        <View style={styles.videoList}>
          {month.videos.map((video, index) => (
            <VideoListItem
              key={video.id}
              video={video}
              index={index}
              isMonthUnlocked={unlocked}
              onPress={() => handleVideoPress(video.id, video.isFree)}
            />
          ))}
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
    paddingTop: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  monthName: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  yearText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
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
    fontSize: 13,
    fontWeight: '600',
  },
  unlockedText: {
    color: Colors.unlocked,
  },
  lockedText: {
    color: Colors.locked,
  },
  videoCountText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  subscribePrompt: {
    marginTop: 16,
  },
  videoList: {
    paddingHorizontal: 20,
  },
  errorText: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
  },
});
