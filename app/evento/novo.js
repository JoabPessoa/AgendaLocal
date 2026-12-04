import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import EventForm from '../../src/components/EventForm';
import { useEvents } from '../../src/context/EventsContext';

export default function NewEventScreen() {
  const router = useRouter();
  const { addEvent } = useEvents();

  function handleSave(eventData) {
    addEvent(eventData);
    Alert.alert('Evento cadastrado!', 'Seu evento já aparece em Meus eventos.', [
      { text: 'OK', onPress: () => router.replace('/meus-eventos') },
    ]);
  }

  return <EventForm submitLabel="Cadastrar evento" onSave={handleSave} />;
}
