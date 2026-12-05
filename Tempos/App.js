import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { inicializarBD, verificarTablasBD } from './database/database';
import MenuScreen from './screens/MenuScreen';

export default function App() {
  const [baseLista, setBaseLista] = useState(false);
  const [error, setError] = useState(false);
  const [tablas, setTablas] = useState([]);

  useEffect(() => {
    const iniciar = async () => {
      try {
        await inicializarBD();
        const listaTablas = await verificarTablasBD();
        setTablas(listaTablas);
        setBaseLista(true);
        console.log('Base de datos inicializada correctamente. Tablas:', listaTablas);
      } catch (err) {
        console.error('Error al inicializar SQLite:', err);
        setError(true);
      }
    };

    iniciar();
  }, []);

  if (error) {
    return (
      <View style={styles.estadoContainer}>
        <Text style={styles.errorText}>Error al conectar con la base de datos.</Text>
      </View>
    );
  }

  if (!baseLista) {
    return (
      <View style={styles.estadoContainer}>
        <ActivityIndicator size="large" color="#0284C7" />
        <Text style={styles.cargandoText}>Inicializando base de datos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MenuScreen tablasBD={tablas} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  estadoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 20,
  },
  cargandoText: {
    marginTop: 12,
    fontSize: 14,
    color: '#475569',
  },
  errorText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#DC2626',
    textAlign: 'center',
  },
});
