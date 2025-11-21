import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import WorkTypeSelector from '../components/WorkTypeSelector';
import ConsumptionStep from '../components/ConsumptionStep';
import GoalsStep from '../components/GoalsStep';
import WhatsAppStep from '../components/WhatsAppStep';
import OnboardingSummary from '../components/OnboardingSummary';

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState({
    workType: null,
    consumption: null,
    goals: null,
  });

  const totalSteps = 4;

  const handleWorkTypeSelect = (type) => {
    setOnboardingData({ ...onboardingData, workType: type });
  };

  const handleConsumptionNext = (data) => {
    setOnboardingData({ ...onboardingData, consumption: data });
    setCurrentStep(3);
  };

  const handleGoalsNext = (data) => {
    setOnboardingData({ ...onboardingData, goals: data });
    setCurrentStep(4);
  };

  const handleWhatsAppNext = () => {
    setCurrentStep(5); // Resumo
  };

  const handleFinish = () => {
    console.log('Onboarding finalizado:', onboardingData);
    // Aqui você pode navegar para a tela principal ou salvar os dados
    alert('Onboarding concluído! 🎉');
  };

  const handleContinue = () => {
    if (currentStep === 1 && onboardingData.workType) {
      setCurrentStep(2);
    }
  };

  const getProgressWidth = () => {
    if (currentStep === 5) return '100%';
    return `${(currentStep / totalSteps) * 100}%`;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <Text style={styles.stepTitle}>Qual é o seu tipo de trabalho?</Text>
            <Text style={styles.stepDescription}>
              Selecione a opção que melhor descreve como você trabalha
            </Text>
            <WorkTypeSelector
              selectedType={onboardingData.workType}
              onSelect={handleWorkTypeSelect}
            />
            {onboardingData.workType && (
              <View style={styles.footer}>
                <TouchableOpacity
                  style={styles.continueButton}
                  onPress={handleContinue}
                >
                  <Text style={styles.continueButtonText}>Continuar</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        );

      case 2:
        return (
          <>
            <Text style={styles.stepTitle}>Consumo e combustível</Text>
            <Text style={styles.stepDescription}>
              Precisamos saber sobre o consumo do seu veículo para calcular seus custos
            </Text>
            <ConsumptionStep
              onNext={handleConsumptionNext}
              initialData={onboardingData.consumption}
            />
          </>
        );

      case 3:
        return (
          <>
            <Text style={styles.stepTitle}>Suas metas pessoais</Text>
            <Text style={styles.stepDescription}>
              Defina suas metas para que possamos te ajudar a alcançá-las
            </Text>
            <GoalsStep
              onNext={handleGoalsNext}
              initialData={onboardingData.goals}
            />
          </>
        );

      case 4:
        return (
          <>
            <Text style={styles.stepTitle}>Conecte seu WhatsApp</Text>
            <Text style={styles.stepDescription}>
              Para enviar prints das suas corridas
            </Text>
            <WhatsAppStep onNext={handleWhatsAppNext} />
          </>
        );

      case 5:
        return (
          <OnboardingSummary
            data={onboardingData}
            onFinish={handleFinish}
          />
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {currentStep !== 5 && (
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>🏍️ Corrida Certa</Text>
            <Text style={styles.subtitle}>Vamos começar sua jornada!</Text>
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.progressText}>
              Etapa {currentStep} de {totalSteps}
            </Text>
          </View>

          {/* Step Content */}
          <View style={styles.stepContent}>
            {renderStepContent()}
          </View>
        </View>
      )}

      {currentStep === 5 && (
        <OnboardingSummary
          data={onboardingData}
          onFinish={handleFinish}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: 40,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  footer: {
    paddingTop: 20,
    paddingBottom: 10,
  },
  continueButton: {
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
  continueButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});
