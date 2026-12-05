import { router, useLocalSearchParams } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminDetalleCurso from '../../screens/PantallaAdminDetalleCurso';
import { tienePermiso } from '../../services/usuariosService';

export default function AdminDetalleCursoRoute() {
  const { id } = useLocalSearchParams();

  if (!tienePermiso('manage_courses')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para revisar cursos.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminDetalleCurso
      course={{
        id: id || '2',
        title: 'Fundamentos de programación',
        description: 'Conceptos básicos de programación',
        credits: 3,
        maxParticipants: 4,
      }}
      instructor={{ name: 'Daniela Mercado' }}
      participants={[]}
      onGoBack={() => router.back()}
      onModerate={() => router.back()}
    />
  );
}
