import { GradientButton } from '@/components/GradientButton';
import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { useSubscription } from '@/src/context/SubscriptionContext';
import { getVideoById, SUBSCRIPTION_PRICE } from '@/src/data/mockData';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import React from 'react';
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function VideoPlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isMonthUnlocked } = useSubscription();
  const { t, monthName } = useI18n();

  const result = getVideoById(id);

  if (!result) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{t('videoNotFound')}</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backFab}>
          <FontAwesome name="arrow-left" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    );
  }

  const { video, month } = result;
  const unlocked = isMonthUnlocked(month.id);
  const canPlay = unlocked || video.isFree;
  const localized = monthName(month.name);

  const player = useVideoPlayer(video.videoUrl, (player) => {
    player.loop = true;
    if (canPlay) {
      player.play();
    }
  });

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.backFab}
        activeOpacity={0.7}
      >
        <FontAwesome name="arrow-left" size={18} color="#fff" />
      </TouchableOpacity>

      {/* Video Player */}
      <View style={styles.playerWrapper}>
        {canPlay ? (
          <VideoView
            style={styles.video}
            player={player}
            allowsFullscreen
            allowsPictureInPicture
          />
        ) : (
          <View style={styles.lockedContainer}>
            <LinearGradient
              colors={['rgba(139,92,246,0.15)', 'rgba(0,0,0,0.85)']}
              style={styles.lockedOverlay}
            >
              <View style={styles.lockIconCircle}>
                <FontAwesome name="lock" size={28} color={Colors.primary} />
              </View>
              <Text style={styles.lockedTitle}>{t('premiumContent')}</Text>
              <Text style={styles.lockedSubtitle}>
                {t('subscribeToWatch')} {localized} {month.year}
              </Text>
              <View style={{ marginTop: 20, width: '80%' }}>
                <GradientButton
                  title={`${t('unlockFor')} ${SUBSCRIPTION_PRICE}`}
                  onPress={() => router.push(`/subscribe/${month.id}`)}
                  size="large"
                />
              </View>
            </LinearGradient>
          </View>
        )}
      </View>

      {/* Video Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.videoTitle}>{video.title}</Text>
        <View style={styles.metaRow}>
          <FontAwesome name="clock-o" size={13} color={Colors.textSecondary} />
          <Text style={styles.metaText}>{video.duration}</Text>
          <View style={styles.metaDot} />
          <Text style={styles.metaText}>
            {localized} {month.year}
          </Text>
          {video.isFree && (
            <>
              <View style={styles.metaDot} />
              <View style={styles.freeBadge}>
                <Text style={styles.freeBadgeText}>{t('free')}</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgDark,
  },
  backFab: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 40,
    left: 16,
    zIndex: 100,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  lockedContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.bgCard,
  },
  lockedOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  lockIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary + '18',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  lockedTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  lockedSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  infoContainer: {
    padding: 20,
  },
  videoTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textMuted,
  },
  freeBadge: {
    backgroundColor: Colors.accent + '20',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  freeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.accent,
  },
  errorText: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
  },
});
