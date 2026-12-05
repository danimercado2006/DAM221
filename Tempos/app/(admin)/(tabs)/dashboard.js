import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PantallaAdminPanel from '../../../screens/PantallaAdminPanel';
import { cerrarSesionActual, tienePermiso } from '../../../services/usuariosService';

const irATabAdmin = (tab) => {
  if (tab === 'Dashboard') router.replace('/(admin)/(tabs)/dashboard');
  if (tab === 'Usuarios') router.replace('/(admin)/(tabs)/usuarios');
  if (tab === 'Cursos') router.replace('/(admin)/(tabs)/cursos');
  if (tab === 'Creditos') router.replace('/(admin)/(tabs)/creditos');
  if (tab === 'Servicios') router.push('/(admin)/categorias-servicios');
  if (tab === 'Intercambios') router.push('/(admin)/intercambios');
  if (tab === 'Reportes') router.replace('/(admin)/(tabs)/reportes');
};

export default function AdminDashboardRoute() {
  const cerrarSesion = () => {
    cerrarSesionActual();
    router.replace('/(auth)/login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <PantallaAdminPanel hideBottomNav={true} onTabPress={irATabAdmin} />
      <View style={styles.quickBar}>
        {tienePermiso('manage_courses') && (
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => router.push('/(admin)/categorias-servicios')}
          >
            <Text style={styles.quickText}>Categorías</Text>
          </TouchableOpacity>
        )}
        {tienePermiso('view_reports') && (
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => router.push('/(admin)/intercambios')}
          >
            <Text style={styles.quickText}>Intercambios</Text>
          </TouchableOpacity>
        )}
        {tienePermiso('manage_admins') && (
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => router.push('/(admin)/administradores')}
          >
            <Text style={styles.quickText}>Admins</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.logoutBtn} onPress={cerrarSesion}>
          <Text style={styles.logoutText}>Salir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  quickBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  quickBtn: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  quickText: {
    color: '#0369A1',
    fontSize: 12,
    fontWeight: '700',
  },
  logoutBtn: {
    marginLeft: 'auto',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  logoutText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '700',
  },
});
