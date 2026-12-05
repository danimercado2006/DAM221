import { Redirect, Stack } from 'expo-router';
import { esAdmin, obtenerSesionActual } from '../../services/usuariosService';

export default function AdminLayout() {
  const sesion = obtenerSesionActual();

  if (!sesion) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!esAdmin(sesion)) {
    return <Redirect href="/(usuario)/(tabs)/inicio" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
