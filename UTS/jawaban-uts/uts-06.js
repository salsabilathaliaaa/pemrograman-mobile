import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function DaftarTugas() {
  const [tugas, setTugas] = useState(['Laporan Praktikum 3']);

  const tambahTugas = () => {
    // tugas.push('Revisi Laporan Praktikum 3');
    setTugas(tugas);
  };

  return (
    <View>
      <Text>Jumlah tugas: {tugas.length}</Text>
      <Pressable onPress={tambahTugas}>
        <Text>Tambah tugas</Text>
      </Pressable>
      {tugas.map{(item, index)}}
    </View>
  );
}

// Dijalankannya di npx create-expo-app jawaban-uts --template blank