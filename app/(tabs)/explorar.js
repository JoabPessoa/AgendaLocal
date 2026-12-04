import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventCard from '../../src/components/EventCard';
import CategoryFilter from '../../src/components/CategoryFilter';
import { useEvents } from '../../src/context/EventsContext';
import { colors } from '../../src/theme/colors';

export default function ExploreScreen() {
  const router = useRouter();
  const { categoria, t } = useLocalSearchParams();
  const { events, toggleFavorite, isFavorite } = useEvents();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(null);

  // Quando a Home envia uma categoria, aplica o filtro
  useEffect(() => {
    if (categoria) {
      setCategory(categoria);
      setSearch('');
    }
  }, [categoria, t]);

  const text = search.trim().toLowerCase();
  const results = events
    .filter((event) => category === null || event.category === category)
    .filter(
      (event) =>
        event.title.toLowerCase().includes(text) || event.description.toLowerCase().includes(text)
    )
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  function clearFilters() {
    setSearch('');
    setCategory(null);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.top}>
        <Text style={styles.title}>Explorar</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar por título ou descrição"
            placeholderTextColor={colors.textSecondary}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </Pressable>
          )}
        </View>
        <CategoryFilter selected={category} onSelect={setCategory} />
      </View>

      <FlatList
        data={results}
        keyExtractor={(event) => event.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <EventCard
            event={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => router.push(`/evento/${item.id}`)}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>Nenhum evento encontrado.</Text>
            <Pressable style={styles.clearButton} onPress={clearFilters}>
              <Text style={styles.clearText}>Limpar filtros</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  top: { paddingHorizontal: 20, paddingTop: 12 },
  title: { fontSize: 26, fontWeight: '800', color: colors.navy, marginBottom: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  searchInput: { flex: 1, paddingVertical: 12, marginLeft: 8, fontSize: 15, color: colors.text },
  list: { padding: 20, paddingBottom: 40 },
  emptyBox: { alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 16, color: colors.textSecondary, marginTop: 12 },
  clearButton: {
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  clearText: { color: colors.white, fontWeight: '700' },
});
