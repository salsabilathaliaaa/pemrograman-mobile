import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  let panjang = 0;
  let lebar = 0;
  const [jawab, setJawab] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Halo Salsa</Text>
      <Text style={styles.judul}>Hitung Luas Persegi Panjang</Text>

      <Text>Input Panjang:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(x) => panjang = Number(x)}
      />

      <Text>Input Lebar:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        onChangeText={(x) => lebar = Number(x)}
      />

      <Button title="Hitung" onPress={() => setJawab(panjang * lebar)} />

     <Text>Jawab: {jawab} m²</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 5,
  },
  
  judul : {
    fontWeight: 'bold',
    fontSize: 20,
  }
});