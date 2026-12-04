import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEvents } from '../../src/context/EventsContext';
import { colors, categoryIcons } from '../../src/theme/colors';
import { formatDate, formatPrice } from '../../src/utils/dateUtils';

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={20} color={colors.primary} />
      <View style={{ marginLeft: 12, flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getEventById, isFavorite, toggleFavorite } = useEvents();

  const event = getEventById(id);

  if (!event) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.textSecondary} />
        <Text style={styles.notFoundText}>Evento não encontrado.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  const favorite = isFavorite(event.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Ionicons name={categoryIcons[event.category] || 'calendar'} size={44} color={colors.white} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{event.category}</Text>
        </View>
        <Text style={styles.title}>{event.title}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Sobre o evento</Text>
        <Text style={styles.description}>{event.description}</Text>
      </View>

      <View style={styles.card}>
        <InfoRow icon="calendar-outline" label="Data" value={formatDate(event.date)} />
        <InfoRow icon="time-outline" label="Horário" value={event.time} />
        <InfoRow icon="business-outline" label="Cidade" value={event.city} />
        <InfoRow icon="location-outline" label="Local" value={event.location} />
        <InfoRow icon="person-outline" label="Organizador" value={event.organizer} />
        <InfoRow icon="pricetag-outline" label="Entrada" value={formatPrice(event)} />
      </View>

      <Pressable
        style={[styles.button, favorite && styles.buttonActive]}
        onPress={() => toggleFavorite(event.id)}
      >
        <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={20} color={favorite ? colors.error : colors.white} />
        <Text style={[styles.buttonText, favorite && { color: colors.navy }]}>
          {favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        </Text>
      </Pressable>

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={18} color={colors.primary} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  hero: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 24,
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: colors.highlight,
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginTop: 12,
  },
  badgeText: { color: colors.navy, fontWeight: '700', fontSize: 12 },
  title: { color: colors.white, fontSize: 26, fontWeight: '800', marginTop: 10 },
  card: { backgroundColor: colors.white, borderRadius: 16, padding: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  description: { fontSize: 15, lineHeight: 22, color: colors.text },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  infoLabel: { fontSize: 12, color: colors.textSecondary },
  infoValue: { fontSize: 15, fontWeight: '600', color: colors.text },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  buttonActive: { backgroundColor: colors.highlight },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700', marginLeft: 8 },
  backButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16, padding: 8 },
  backText: { color: colors.primary, fontWeight: '600', marginLeft: 6, fontSize: 15 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  notFoundText: { fontSize: 16, color: colors.text, marginVertical: 12 },
});
