import { StyleSheet, Text, View } from 'react-native';

function LabelStatus({ aktif }) {
  return (
    <Text style={[styles.teks, aktif && styles.aktif]}>
      {aktif ? 'Aktif' : 'Tidak aktif'}
    </Text>
  );
}

export default function App() {
  return (
    <View>
      <LabelStatus aktif={false} />
      <LabelStatus aktif={true} />
    </View>
  );
}

const styles = StyleSheet.create({
  teks: { fontSize: 16, color: '#111827' },
  aktif: { color: '#1d4ed8', fontWeight: 'bold' },
});