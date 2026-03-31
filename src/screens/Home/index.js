import {
  StyleSheet,
  Text,
  ScrollView,
  Pressable,
  Image
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

<Image 
  source={require('../../../assets/produtos/logo_rgb_cromatico.gif')}
  style={{ width: 150, height: 150 }}
/>
    
        <Text style={styles.title}>CCM Metalúrgica</Text>

       
        <Text style={styles.description}>
          A CCM Metalúrgica é uma empresa focada em precisão orçamentária,
          oferecendo soluções eficientes para usinagem e processos industriais.
        </Text>

       
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Produtos')}
        >
          <Text style={styles.buttonText}>Ver Produtos</Text>
        </Pressable>

        
        <Pressable
          style={[styles.button, { backgroundColor: '#00ff9f' }]}
          onPress={() => navigation.navigate('Contato')}
        >
          <Text style={styles.buttonText}>Contato</Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#0b0f14'
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00e0ff',
    marginBottom: 10
  },
  description: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#9ca3af'
  },
  button: {
    backgroundColor: '#00e0ff',
    padding: 15,
    borderRadius: 10,
    width: '80%',
    marginTop: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#0b0f14',
    fontWeight: 'bold'
  }
});