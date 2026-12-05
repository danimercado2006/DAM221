import { router, useLocalSearchParams } from 'expo-router';
import PantallaEvaluarCurso from '../../screens/PantallaEvaluarCurso';

export default function EvaluarCursoRoute() {
  const { id } = useLocalSearchParams();

  return (
    <PantallaEvaluarCurso
      course={{ id: id || '1', title: 'Introducción al diseño gráfico' }}
      request={{
        instructorRating: 5,
        instructorComment: 'Excelente participación durante las sesiones.',
      }}
      onSubmitEvaluation={() => router.back()}
      onSkip={() => router.back()}
    />
  );
}
