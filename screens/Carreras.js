// screens/Carreras.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Pressable,
  Modal,
  Button,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Carreras() {
  const [searchText, setSearchText] = useState('');
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalCareer, setModalCareer] = useState(null);

  const careers = [
    {
      id: 1,
    title: 'Area de Salud',
    description: 
    `- Tecnicatura Superior en Enfermería.
    - Tecnicatura Superior en Odontología.
    - Tecnología en Rehabilitación Física. 
    - Tecnología Superior en Entrenamiento Deportivo.`,
    icon: 'heart',
    modalDesc: `Las carreras del área de salud incluyen:
    - Modalidad: Presencial
     - Prácticas: Hospitales y clínicas
     - Enfoque: Bienestar y rehabilitación
     - Duración: 2 años (4 semestres)`,
    image: require('../img/salud.webp')
  },
    {
      id: 2,
      title: 'Area de Administración',
      description: 
`- Tecnología Superior Universitaria en Administración de Empresas e Inteligencia de Negocios.
- Tecnología Superior en Administración.
- Tecnología Superior en Contabilidad.
- Tecnología Superior en Gestión del Talento Humano.
- Tecnología Superior en Marketing.
- Tecnología Superior en Gestión de la Información, Archivos y Bibliotecas.
- Tecnología Superior Universitaria en Desarrollo e Innovación Empresarial.`,
      icon: 'briefcase',
      modalDesc: `Las carreras del área de Administración incluyen:
    - Modalidad: Online.
     - Formación: Gestión y herramientas.
     - Enfoque: Emprendimiento y liderazgo.
     - Duración: 6 semestres.`,
    image: require('../img/admin.webp')
    },
    {
      id: 3,
      title: 'Area de Educación',
      description: 
      `- Tecnología en Asistencia en Educación Inclusiva.
      - Tecnología en Educación Inicial.
      - Tecnología en Educación Básica.`,
      icon: 'school',
      modalDesc: `Las carreras del Área de Educación incluyen:
    - Enfoque: Formación docente e inclusión.
     - Modalidad: Presencial.
     - Campo: Niveles inicial y básico.
     - Duración: 2 años (4 semestres).`,
     image: require('../img/edu.webp')
    },
    {
      id: 4,
      title: 'Area Técnica',
      description: 
      `- Tecnología Superior en Inteligencia Artificial
    - Tecnología Superior en Desarrollo de Software
    - Tecnología Superior en Mecánica Automotriz
    - Tecnología Superior en Electricidad`,
      icon: 'construct',
      modalDesc: `Las carreras del Área Técnica:
     - Especialización: Alta demanda tecnológica.
     - Modalidad: Presencial y Online.
     - Enfoque: Soluciones industriales.
     - Duración: 2 años (4 semestres)`,
    image: require('../img/tecnico.webp')
    },
    {
      id: 5,
      title: 'Área de Servicios',
      description: 
      `- Tecnología Superior en Gastronomía
      - Tecnología Superior en Estética Integral
      - Tecnología Superior en Seguridad Integral (Solo Sede Ambato)
      - Tecnología Superior Universitaria en Gastronomía`,
      icon: 'people',
      modalDesc: `Las carreras del Área de Servicios:
     - Sectores: Gastronomía, estética, seguridad.
     - Modalidad: Presencial y Online.
     - Enfoque: Formación especializada.
     - Duración: 2 años (4 semestres)`,
    image: require('../img/servi.webp')
    },
  ];

  const filteredCareers = careers.filter(career => 
    career.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Carreras</Text>
      </View>

      <View style={styles.content}>
        {/* Buscador */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#7f8c8d" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar carreras"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Lista de carreras */}
        <View style={styles.careersList}>
          {filteredCareers.map(career => (
            <TouchableOpacity 
              key={career.id} 
              style={styles.careerCard}
              onPress={() => setSelectedCareer(selectedCareer === career.id ? null : career.id)}
              activeOpacity={0.9}
            >
              <View style={styles.careerHeader}>
                <View style={styles.careerIcon}>
                  <Ionicons name={career.icon} size={24} color="#2c3e50" />
                </View>
                <Text style={styles.careerTitle}>{career.title}</Text>
                <Ionicons 
                  name={selectedCareer === career.id ? 'chevron-up' : 'chevron-down'} 
                  size={24} 
                  color="#7f8c8d" 
                />
              </View>
              
              {selectedCareer === career.id && (
                <>
                  <Text style={styles.careerDescription}>{career.description}</Text>
                  <Pressable
                    style={styles.modalButton}
                    onPress={() => {
                      setModalCareer(career);
                      setModalVisible(true);
                    }}
                  >
                    <Text style={styles.modalButtonText}>Más información</Text>
                  </Pressable>
                </>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Información adicional */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
          Tecnologías Superiores, Tecnicaturas Superiores, Tecnologías Superiores Universitarias en modalidad Presencial, Online e Híbrida.
          </Text>
        </View>
      </View>

      {/* Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalCareer?.title}
            </Text>
            <Text style={styles.modalDesc}>
              {modalCareer?.modalDesc}
            </Text>
            {/* Renderizar la imagen */}
            {modalCareer?.image && (
              <Image
                source={modalCareer.image}
                style={styles.modalImage}
                resizeMode="contain"
              />
            )}
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  careersList: {
    marginBottom: 20,
  },
  careerCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  careerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  careerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  careerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  careerDescription: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
    lineHeight: 22,
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  infoText: {
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 22,
  },
  modalButton: {
    marginTop: 10,
    backgroundColor: '#2196f3',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50',
  },
  modalDesc: {
    fontSize: 16,
    color: '#000',
    marginBottom: 10,
    textAlign: 'left',
    lineHeight: 25,
  },
  modalImage: {
    width: '100%',
    height: 200,
    marginTop: 10,
    borderRadius: 150,
  },
  closeButton: {
    backgroundColor: '#2c3e50',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 25,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});