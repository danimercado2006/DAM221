import { router } from 'expo-router';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import PantallaPerfilUsuario from '../../../screens/PantallaPerfilUsuario';
import { cerrarSesionActual } from '../../../services/usuariosService';

export default function PerfilRoute() {
  const cerrarSesion = () => {
    cerrarSesionActual();
    router.replace('/(auth)/login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <PantallaPerfilUsuario
        onNavigateEditProfile={() => router.push('/(usuario)/editar-perfil')}
        onNavigateAddSkill={() => router.push('/(usuario)/agregar-habilidad')}
        onNavigatePublishService={() => router.push('/(usuario)/publicar-curso')}
        onNavigateCourseManagement={() => router.push('/(usuario)/gestion-cursos')}
      />
      <TouchableOpacity style={styles.logoutBtn} onPress={cerrarSesion}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  logoutBtn: {
    marginHorizontal: 18,
    marginBottom: 14,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 13,
  },
});
