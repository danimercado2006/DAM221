import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminCategoriasServicios from '../../screens/PantallaAdminCategoriasServicios';
import { tienePermiso } from '../../services/usuariosService';

const irATabAdmin = (tab) => {
  if (tab === 'Dashboard') router.replace('/(admin)/(tabs)/dashboard');
  if (tab === 'Usuarios') router.replace('/(admin)/(tabs)/usuarios');
  if (tab === 'Cursos') router.replace('/(admin)/(tabs)/cursos');
  if (tab === 'Creditos') router.replace('/(admin)/(tabs)/creditos');
  if (tab === 'Servicios') router.push('/(admin)/categorias-servicios');
  if (tab === 'Intercambios') router.push('/(admin)/intercambios');
  if (tab === 'Reportes') router.replace('/(admin)/(tabs)/reportes');
};

export default function AdminCategoriasServiciosRoute() {
  if (!tienePermiso('manage_courses')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para gestionar categorías y servicios.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminCategoriasServicios
      onNavigateTab={irATabAdmin}
      onNavigateNewCategory={() => router.push('/(admin)/nueva-categoria')}
      onNavigateNewService={() => router.push('/(admin)/nuevo-servicio')}
      onNavigateProfile={() => router.replace('/(admin)/(tabs)/dashboard')}
    />
  );
}
