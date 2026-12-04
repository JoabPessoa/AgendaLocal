import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { EventsProvider, useEvents } from '../src/context/EventsContext';
import { colors } from '../src/theme/colors';

// Mostra um carregando até os dados do AsyncStorage serem lidos
function AppStack() {
  const { isHydrated } = useEvents();

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
        headerBackTitle: 'Voltar',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="evento/[id]" options={{ title: 'Detalhes do evento' }} />
      <Stack.Screen name="evento/novo" options={{ title: 'Cadastrar evento' }} />
      <Stack.Screen name="evento/editar/[id]" options={{ title: 'Editar evento' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <EventsProvider>
        <StatusBar style="light" />
        <AppStack />
      </EventsProvider>
    </SafeAreaProvider>
  );
}
