import { Redirect, Stack } from 'expo-router';
import { obtenerSesionActual } from '../../services/usuariosService';

export default function UsuarioLayout() {
  const sesion = obtenerSesionActual();

  if (!sesion) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
