import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const WhatsAppStep = ({ onNext }) => {
  const whatsappNumber = '+55 11 99999-9999'; // Placeholder

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📱</Text>
      </View>

      <Text style={styles.title}>Conecte seu WhatsApp</Text>
      <Text style={styles.description}>
        Para enviar prints das suas corridas, você precisa conectar seu WhatsApp ao Corrida Certa.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Número do Corrida Certa</Text>
        <View style={styles.numberContainer}>
          <Text style={styles.number}>{whatsappNumber}</Text>
        </View>
        <Text style={styles.instructions}>
          1. Salve este número como "Corrida Certa" no seu WhatsApp{'\n'}
          2. Envie uma mensagem "Olá" para começar
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={onNext}
        >
          <Text style={styles.buttonText}>Já conectei, continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    marginBottom: 32,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  numberContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderStyle: 'dashed',
  },
  number: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    textAlign: 'center',
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginTop: 'auto',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default WhatsAppStep;

