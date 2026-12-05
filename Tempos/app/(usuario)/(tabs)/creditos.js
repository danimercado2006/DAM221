import { router } from 'expo-router';
import PantallaMisCreditos from '../../../screens/PantallaMisCreditos';

export default function CreditosRoute() {
  return (
    <PantallaMisCreditos
      hideBottomNav={true}
      onNavigateHome={() => router.replace('/(usuario)/(tabs)/inicio')}
      onNavigateSearch={() => router.replace('/(usuario)/(tabs)/buscar')}
      onNavigateProfile={() => router.replace('/(usuario)/(tabs)/perfil')}
    />
  );
}
