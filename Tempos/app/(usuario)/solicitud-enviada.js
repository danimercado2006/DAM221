import { router, useLocalSearchParams } from 'expo-router';
import PantallaSolicitudEnviada from '../../screens/PantallaSolicitudEnviada';

export default function SolicitudEnviadaRoute() {
  const { titulo, instructor, creditos } = useLocalSearchParams();

  return (
    <PantallaSolicitudEnviada
      course={{
        title: titulo || 'Curso Tempos',
        credits: Number(creditos) || 2,
      }}
      instructorName={instructor || 'Instructor'}
      onNavigateHome={() => router.replace('/(usuario)/(tabs)/inicio')}
      onNavigateRequests={() => router.replace('/(usuario)/gestion-cursos')}
    />
  );
}
