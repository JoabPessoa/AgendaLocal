import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventCard from '../../src/components/EventCard';
import { useEvents } from '../../src/context/EventsContext';
import { colors } from '../../src/theme/colors';

export default function MyEventsScreen() {
  const router = useRouter();
  const { events, deleteEvent, toggleFavorite, isFavorite } = useEvents();

  const myEvents = events.filter((event) => event.isMine);

  function confirmDelete(event) {
    Alert.alert('Excluir evento', `Deseja excluir "${event.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => deleteEvent(event.id) },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Meus eventos</Text>
        <Pressable style={styles.addButton} onPress={() => router.push('/evento/novo')}>
          <Ionicons name="add" size={20} color={colors.white} />
          <Text style={styles.addText}>Novo</Text>
        </Pressable>
      </View>

      <FlatList
        data={myEvents}
        keyExtractor={(event) => event.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => router.push(`/evento/${item.id}`)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onEdit={() => router.push(`/evento/editar/${item.id}`)}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="calendar-outline" size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>Você ainda não cadastrou nenhum evento.</Text>
            <Pressable style={styles.emptyButton} onPress={() => router.push('/evento/novo')}>
              <Text style={styles.emptyButtonText}>Cadastrar meu primeiro evento</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.navy },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  addText: { color: colors.white, fontWeight: '700', marginLeft: 4 },
  list: { padding: 20, paddingBottom: 40 },
  emptyBox: { alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 16, color: colors.text, marginTop: 12, textAlign: 'center' },
  emptyButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  emptyButtonText: { color: colors.white, fontWeight: '700' },
});
