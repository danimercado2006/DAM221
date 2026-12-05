import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminAgregarUsuario from '../../screens/PantallaAdminAgregarUsuario';
import { tienePermiso } from '../../services/usuariosService';

export default function AdminAgregarUsuarioRoute() {
  if (!tienePermiso('manage_users')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para agregar usuarios.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminAgregarUsuario
      onNavigateBack={() => router.back()}
      onCreateSuccess={() => router.back()}
      onNavigateProfile={() => router.replace('/(admin)/(tabs)/dashboard')}
    />
  );
}
