import { router, useLocalSearchParams } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminDetalleUsuario from '../../screens/PantallaAdminDetalleUsuario';
import { esAdmin, obtenerSesionActual, tienePermiso } from '../../services/usuariosService';

export default function AdminDetalleUsuarioRoute() {
  const { id } = useLocalSearchParams();
  const sesion = obtenerSesionActual();

  if (!tienePermiso('manage_users')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para ver detalles de usuario.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminDetalleUsuario
      user={{
        id: id || '1',
        name: 'Daniela Mercado',
        email: 'daniela@tempos.demo',
        role: 'usuario',
        credits: 10,
        coursesTaughtCount: 3,
        isActive: true,
        isInstructor: true,
      }}
      currentUser={{
        ...sesion?.usuario,
        role: esAdmin(sesion) ? 'admin' : 'user',
      }}
      onGoBack={() => router.back()}
      onUpdateUser={() => router.back()}
    />
  );
}
