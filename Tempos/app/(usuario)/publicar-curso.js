import { router } from 'expo-router';
import PantallaPublicarServicio from '../../screens/PantallaPublicarServicio';

export default function PublicarCursoRoute() {
  return (
    <PantallaPublicarServicio
      onNavigateBack={() => router.back()}
      onPublishSuccess={() => router.replace('/(usuario)/gestion-cursos')}
      onNavigateHome={() => router.replace('/(usuario)/(tabs)/inicio')}
      onNavigateSearch={() => router.replace('/(usuario)/(tabs)/buscar')}
      onNavigateCredits={() => router.replace('/(usuario)/(tabs)/creditos')}
      onNavigateProfile={() => router.replace('/(usuario)/(tabs)/perfil')}
    />
  );
}
