import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import EventForm from '../../../src/components/EventForm';
import { useEvents } from '../../../src/context/EventsContext';
import { colors } from '../../../src/theme/colors';

export default function EditEventScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getEventById, updateEvent } = useEvents();

  const event = getEventById(id);

  // Só eventos criados pelo usuário podem ser editados
  if (!event || !event.isMine) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.text}>Evento não encontrado ou não pode ser editado.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  function handleSave(changes) {
    updateEvent(event.id, changes);
    Alert.alert('Evento atualizado!', 'As alterações foram salvas.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  }

  return <EventForm initialEvent={event} submitLabel="Salvar alterações" onSave={handleSave} />;
}

const styles = StyleSheet.create({
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  text: { fontSize: 16, color: colors.text, marginBottom: 12, textAlign: 'center' },
  button: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24 },
  buttonText: { color: colors.white, fontWeight: '700' },
});
