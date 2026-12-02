import React from 'react';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createActivity } from '../actions/activityActions';
import { SPORT_TYPES } from '../actions/actionTypes';
import { useActivityStore } from '../store';

const styles = {
  screen: { flex: 1, backgroundColor: '#f3f5ef' },
  content: { padding: 22, paddingBottom: 36 },
  brand: { color: '#fc4c02', fontSize: 20, fontWeight: '900', letterSpacing: 2 },
  hero: { backgroundColor: '#19231e', borderRadius: 22, padding: 24, marginTop: 22 },
  eyebrow: { color: '#b8c5bb', fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  title: { color: '#fff', fontSize: 30, fontWeight: '800', marginTop: 8 },
  subtitle: { color: '#d3ddd4', fontSize: 15, marginTop: 6 },
  stats: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, padding: 18, marginTop: 14 },
  stat: { flex: 1 },
  value: { color: '#19231e', fontSize: 22, fontWeight: '800' },
  caption: { color: '#778078', fontSize: 12, marginTop: 3 },
  section: { color: '#19231e', fontSize: 19, fontWeight: '800', marginTop: 26, marginBottom: 12 },
  buttons: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, alignItems: 'center', backgroundColor: '#fc4c02', borderRadius: 14, padding: 15 },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10 },
  icon: { fontSize: 26, marginRight: 14 },
  activityName: { color: '#19231e', fontSize: 15, fontWeight: '700' },
  activityDate: { color: '#778078', fontSize: 12, marginTop: 4 },
  distance: { color: '#19231e', fontSize: 17, fontWeight: '800', marginLeft: 'auto' },
  empty: { color: '#778078', padding: 14 },
};

export default function HomeScreen() {
  const { state, dispatch } = useActivityStore();
  const distance = state.activities.reduce((sum, item) => sum + item.distanceKm, 0).toFixed(1);
  const addActivity = (type) => dispatch(createActivity({
    id: `${Date.now()}`, type, distanceKm: type === SPORT_TYPES.RUN ? 4.2 : 18.6,
    durationMinutes: type === SPORT_TYPES.RUN ? 27 : 52, date: new Date().toISOString().slice(0, 10),
  }));

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#f3f5ef" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>STRIDE</Text>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>O TEU PROGRESSO COMEÇA AQUI</Text>
          <Text style={styles.title}>Olá, atleta.</Text>
          <Text style={styles.subtitle}>Cada atividade conta. Continua em movimento.</Text>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.value}>{state.activities.length}</Text><Text style={styles.caption}>atividades</Text></View>
          <View style={styles.stat}><Text style={styles.value}>{distance} km</Text><Text style={styles.caption}>distância total</Text></View>
        </View>
        <Text style={styles.section}>Registar atividade</Text>
        <View style={styles.buttons}>
          <Pressable accessibilityRole="button" onPress={() => addActivity(SPORT_TYPES.RUN)} style={styles.button}><Text style={styles.buttonText}>+ Corrida</Text></Pressable>
          <Pressable accessibilityRole="button" onPress={() => addActivity(SPORT_TYPES.CYCLE)} style={styles.button}><Text style={styles.buttonText}>+ Ciclismo</Text></Pressable>
        </View>
        <Text style={styles.section}>Atividades recentes</Text>
        {state.activities.length ? state.activities.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.icon}>{item.type === SPORT_TYPES.RUN ? '🏃' : '🚴'}</Text>
            <View>
              <Text style={styles.activityName}>{item.type === SPORT_TYPES.RUN ? 'Corrida' : 'Ciclismo'} · {item.durationMinutes} min</Text>
              <Text style={styles.activityDate}>{item.date}</Text>
            </View>
            <Text style={styles.distance}>{item.distanceKm} km</Text>
          </View>
        )) : <Text style={styles.empty}>Ainda não tens atividades. Regista a primeira!</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}
