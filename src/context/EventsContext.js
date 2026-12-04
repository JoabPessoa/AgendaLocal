import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialEvents } from '../data/initialEvents';

const EVENTS_KEY = '@agendalocal/events';
const FAVORITES_KEY = '@agendalocal/favorites';

const EventsContext = createContext(null);

export function EventsProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [favoriteEventIds, setFavoriteEventIds] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Carrega os dados salvos ao abrir o app
  useEffect(() => {
    async function loadData() {
      try {
        const savedEvents = await AsyncStorage.getItem(EVENTS_KEY);
        const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
        // Eventos iniciais só são usados se nada foi salvo antes
        setEvents(savedEvents !== null ? JSON.parse(savedEvents) : initialEvents);
        setFavoriteEventIds(savedFavorites !== null ? JSON.parse(savedFavorites) : []);
      } catch (error) {
        console.warn('Erro ao carregar dados:', error);
        setEvents(initialEvents);
        setFavoriteEventIds([]);
      } finally {
        setIsHydrated(true);
      }
    }
    loadData();
  }, []);

  // Salva eventos sempre que mudarem (somente depois de carregar)
  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events)).catch((error) =>
      console.warn('Erro ao salvar eventos:', error)
    );
  }, [events, isHydrated]);

  // Salva favoritos sempre que mudarem (somente depois de carregar)
  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteEventIds)).catch((error) =>
      console.warn('Erro ao salvar favoritos:', error)
    );
  }, [favoriteEventIds, isHydrated]);

  function addEvent(eventData) {
    const newEvent = {
      ...eventData,
      id: `user-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      isMine: true,
      createdAt: new Date().toISOString(),
    };
    setEvents((current) => [...current, newEvent]);
    return newEvent;
  }

  function updateEvent(id, changes) {
    setEvents((current) =>
      current.map((event) => (event.id === id ? { ...event, ...changes, id, isMine: event.isMine } : event))
    );
  }

  function deleteEvent(id) {
    setEvents((current) => current.filter((event) => event.id !== id));
    setFavoriteEventIds((current) => current.filter((favoriteId) => favoriteId !== id));
  }

  function toggleFavorite(id) {
    setFavoriteEventIds((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id]
    );
  }

  function isFavorite(id) {
    return favoriteEventIds.includes(id);
  }

  function getEventById(id) {
    return events.find((event) => event.id === id);
  }

  const value = {
    events,
    favoriteEventIds,
    isHydrated,
    addEvent,
    updateEvent,
    deleteEvent,
    toggleFavorite,
    isFavorite,
    getEventById,
  };

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
}

export function useEvents() {
  return useContext(EventsContext);
}
