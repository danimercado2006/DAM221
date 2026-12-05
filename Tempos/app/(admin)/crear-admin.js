import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminCrearAdmin from '../../screens/PantallaAdminCrearAdmin';
import { esSuperAdmin, tienePermiso } from '../../services/usuariosService';

export default function AdminCrearAdminRoute() {
  if (!tienePermiso('manage_admins') || !esSuperAdmin()) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12, textAlign: 'center' }}>
          Solo un Superadministrador puede crear nuevos administradores.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminCrearAdmin
      onGoBack={() => router.back()}
      onCreateAdmin={() => router.back()}
    />
  );
}
