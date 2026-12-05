import { router } from 'expo-router';
import PantallaBuscarServicios from '../../../screens/PantallaBuscarServicios';

export default function BuscarRoute() {
  return (
    <PantallaBuscarServicios
      onNavigateBack={() => router.back()}
      onNavigateHome={() => router.replace('/(usuario)/(tabs)/inicio')}
      onNavigateCredits={() => router.replace('/(usuario)/(tabs)/creditos')}
      onNavigateProfile={() => router.replace('/(usuario)/(tabs)/perfil')}
      onRequestService={(servicio) =>
        router.push({
          pathname: '/(usuario)/solicitud-enviada',
          params: {
            titulo: servicio?.title || 'Curso Tempos',
            instructor: servicio?.author || 'Instructor',
            creditos: String(servicio?.credits || 1),
          },
        })
      }
    />
  );
}
