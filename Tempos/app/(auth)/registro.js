import { router } from 'expo-router';
import PantallaRegistro from '../../screens/PantallaRegistro';

export default function RegistroRoute() {
  return (
    <PantallaRegistro
      onNavigateLogin={() => router.replace('/(auth)/login')}
      onRegisterSuccess={() => router.replace('/(usuario)/(tabs)/inicio')}
    />
  );
}
