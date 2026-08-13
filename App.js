import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Aula do professor Mário</Text>
      <Text style={styles.subtitulo}>Aula de Aplicativo</Text>
      <Text style={styles.paragrafo}>
        Aula do professor Mário
      </Text>
      <Text Style={styles.textDestaque}>
        Texto com várias configurações:
        {"\n"}- Tamanho grande{"\n"}- Negrito{"\n"}- Substitução de cor{"\n"}- Sombreamento
      </Text>

      <text style={styles.rodape}>Feito com esforço para aprendermos React Native</text>
      <StatusBar style="auto" />
    </View>
  ); 
}

const styles = StyleSheet.create({
 container: {
  flex: 1, padding: 20, alignitems: 'center', backgroundColor: '#f5f5f5',
 },

titulo: {
  fontSize: 28, fontWeight: 'bold', color: '#4CAF50', marginTop: 20, marginBottom: 30,
},

subtitulo: {
  fontSize: 20, color: '#555', marginBottom: 150,
},

paragrafo: {
  fontSize: 16, color: '#333', textAlign: 'center', marginHorizontal: 10, lineHeight: 24,
},

textoDestaque: {
  fontSize: 18, fontWeight: 'bold', color: '#FF5722', textAlign: 'center', textShadowColor: '#000',
  textShadowOffset: { width: 2, height: 2 }, textShadowRadius: 3,  marginVertical: 20,
},

rodape: {
  fontSize: 14, color: '#888', fontStyle: 'italic', textAlign: 'center',
},

});

