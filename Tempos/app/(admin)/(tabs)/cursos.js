import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminCursos from '../../../screens/PantallaAdminCursos';
import { tienePermiso } from '../../../services/usuariosService';

const CURSOS_DEMO = [
  {
    id: '1',
    title: 'Introducción al diseño gráfico',
    status: 'finalizado',
    moderationStatus: 'aprobado',
  },
  {
    id: '2',
    title: 'Fundamentos de programación',
    status: 'solicitudes_abiertas',
    moderationStatus: 'pendiente',
  },
];

export default function AdminCursosRoute() {
  if (!tienePermiso('manage_courses')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para gestionar cursos.
        </Text>
        <TouchableOpacity onPress={() => router.replace('/(admin)/(tabs)/dashboard')}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver al Dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminCursos
      courses={CURSOS_DEMO}
      onGoBack={() => router.replace('/(admin)/(tabs)/dashboard')}
      onOpenDetail={(id) =>
        router.push({ pathname: '/(admin)/detalle-curso', params: { id } })
      }
    />
  );
}
