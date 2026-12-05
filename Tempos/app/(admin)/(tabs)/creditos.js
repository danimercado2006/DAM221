import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminCreditos from '../../../screens/PantallaAdminCreditos';
import { tienePermiso } from '../../../services/usuariosService';

const USUARIOS_DEMO = [
  { id: '1', name: 'Daniela Mercado', credits: 10 },
  { id: '2', name: 'Ana López', credits: 8 },
  { id: '3', name: 'Roberto Hernández', credits: 5 },
];

export default function AdminCreditosRoute() {
  if (!tienePermiso('manage_credits')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para gestionar créditos.
        </Text>
        <TouchableOpacity onPress={() => router.replace('/(admin)/(tabs)/dashboard')}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver al Dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminCreditos
      users={USUARIOS_DEMO}
      anomalies={[]}
      onGoBack={() => router.replace('/(admin)/(tabs)/dashboard')}
      onOpenHistory={() => router.push('/(admin)/intercambios')}
    />
  );
}
