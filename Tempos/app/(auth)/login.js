import { router } from 'expo-router';
import PantallaIniciarSesion from '../../screens/PantallaIniciarSesion';
import { esAdmin } from '../../services/usuariosService';

export default function LoginRoute() {
  const manejarExito = (sesion) => {
    if (esAdmin(sesion)) {
      router.replace('/(admin)/(tabs)/dashboard');
    } else {
      router.replace('/(usuario)/(tabs)/inicio');
    }
  };

  return (
    <PantallaIniciarSesion
      onNavigateRegister={() => router.push('/(auth)/registro')}
      onNavigateForgot={() => router.push('/(auth)/recuperar-contrasena')}
      onLoginSuccess={manejarExito}
    />
  );
}
