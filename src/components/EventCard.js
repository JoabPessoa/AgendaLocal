import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, categoryIcons } from '../theme/colors';
import { formatDate, formatPrice } from '../utils/dateUtils';

// Cartão de evento usado em todas as listas.
// onEdit e onDelete são opcionais (usados só em Meus eventos).
export default function EventCard({ event, isFavorite, onPress, onToggleFavorite, onEdit, onDelete }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.iconBox}>
        <Ionicons name={categoryIcons[event.category] || 'calendar'} size={28} color={colors.white} />
      </View>

      <View style={styles.info}>
        <Text style={styles.category}>{event.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
        <Text style={styles.meta}>
          {formatDate(event.date)} às {event.time}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {event.location} • {event.city}
        </Text>
        <Text style={styles.price}>{formatPrice(event)}</Text>

        {(onEdit || onDelete) && (
          <View style={styles.actions}>
            {onEdit && (
              <Pressable style={styles.actionButton} onPress={onEdit}>
                <Ionicons name="create-outline" size={16} color={colors.primary} />
                <Text style={styles.actionText}>Editar</Text>
              </Pressable>
            )}
            {onDelete && (
              <Pressable style={styles.actionButton} onPress={onDelete}>
                <Ionicons name="trash-outline" size={16} color={colors.error} />
                <Text style={[styles.actionText, { color: colors.error }]}>Excluir</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>

      {onToggleFavorite && (
        <Pressable style={styles.favorite} onPress={onToggleFavorite} hitSlop={8}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? colors.error : colors.textSecondary}
          />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: colors.navy,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  pressed: { opacity: 0.85 },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: { flex: 1 },
  category: { fontSize: 12, fontWeight: '700', color: colors.primary, textTransform: 'uppercase' },
  title: { fontSize: 17, fontWeight: '700', color: colors.navy, marginVertical: 2 },
  meta: { fontSize: 13, color: colors.textSecondary, marginTop: 1 },
  price: { fontSize: 13, fontWeight: '700', color: colors.text, marginTop: 4 },
  favorite: { paddingLeft: 8, alignSelf: 'flex-start' },
  actions: { flexDirection: 'row', marginTop: 10 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: colors.background,
    marginRight: 8,
  },
  actionText: { fontSize: 13, fontWeight: '600', color: colors.primary, marginLeft: 4 },
});
