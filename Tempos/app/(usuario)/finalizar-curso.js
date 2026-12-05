import { router, useLocalSearchParams } from 'expo-router';
import PantallaFinalizarCurso from '../../screens/PantallaFinalizarCurso';

export default function FinalizarCursoRoute() {
  const { id } = useLocalSearchParams();

  return (
    <PantallaFinalizarCurso
      course={{
        id: id || '2',
        title: 'Fundamentos de programación',
        description: 'Conceptos básicos de programación',
        credits: 3,
      }}
      acceptedRequests={[{ id: '1', participantName: 'Roberto Hernández' }]}
      onGoBack={() => router.back()}
      onConfirmFinalize={() => router.back()}
    />
  );
}
