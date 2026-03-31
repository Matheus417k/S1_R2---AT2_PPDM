import {
  StyleSheet,
  Text
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Produtos() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>Produtos</Text>

      <Text style={styles.text}>• Usinagem de peças</Text>
      <Text style={styles.text}>• Conversão de medidas</Text>
      <Text style={styles.text}>• Orçamentos técnicos</Text>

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