import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const WorkTypeSelector = ({ selectedType, onSelect }) => {
  const options = [
    {
      id: 'moto',
      label: 'Moto',
      icon: '🏍️',
      description: 'Motoboy de app',
    },
    {
      id: 'carro',
      label: 'Carro',
      icon: '🚗',
      description: 'Motorista de carro',
    },
    {
      id: 'ambos',
      label: 'Ambos',
      icon: '🚙',
      description: 'Trabalho com moto e carro',
    },
  ];

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = selectedType === option.id;
        
        return (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.optionButton,
              isSelected && styles.optionButtonSelected,
              index > 0 && styles.optionButtonMargin,
            ]}
            onPress={() => onSelect(option.id)}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>{option.icon}</Text>
              <View style={styles.optionTextContainer}>
                <Text
                  style={[
                    styles.optionLabel,
                    isSelected && styles.optionLabelSelected,
                  ]}
                >
                  {option.label}
                </Text>
                <Text
                  style={[
                    styles.optionDescription,
                    isSelected && styles.optionDescriptionSelected,
                  ]}
                >
                  {option.description}
                </Text>
              </View>
              {isSelected && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // gap não está disponível em todas as versões, usando marginBottom nos filhos
  },
  optionButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 100,
    justifyContent: 'center',
  },
  optionButtonMargin: {
    marginTop: 16,
  },
  optionButtonSelected: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  optionLabelSelected: {
    color: '#2E7D32',
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
  },
  optionDescriptionSelected: {
    color: '#4CAF50',
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default WorkTypeSelector;

