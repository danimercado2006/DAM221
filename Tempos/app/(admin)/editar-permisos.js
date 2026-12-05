import { router, useLocalSearchParams } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminEditarPermisos from '../../screens/PantallaAdminEditarPermisos';
import { puedeEditarAdmin } from '../../services/usuariosService';

export default function AdminEditarPermisosRoute() {
  const { id } = useLocalSearchParams();

  if (!puedeEditarAdmin(id)) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12, textAlign: 'center' }}>
          No tienes permiso para modificar estos privilegios.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminEditarPermisos
      admin={{
        id: id || '4',
        name: 'Laura García',
        email: 'laura@tempos.demo',
        isActive: true,
        adminPermissions: ['manage_users', 'manage_courses'],
      }}
      onGoBack={() => router.back()}
      onSavePermissions={() => router.back()}
    />
  );
}
