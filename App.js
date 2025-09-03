import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';

export default function App() {
  const [pagina, setPagina] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <Header pagina={pagina} setPagina={setPagina}/>
     <ScrollView contentContainerStyle={styles.container}>
      {pagina === 'home' && <Home />}
      {pagina === 'login' && <Sobre />}
      {pagina === 'login' && <Servicos />}
      {pagina === 'login' && <Contato />}
      
     </ScrollView>
     <Footer />
    </SafeAreaView>
);
}
function Header({ pagina, setPagina }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Ecosus</Text>
      <View style={styles.nav}>
        {["Home", "Login", "Servicos", "Contato"].map((item, index) => (
          <TouchableOpacity 
          key={p} 
             style={[styles.navButtonText, pagina === p && styles.navButtonActive]}
             onPress={() => setPagina(p)}
             >
             <Text style={styles.navButtonText}>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
          </TouchableOpacity>
        ))}
        </View>
      </View>
  );
}
function Home() {
  return (
    <View style={styles.section}>
      <Text style={styles.section}>Bem-vindo ao Ecosus</Text>
      <Text>Seja bem-vindo à Ecosus, conectando você à natureza, respeitando nossas raízes.</Text>
      </View>
  );
}

function Sobre() {
  return (
    <View style={styles.section}>
      <Text style={styles.section}>Sobre</Text>
      <Text>Somos uma empresa que promove a sustentabilidade e a preservação da natureza.</Text>
      </View>
  );
}

function Servicos() {
  return (
    <View style={styles.section}>
      <Text style={styles.section}>Servicos</Text>
      <Text>Oferecemos serviços de sustentabilidade e preservação da natureza por meio de uma imersão dos nossos clientes dentro de reservas florestais</Text>
      </View>
  );
}

function Contato() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
}

function enviar() {
  if (!nome || !email || !mensagem) {
    Alert.alert('Preencha todos os campos!');
    return;
  }
  Alert.alert('Mensagem enviada com sucesso!',`Obrigado, ${nome}! Retornamremos em breve!`);
    setNome('');
    setEmail('');
    setMensagem('');
}

return (
  <View style={styles.section}>
    <Text style={styles.section}>Contato</Text>
    <TextInput
      style={styles.input}
      placeholder="Nome"
      value={nome}
      onChangeText={setNome}
    />
    <TextInput
      style={styles.input}
      placeholder="Email"
      value={email}
      onChangeText={setEmail}
      keyboardType="email-address"
    />
    <TextInput
      style={[styles.input, {height: 100}]}
      placeholder="Mensagem"
      value={mensagem}
      onChangeText={setMensagem}
      multiline
    />
    <TouchableOpacity onPress={enviar}>
      <Text>Enviar</Text>
    </TouchableOpacity>
  </View>
);

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={{color: 'white'}}>2025 Ecosus. Todos os direitos reservados.</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fa',
  },
  header: {
    backgroundColor: '#3b5998',
    padding: 40,
    alignContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12
  },
  nav: { 
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  navButton: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  navButtonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  navButtonActive: {
    backgroundColor: '#3b5998',
  },
  section: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  footer: {
    backgroundColor: '#3b5998',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

      
    

