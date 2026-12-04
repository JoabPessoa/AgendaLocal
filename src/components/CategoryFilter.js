import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, categories } from '../theme/colors';

// Chips de categoria. Com showAll, inclui a opção "Todos" (valor null).
export default function CategoryFilter({ selected, onSelect, showAll = true }) {
  const options = showAll ? ['Todos', ...categories] : categories;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {options.map((name) => {
        const value = name === 'Todos' ? null : name;
        const active = selected === value;
        return (
          <Pressable
            key={name}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(value)}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: 4 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 14, fontWeight: '600', color: colors.text },
  chipTextActive: { color: colors.white },
});
