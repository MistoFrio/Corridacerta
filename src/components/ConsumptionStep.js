import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

const ConsumptionStep = ({ onNext, initialData }) => {
  const [kmPerLiter, setKmPerLiter] = useState(initialData?.kmPerLiter || '');
  const [fuelPrice, setFuelPrice] = useState(initialData?.fuelPrice || '');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!kmPerLiter || parseFloat(kmPerLiter) <= 0) {
      newErrors.kmPerLiter = 'Digite um consumo válido (ex: 30)';
    }
    
    if (!fuelPrice || parseFloat(fuelPrice) <= 0) {
      newErrors.fuelPrice = 'Digite um preço válido (ex: 5.50)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext({
        kmPerLiter: parseFloat(kmPerLiter),
        fuelPrice: parseFloat(fuelPrice),
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Consumo médio (km por litro)</Text>
      <TextInput
        style={[styles.input, errors.kmPerLiter && styles.inputError]}
        placeholder="Ex: 30"
        keyboardType="numeric"
        value={kmPerLiter}
        onChangeText={(text) => {
          setKmPerLiter(text);
          if (errors.kmPerLiter) {
            setErrors({ ...errors, kmPerLiter: null });
          }
        }}
      />
      {errors.kmPerLiter && (
        <Text style={styles.errorText}>{errors.kmPerLiter}</Text>
      )}
      <Text style={styles.hint}>Quantos quilômetros você roda com 1 litro de combustível?</Text>

      <View style={styles.spacer} />

      <Text style={styles.label}>Preço médio do combustível (R$)</Text>
      <TextInput
        style={[styles.input, errors.fuelPrice && styles.inputError]}
        placeholder="Ex: 5.50"
        keyboardType="decimal-pad"
        value={fuelPrice}
        onChangeText={(text) => {
          setFuelPrice(text);
          if (errors.fuelPrice) {
            setErrors({ ...errors, fuelPrice: null });
          }
        }}
      />
      {errors.fuelPrice && (
        <Text style={styles.errorText}>{errors.fuelPrice}</Text>
      )}
      <Text style={styles.hint}>Preço médio do litro de combustível na sua região</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, (!kmPerLiter || !fuelPrice) && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!kmPerLiter || !fuelPrice}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: '#f44336',
    backgroundColor: '#ffebee',
  },
  errorText: {
    color: '#f44336',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  hint: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    lineHeight: 20,
  },
  spacer: {
    height: 32,
  },
  buttonContainer: {
    marginTop: 'auto',
    paddingTop: 20,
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
  buttonDisabled: {
    backgroundColor: '#cccccc',
    shadowOpacity: 0,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ConsumptionStep;

