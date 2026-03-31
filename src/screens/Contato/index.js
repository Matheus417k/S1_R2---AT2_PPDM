import {
  StyleSheet,
  Text
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Contato() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Contato</Text>

      <Text style={styles.text}>Email: contato@ccm.com</Text>
      <Text style={styles.text}>Telefone: (19) 99999-9999</Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0f14',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 22,
    color: '#00e0ff',
    marginBottom: 20
  },
  text: {
    color: '#ffffff',
    marginBottom: 10
  }
});