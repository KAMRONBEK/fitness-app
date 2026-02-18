import { Colors } from '@/constants/Colors';
import { useI18n } from '@/src/context/I18nContext';
import { Video } from '@/src/types';
import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VideoListItemProps {
  video: Video;
  index: number;
  isMonthUnlocked: boolean;
  onPress: () => void;
}

export function VideoListItem({ video, index, isMonthUnlocked, onPress }: VideoListItemProps) {
  const { t } = useI18n();
  const canPlay = isMonthUnlocked || video.isFree;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.container}
    >
      {/* Thumbnail */}
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: video.thumbnailUrl }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        {!canPlay && <View style={styles.lockOverlay}>
          <FontAwesome name="lock" size={16} color="#fff" />
        </View>}
        {video.isFree && !isMonthUnlocked && (
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>{t('free')}</Text>
          </View>
        )}
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{video.duration}</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.indexText}>{String(index + 1).padStart(2, '0')}</Text>
        <View style={styles.textContainer}>
          <Text style={[styles.title, !canPlay && styles.titleLocked]} numberOfLines={1}>
            {video.title}
          </Text>
          <Text style={styles.subtitle}>
            {video.duration} • {canPlay ? t('tapToPlay') : t('subscribeToUnlock')}
          </Text>
        </View>
        <FontAwesome
          name={canPlay ? 'play-circle' : 'lock'}
          size={20}
          color={canPlay ? Colors.primary : Colors.textMuted}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumbnailContainer: {
    height: 160,
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  freeBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  freeBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.8,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  indexText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textMuted,
    fontVariant: ['tabular-nums'],
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  titleLocked: {
    color: Colors.textSecondary,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
