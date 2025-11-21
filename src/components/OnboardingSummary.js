import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const OnboardingSummary = ({ data, onFinish }) => {
  const getWorkTypeLabel = (type) => {
    const labels = {
      moto: '🏍️ Motoboy',
      carro: '🚗 Motorista de carro',
      ambos: '🚙 Moto e carro',
    };
    return labels[type] || type;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🎉</Text>
      </View>

      <Text style={styles.title}>Tudo pronto!</Text>
      <Text style={styles.subtitle}>
        Revise suas informações antes de finalizar
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Tipo de trabalho:</Text>
          <Text style={styles.summaryValue}>
            {getWorkTypeLabel(data.workType)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Consumo:</Text>
          <Text style={styles.summaryValue}>
            {data.consumption?.kmPerLiter} km/l
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Preço combustível:</Text>
          <Text style={styles.summaryValue}>
            R$ {data.consumption?.fuelPrice?.toFixed(2)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Meta R$/km:</Text>
          <Text style={styles.summaryValue}>
            R$ {data.goals?.goalPerKm?.toFixed(2)}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Meta R$/h:</Text>
          <Text style={styles.summaryValue}>
            R$ {data.goals?.goalPerHour?.toFixed(2)}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Você vai continuar trabalhando normalmente.{'\n'}
          Em algum momento do dia, mande prints das corridas que você já fez.{'\n'}
          Eu vou analisar, calcular seu lucro real e te mostrar padrões para você tomar decisões melhores.
        </Text>

        <TouchableOpacity
          style={styles.finishButton}
          onPress={onFinish}
        >
          <Text style={styles.finishButtonText}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
  },
  iconContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  summaryCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 8,
  },
  footer: {
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  finishButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 18,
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
  finishButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default OnboardingSummary;

