import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
}

export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.address}>{cafe.address}</Text>
        <Text style={styles.rating}>⭐ {cafe.rating}</Text>
      </View>
      <TouchableOpacity onPress={onToggleLike} style={styles.button}>
        <Text style={styles.heart}>{liked ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
    elevation: 2,
  },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  address: { fontSize: 13, color: '#666', marginTop: 2 },
  rating: { fontSize: 13, color: '#d97706', marginTop: 4 },
  button: { padding: 8 },
  heart: { fontSize: 22 },
});