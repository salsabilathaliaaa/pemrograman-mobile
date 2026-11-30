import { View, Image, StyleSheet } from 'react-native';

export default function LogoKampus() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'}}>
      <Image
        source={{ uri: 'https://ibbi.ac.id/wp-content/uploads/2022/10/cropped-ibbi_logo-300x300.png' }}
        style={styles.logo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    borderRadius: 8,
    width: 100,
    height: 100,
  },
});