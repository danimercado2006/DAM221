import { router } from 'expo-router';
import PantallaRecuperarContrasena from '../../screens/PantallaRecuperarContrasena';

export default function RecuperarContrasenaRoute() {
  return (
    <PantallaRecuperarContrasena
      onNavigateBack={() => router.back()}
      onNavigateLogin={() => router.replace('/(auth)/login')}
    />
  );
}
