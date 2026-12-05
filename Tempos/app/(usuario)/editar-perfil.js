import { router } from 'expo-router';
import PantallaEditarPerfil from '../../screens/PantallaEditarPerfil';

const irATab = (tab) => {
  if (tab === 'Inicio') router.replace('/(usuario)/(tabs)/inicio');
  if (tab === 'Buscar') router.replace('/(usuario)/(tabs)/buscar');
  if (tab === 'Creditos') router.replace('/(usuario)/(tabs)/creditos');
  if (tab === 'Perfil') router.replace('/(usuario)/(tabs)/perfil');
};

export default function EditarPerfilRoute() {
  return (
    <PantallaEditarPerfil
      onNavigateBack={() => router.back()}
      onSaveProfile={() => router.back()}
      onTabPress={irATab}
    />
  );
}
