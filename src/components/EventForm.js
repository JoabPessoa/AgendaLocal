import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import CategoryFilter from './CategoryFilter';
import { colors } from '../theme/colors';
import { brDateToIso, formatDate, isValidTime } from '../utils/dateUtils';

// Formulário usado no cadastro e na edição.
// initialEvent: evento existente (edição) ou undefined (cadastro).
// onSave recebe os dados prontos do evento.
export default function EventForm({ initialEvent, onSave, submitLabel }) {
  const [title, setTitle] = useState(initialEvent?.title ?? '');
  const [category, setCategory] = useState(initialEvent?.category ?? null);
  const [description, setDescription] = useState(initialEvent?.description ?? '');
  const [date, setDate] = useState(initialEvent ? formatDate(initialEvent.date) : '');
  const [time, setTime] = useState(initialEvent?.time ?? '');
  const [city, setCity] = useState(initialEvent?.city ?? '');
  const [location, setLocation] = useState(initialEvent?.location ?? '');
  const [organizer, setOrganizer] = useState(initialEvent?.organizer ?? '');
  const [isFree, setIsFree] = useState(initialEvent?.isFree ?? true);
  const [price, setPrice] = useState(initialEvent && !initialEvent.isFree ? String(initialEvent.price) : '');
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Informe o título.';
    if (!category) newErrors.category = 'Escolha uma categoria.';
    if (!description.trim()) newErrors.description = 'Informe a descrição.';
    if (!date.trim()) newErrors.date = 'Informe a data.';
    else if (!brDateToIso(date)) newErrors.date = 'Data inválida. Use DD/MM/AAAA.';
    if (!time.trim()) newErrors.time = 'Informe o horário.';
    else if (!isValidTime(time)) newErrors.time = 'Horário inválido. Use HH:mm.';
    if (!city.trim()) newErrors.city = 'Informe a cidade.';
    if (!location.trim()) newErrors.location = 'Informe o local.';
    if (!organizer.trim()) newErrors.organizer = 'Informe o organizador.';
    if (!isFree) {
      const value = Number(price.replace(',', '.'));
      if (!price.trim()) newErrors.price = 'Informe o preço.';
      else if (isNaN(value) || value < 0) newErrors.price = 'Preço inválido.';
    }
    return newErrors;
  }

  function handleSave() {
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      Alert.alert('Verifique o formulário', 'Corrija os campos destacados em vermelho.');
      return;
    }
    onSave({
      title: title.trim(),
      category,
      description: description.trim(),
      date: brDateToIso(date),
      time: time.trim(),
      city: city.trim(),
      location: location.trim(),
      organizer: organizer.trim(),
      isFree,
      price: isFree ? null : Number(price.replace(',', '.')),
    });
  }

  function renderInput(label, value, setValue, key, extraProps = {}) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={[styles.input, errors[key] && styles.inputError]}
          value={value}
          onChangeText={setValue}
          placeholderTextColor={colors.textSecondary}
          {...extraProps}
        />
        {errors[key] && <Text style={styles.error}>{errors[key]}</Text>}
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {renderInput('Título', title, setTitle, 'title', { placeholder: 'Ex.: Feira de Artesanato' })}

        <View style={styles.field}>
          <Text style={styles.label}>Categoria</Text>
          <CategoryFilter selected={category} onSelect={setCategory} showAll={false} />
          {errors.category && <Text style={styles.error}>{errors.category}</Text>}
        </View>

        {renderInput('Descrição', description, setDescription, 'description', {
          placeholder: 'Conte mais sobre o evento',
          multiline: true,
          style: [styles.input, styles.textArea, errors.description && styles.inputError],
        })}
        {renderInput('Data', date, setDate, 'date', { placeholder: 'DD/MM/AAAA', keyboardType: 'numbers-and-punctuation' })}
        {renderInput('Horário', time, setTime, 'time', { placeholder: 'HH:mm', keyboardType: 'numbers-and-punctuation' })}
        {renderInput('Cidade', city, setCity, 'city')}
        {renderInput('Local', location, setLocation, 'location', { placeholder: 'Ex.: Praça Central' })}
        {renderInput('Organizador', organizer, setOrganizer, 'organizer')}

        <View style={styles.field}>
          <Text style={styles.label}>Entrada</Text>
          <View style={styles.row}>
            <Pressable style={[styles.option, isFree && styles.optionActive]} onPress={() => setIsFree(true)}>
              <Text style={[styles.optionText, isFree && styles.optionTextActive]}>Gratuito</Text>
            </Pressable>
            <Pressable style={[styles.option, !isFree && styles.optionActive]} onPress={() => setIsFree(false)}>
              <Text style={[styles.optionText, !isFree && styles.optionTextActive]}>Pago</Text>
            </Pressable>
          </View>
        </View>

        {!isFree && renderInput('Preço (R$)', price, setPrice, 'price', { placeholder: '0,00', keyboardType: 'decimal-pad' })}

        <Pressable style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]} onPress={handleSave}>
          <Text style={styles.buttonText}>{submitLabel}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  field: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '700', color: colors.navy, marginBottom: 6 },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  inputError: { borderColor: colors.error },
  textArea: { minHeight: 90, textAlignVertical: 'top' },
  error: { color: colors.error, fontSize: 12, marginTop: 4 },
  row: { flexDirection: 'row' },
  option: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    marginRight: 8,
  },
  optionActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  optionText: { fontWeight: '600', color: colors.text },
  optionTextActive: { color: colors.white },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
