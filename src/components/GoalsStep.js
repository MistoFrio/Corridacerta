import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

const GoalsStep = ({ onNext, initialData }) => {
  const [goalPerKm, setGoalPerKm] = useState(initialData?.goalPerKm || '');
  const [goalPerHour, setGoalPerHour] = useState(initialData?.goalPerHour || '');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!goalPerKm || parseFloat(goalPerKm) <= 0) {
      newErrors.goalPerKm = 'Digite uma meta válida (ex: 2.50)';
    }
    
    if (!goalPerHour || parseFloat(goalPerHour) <= 0) {
      newErrors.goalPerHour = 'Digite uma meta válida (ex: 30)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext({
        goalPerKm: parseFloat(goalPerKm),
        goalPerHour: parseFloat(goalPerHour),
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Meta de ganho por km (R$/km)</Text>
      <TextInput
        style={[styles.input, errors.goalPerKm && styles.inputError]}
        placeholder="Ex: 2.50"
        keyboardType="decimal-pad"
        value={goalPerKm}
        onChangeText={(text) => {
          setGoalPerKm(text);
          if (errors.goalPerKm) {
            setErrors({ ...errors, goalPerKm: null });
          }
        }}
      />
      {errors.goalPerKm && (
        <Text style={styles.errorText}>{errors.goalPerKm}</Text>
      )}
      <Text style={styles.hint}>
        Valor mínimo por quilômetro que você considera aceitável
      </Text>

      <View style={styles.spacer} />

      <Text style={styles.label}>Meta de ganho por hora (R$/h)</Text>
      <TextInput
        style={[styles.input, errors.goalPerHour && styles.inputError]}
        placeholder="Ex: 30"
        keyboardType="numeric"
        value={goalPerHour}
        onChangeText={(text) => {
          setGoalPerHour(text);
          if (errors.goalPerHour) {
            setErrors({ ...errors, goalPerHour: null });
          }
        }}
      />
      {errors.goalPerHour && (
        <Text style={styles.errorText}>{errors.goalPerHour}</Text>
      )}
      <Text style={styles.hint}>
        Quanto você quer ganhar por hora trabalhada?
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, (!goalPerKm || !goalPerHour) && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!goalPerKm || !goalPerHour}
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

export default GoalsStep;

