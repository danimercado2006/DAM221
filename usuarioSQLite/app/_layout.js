import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { View, ActivityIndicator, Text } from 'react-native';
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

            } catch (error) {
                console.error('Error al inicializar SQLite:', error);
                setError(true);
            }
        };

        iniciar();

    }, []);

    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Error al conectar con la base de datos.</Text>
            </View>
        );
    }

    if (!baseLista) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <Stack>
            <Stack.Screen
                name="(tabs)"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="detalle"
                options={{ title: "Detalle Usuario" }}
            />

            <Stack.Screen
                name="actualizar"
                options={{ title: "Actualizar Usuario" }}
            />
        </Stack>
    );
}
    


