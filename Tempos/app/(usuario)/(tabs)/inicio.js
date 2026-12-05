import { router } from 'expo-router';
import PantallaInicio from '../../../screens/PantallaInicio';

export default function InicioRoute() {
  return (
    <PantallaInicio
      hideBottomNav={true}
      onNavigateSearch={() => router.replace('/(usuario)/(tabs)/buscar')}
      onNavigateCredits={() => router.replace('/(usuario)/(tabs)/creditos')}
      onNavigateProfile={() => router.replace('/(usuario)/(tabs)/perfil')}
      onNavigateAddSkill={() => router.push('/(usuario)/agregar-habilidad')}
      onOpenService={(id) =>
        router.push({ pathname: '/(usuario)/(tabs)/buscar', params: { id } })
      }
    />
  );
}
