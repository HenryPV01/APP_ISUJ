// screens/Admisiones.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Linking 
} from 'react-native';

export default function Admisiones() {
  const handleApplyNow = () => {
    // Aquí se podría abrir un enlace o navegar a un formulario
    Linking.openURL('https://itsjapon.edu.ec/');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Proceso de Admisión</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>
          Sigue estos pasos para aplicar al Instituto Superior Universitario Japón:
        </Text>

        <View style={styles.stepsContainer}>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Solicitud en línea</Text>
              <Text style={styles.stepDescription}>Completa el formulario en línea</Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Documentos requeridos</Text>
              <Text style={styles.stepDescription}>Envía los documentos necesarios</Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Entrevista</Text>
              <Text style={styles.stepDescription}>Rinde examen de Admisión</Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Resultados</Text>
              <Text style={styles.stepDescription}>Consulta los resultados en tu E-mail</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Documentos Requeridos</Text>
        <View style={styles.documentsCard}>
          <Text style={styles.documentItem}>• 4 Fotos tamaño carnet</Text>
          <Text style={styles.documentItem}>• 2 Copias a color de cédula de ciudadanía.</Text>
          <Text style={styles.documentItem}>• 2 Copias a color papeleta de votación.</Text>
          <Text style={styles.documentItem}>• 2 Copias a color título bachiller (notariado).</Text>
          <Text style={styles.documentItem}>• 2 Copias a color de acta de grado (notariado).</Text>
          <Text style={styles.documentItem}>• Pago de matrícula.</Text> 
        </View>

        <Text style={styles.sectionTitle}>Documentos Adicionales</Text>
        <View style={styles.datesCard}>
          <Text style={styles.dateLabel}>Nota: Estos documentos se deben presentar en un protector de hojas transparente dentro de un folder de cartón con vincha del color correspondiente a la carrera.</Text>
          <Text style={styles.dateLabel}></Text> 
          <Text style={styles.dateLabel}>- Parvularia: Anaranjado</Text>
          <Text style={styles.dateLabel}>- Mecánica Automotriz: Roja</Text>
          <Text style={styles.dateLabel}>- Estética Integral: Morada</Text>
          <Text style={styles.dateLabel}>- Turismo: Verde</Text>
          <Text style={styles.dateLabel}>- Gastronomía: Amarillo</Text>
          <Text style={styles.dateLabel}>- Administración de Empresas: Azul</Text>
          <Text style={styles.dateLabel}>- Desarrollo de software: Celeste</Text>
          <Text style={styles.dateLabel}>- Educación Inclusiva: Café</Text>
        </View>

        <TouchableOpacity style={styles.applyButton} onPress={handleApplyNow}>
          <Text style={styles.applyButtonText}>Aplicar Ahora</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    marginTop: 10,
  },
  stepsContainer: {
    marginBottom: 25,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  documentsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  documentItem: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 10,
  },
  datesCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  dateLabel: {
    fontSize: 16,
    color: '#000',
  },
  dateValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  applyButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});