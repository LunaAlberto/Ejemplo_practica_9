import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ImageBackground } from 'react-native';
import { useState, useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function App() {

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {

    setTimeout(() => {

      setIsReady(true);

      SplashScreen.hideAsync();

    }, 3000);

  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <ImageBackground
      source={require('./assets/british_petroleum.png')}
      style={styles.container}
      imageStyle={styles.imagen}
      resizeMode="contain"
      onLoad={() => console.log('Imagen cargada')}
      onError={() => console.log('Error al cargar imagen')}
    >
      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  imagen: {
    borderRadius: 20,
  },
});