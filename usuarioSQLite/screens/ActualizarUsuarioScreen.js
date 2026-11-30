import React, { useState } from 'react';
import { SafeAreaView,View,Text, TextInput, Pressable, StyleSheet,} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { actualizarUsuarioService } from '../services/usuariosService';
import { router } from 'expo-router';


export default function ActualizarUsuarioScreen() {

  const params=useLocalSearchParams();

  const[nombre,setNombre]=useState(params.nombre);
  const[edad,setEdad]=useState(params.edad);
  const [errorNombre, setErrorNombre] = useState('');
  const [errorEdad, setErrorEdad] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');
  const actualizarUsuario = async () => {
    setErrorNombre('');
    setErrorEdad('');
    setMensajeExito('');

    try {
        await actualizarUsuarioService(
            params.id,
            nombre,
            edad
        );

        setMensajeExito('¡Usuario actualizado correctamente!');

        setTimeout(() => {
            router.back();
        }, 1000);

    } catch (error) {
        console.error('Error al actualizar usuario:', error);

        if (error.message.toLowerCase().includes('edad')) {
            setErrorEdad(error.message);
        } else {
            setErrorNombre(error.message);
        }
    }
};
  







  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>
      {mensajeExito !== '' && (
          <Text style={styles.exito}>
              {mensajeExito}
          </Text>
      )}

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />
        {errorNombre !== '' && (
            <Text style={styles.error}>
                {errorNombre}
            </Text>
        )}

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />
        {errorEdad !== '' && (
            <Text style={styles.error}>
                {errorEdad}
            </Text>
        )}

        <Pressable
          style={styles.boton}
          onPress={actualizarUsuario}
        >
          <Text style={styles.textoBoton}>
            Guardar cambios
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },
  error: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: -15,
    marginBottom: 15,
},

exito: {
    color: '#16A34A',
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 8,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
},

});