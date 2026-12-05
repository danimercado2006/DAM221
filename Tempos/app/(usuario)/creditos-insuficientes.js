import { router } from 'expo-router';
import PantallaCreditosInsuficientes from '../../screens/PantallaCreditosInsuficientes';

export default function CreditosInsuficientesRoute() {
  return (
    <PantallaCreditosInsuficientes
      onNavigateBack={() => router.back()}
      onNavigateCredits={() => router.replace('/(usuario)/(tabs)/creditos')}
    />
  );
}
