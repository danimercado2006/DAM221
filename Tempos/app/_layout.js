import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { inicializarBD } from '../database/database';

export default function RootLayout() {
  const [baseLista, setBaseLista] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const iniciar = async () => {
      try {
        await inicializarBD();
        setBaseLista(true);
        console.log('Base de datos inicializada correctamente');
      } catch (err) {
        console.error('Error al inicializar SQLite:', err);
        setError(true);
      }
    };

    iniciar();
  }, []);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ color: '#DC2626', fontWeight: '700' }}>
          Error al conectar con la base de datos.
        </Text>
      </View>
    );
  }

  if (!baseLista) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0284C7" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
