import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar, Animated } from 'react-native';

const arcanas = [
  { id: 0, nome: 'O Louco', descricao: 'O início da jornada, o caos primordial e o salto no escuro.' },
  { id: 1, nome: 'O Mago', descricao: 'Poder de manifestação, domínio sobre as palavras e a vontade absoluta.' },
  { id: 13, nome: 'A Morte', descricao: 'A transformação inevitável. O fim de um ciclo necessário para que outro renasça.' },
  { id: 16, nome: 'A Torre', descricao: 'A ruína de falsas estruturas e a quebra de uma honra outrora inabalável.' },
  { id: 21, nome: 'O Mundo', descricao: 'A conclusão da grande obra, o fechamento do círculo e a harmonia final.' }
];

export default function TelaGrimorio() {
  const [arcanaAtual, setArcanaAtual] = useState<{id: number, nome: string, descricao: string} | null>(null);
  const [fadeAnim] = useState(new Animated.Value(1));

  const invocarArcana = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      const randomIndex = Math.floor(Math.random() * arcanas.length);
      setArcanaAtual(arcanas[randomIndex]);
      
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      
      <Text style={styles.title}>Grimório das Arcanas</Text>
      
      <View style={styles.cardContainer}>
        {arcanaAtual ? (
          <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
            <Text style={styles.cardNumber}>{arcanaAtual.id === 0 ? '0' : arcanaAtual.id}</Text>
            <Text style={styles.cardTitle}>{arcanaAtual.nome}</Text>
            <View style={styles.divider} />
            <Text style={styles.cardDesc}>{arcanaAtual.descricao}</Text>
          </Animated.View>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>O véu está fechado.</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={invocarArcana}>
        <Text style={styles.buttonText}>Invocar Destino</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#8b0000',
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginBottom: 40,
    textShadowColor: 'rgba(139, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  cardContainer: {
    width: '100%',
    height: 400,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  card: {
    width: '85%',
    height: '100%',
    backgroundColor: '#1a1a1a',
    borderColor: '#d4af37',
    borderWidth: 2,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  emptyCard: {
    width: '85%',
    height: '100%',
    borderColor: '#333',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#555',
    fontFamily: 'serif',
    fontSize: 16,
    fontStyle: 'italic',
  },
  cardNumber: {
    fontSize: 48,
    color: '#d4af37',
    fontWeight: '300',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 32,
    color: '#e0e0e0',
    fontWeight: 'bold',
    fontFamily: 'serif',
    marginBottom: 15,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    width: '60%',
    backgroundColor: '#8b0000',
    marginBottom: 20,
  },
  cardDesc: {
    fontSize: 18,
    color: '#b0b0b0',
    textAlign: 'center',
    fontFamily: 'serif',
    lineHeight: 26,
  },
  button: {
    backgroundColor: '#8b0000',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4d4d',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
});