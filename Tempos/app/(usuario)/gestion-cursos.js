import { router } from 'expo-router';
import PantallaGestionCursos from '../../screens/PantallaGestionCursos';

const CURSOS_EJEMPLO = [
  { id: '2', title: 'Fundamentos de programación', status: 'programado', credits: 3 },
];

const SOLICITUDES_EJEMPLO = [
  {
    id: '2',
    courseId: '2',
    courseTitle: 'Fundamentos de programación',
    message: 'Quiero aprender programación',
    status: 'solicitud_pendiente',
  },
];

export default function GestionCursosRoute() {
  return (
    <PantallaGestionCursos
      courses={CURSOS_EJEMPLO}
      requests={SOLICITUDES_EJEMPLO}
      onGoBack={() => router.back()}
      onOpenFinalize={(id) =>
        router.push({ pathname: '/(usuario)/finalizar-curso', params: { id } })
      }
      onOpenEvaluate={(id) =>
        router.push({ pathname: '/(usuario)/evaluar-curso', params: { id } })
      }
    />
  );
}
