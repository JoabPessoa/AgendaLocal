import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventCard from '../../src/components/EventCard';
import CategoryFilter from '../../src/components/CategoryFilter';
import { useEvents } from '../../src/context/EventsContext';
import { colors } from '../../src/theme/colors';

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function HomeScreen() {
  const router = useRouter();
  const { events, toggleFavorite, isFavorite } = useEvents();

  // Eventos que ainda vão acontecer, do mais próximo ao mais distante
  const today = todayIso();
  const upcoming = events
    .filter((event) => event.date >= today)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const featured = upcoming.slice(0, 2);
  const others = upcoming.slice(2);

  function renderCard(event) {
    return (
      <EventCard
        key={event.id}
        event={event}
        isFavorite={isFavorite(event.id)}
        onPress={() => router.push(`/evento/${event.id}`)}
        onToggleFavorite={() => toggleFavorite(event.id)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>
            Agenda<Text style={{ color: colors.primary }}>Local</Text>
          </Text>
          <Text style={styles.greeting}>Olá, visitante! 👋</Text>
          <Text style={styles.slogan}>A cidade acontece aqui.</Text>
        </View>

        <Pressable style={styles.searchBox} onPress={() => router.push('/explorar')}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <Text style={styles.searchText}>Buscar eventos na cidade</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Categorias</Text>
        <CategoryFilter
          selected={undefined}
          showAll={false}
          onSelect={(category) => router.push({ pathname: '/explorar', params: { categoria: category, t: Date.now() } })}
        />

        <Pressable style={styles.addButton} onPress={() => router.push('/evento/novo')}>
          <Ionicons name="add-circle" size={22} color={colors.white} />
          <Text style={styles.addButtonText}>Cadastrar evento</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Em destaque</Text>
        {featured.length === 0 && <Text style={styles.empty}>Nenhum evento futuro cadastrado.</Text>}
        {featured.map(renderCard)}

        {others.length > 0 && <Text style={styles.sectionTitle}>Próximos eventos</Text>}
        {others.map(renderCard)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 16 },
  logo: { fontSize: 28, fontWeight: '800', color: colors.navy },
  greeting: { fontSize: 18, fontWeight: '600', color: colors.text, marginTop: 8 },
  slogan: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  searchText: { marginLeft: 8, color: colors.textSecondary, fontSize: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.navy, marginTop: 20, marginBottom: 10 },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 16,
  },
  addButtonText: { color: colors.white, fontWeight: '700', fontSize: 16, marginLeft: 8 },
  empty: { color: colors.textSecondary },
});
