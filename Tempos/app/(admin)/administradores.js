import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminAdministradores from '../../screens/PantallaAdminAdministradores';
import { tienePermiso } from '../../services/usuariosService';

const ADMINS_DEMO = [
  {
    id: '4',
    name: 'Laura García',
    email: 'laura@tempos.demo',
    adminPermissions: ['manage_users', 'manage_admins', 'manage_courses', 'manage_credits', 'view_reports'],
  },
];

export default function AdminAdministradoresRoute() {
  if (!tienePermiso('manage_admins')) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#DC2626', marginBottom: 12 }}>
          No tienes permiso para gestionar administradores.
        </Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: '#0284C7', fontWeight: '700' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <PantallaAdminAdministradores
      admins={ADMINS_DEMO}
      logs={[]}
      onGoBack={() => router.back()}
      onCreateAdmin={() => router.push('/(admin)/crear-admin')}
      onEditPermissions={(id) =>
        router.push({ pathname: '/(admin)/editar-permisos', params: { id } })
      }
    />
  );
}
