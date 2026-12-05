import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminNuevoServicio from '../../screens/PantallaAdminNuevoServicio';
import { tienePermiso } from '../../services/usuariosService';

export default function AdminNuevoServicioRoute() {
  if (!tienePermiso('manage_courses')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para crear cursos o servicios.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminNuevoServicio
      onNavigateBack={() => router.back()}
      onCreateSuccess={() => router.back()}
      onNavigateProfile={() => router.replace('/(admin)/(tabs)/dashboard')}
    />
  );
}
