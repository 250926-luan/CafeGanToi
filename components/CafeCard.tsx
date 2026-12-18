import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
}

export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
  const initial = cafe.name.trim().charAt(0).toUpperCase();

  return (
    <View style={styles.card}>
      {/* Ô vuông xanh chứa chữ cái đầu */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      {/* Cột thông tin ở giữa */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {cafe.name}
        </Text>
        <Text style={styles.address} numberOfLines={1}>
          {cafe.address}
        </Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {cafe.rating.toFixed(1)}</Text>
        </View>
      </View>

      {/* Nút trái tim bên phải */}
      <TouchableOpacity onPress={onToggleLike} style={styles.heartBtn} hitSlop={8}>
        <Text style={[styles.heart, liked && styles.heartActive]}>
          {liked ? '♥' : '♡'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: space.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    width: '100%',
    gap: space.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  address: {
    fontSize: 13,
    color: colors.sub,
    marginTop: 2,
  },
  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.starBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.sm,
    marginTop: 6,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.starText,
  },
  heartBtn: {
    padding: space.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heart: {
    fontSize: 24,
    color: colors.sub,
  },
  heartActive: {
    color: colors.heart,
  },
});