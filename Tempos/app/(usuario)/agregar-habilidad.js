import { router } from 'expo-router';
import PantallaAgregarHabilidad from '../../screens/PantallaAgregarHabilidad';

const irATab = (tab) => {
  if (tab === 'Inicio') router.replace('/(usuario)/(tabs)/inicio');
  if (tab === 'Buscar') router.replace('/(usuario)/(tabs)/buscar');
  if (tab === 'Creditos') router.replace('/(usuario)/(tabs)/creditos');
  if (tab === 'Perfil') router.replace('/(usuario)/(tabs)/perfil');
};

export default function AgregarHabilidadRoute() {
  return (
    <PantallaAgregarHabilidad
      onNavigateBack={() => router.back()}
      onTabPress={irATab}
    />
  );
}
