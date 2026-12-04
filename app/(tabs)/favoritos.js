import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventCard from '../../src/components/EventCard';
import { useEvents } from '../../src/context/EventsContext';
import { colors } from '../../src/theme/colors';

export default function FavoritesScreen() {
  const router = useRouter();
  const { events, favoriteEventIds, toggleFavorite } = useEvents();

  const favorites = events.filter((event) => favoriteEventIds.includes(event.id));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Favoritos</Text>
      <FlatList
        data={favorites}
        keyExtractor={(event) => event.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite
            onPress={() => router.push(`/evento/${item.id}`)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="heart-outline" size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>Você ainda não favoritou nenhum evento.</Text>
            <Text style={styles.emptyHint}>Toque no coração de um evento para salvá-lo aqui.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  title: { fontSize: 26, fontWeight: '800', color: colors.navy, paddingHorizontal: 20, paddingTop: 12 },
  list: { padding: 20, paddingBottom: 40 },
  emptyBox: { alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 16, color: colors.text, marginTop: 12, textAlign: 'center' },
  emptyHint: { fontSize: 14, color: colors.textSecondary, marginTop: 6, textAlign: 'center' },
});
