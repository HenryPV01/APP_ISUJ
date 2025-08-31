// screens/Inicio.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity,
  Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function Inicio({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bienvenido a ISUJ</Text>
        <Text style={styles.headerSubtitle}>
        En el Universitario Japón, nuestra meta es ofrecer una educación de alta calidad que impacte positivamente a nuestros estudiantes. A través de la innovación y la investigación, buscamos generar conocimiento útil para la sociedad, formando profesionales de prestigio que contribuyan al desarrollo del país.
        </Text>
      </View>

      {/* Destacados */}
      <View style={styles.highlights}>
        <Text style={styles.sectionTitle}>Nosotros</Text>
        
        <TouchableOpacity style={styles.card}>
          <View style={[styles.cardIcon, { backgroundColor: '#3498db' }]}>
            <Ionicons name="book" size={24} color="white" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{/*texto inicial del card*/}</Text>
            <Text style={styles.cardSubtitle}>MISIÓN</Text>
            <Text style={styles.cardText}>
            Formar profesionales técnicos y tecnológicos de manera integral, con un perfil humanístico, emprendedor e innovador. Esto se logra mediante procesos académicos de vanguardia que fomentan el pensamiento crítico, la transferencia de conocimiento, la aplicación de tecnología, la investigación y la vinculación con la sociedad, garantizando calidad y excelencia.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <View style={[styles.cardIcon, { backgroundColor: '#54258b' }]}>
            <Ionicons name="star" size={24} color="white" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{/*texto inicial del card*/}</Text>
            <Text style={styles.cardSubtitle}>VISIÓN</Text>
            <Text style={styles.cardText}>
            Aspira a ser para el 2029 una institución pionera y referente a nivel nacional e internacional en educación superior técnica y tecnológica. Su objetivo es lograrlo mediante la aplicación de metodologías y tecnologías innovadoras en la formación académica, contribuyendo al desarrollo científico y social a través de la investigación y la vinculación con la sociedad.
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <View style={[styles.cardIcon, { backgroundColor: '#27ae60' }]}>
            <Ionicons name="heart" size={24} color="white" />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{/*texto inicial del card*/}</Text>
            <Text style={styles.cardSubtitle}>Nuestros Principios</Text>
            <Text style={styles.cardText}>
            El Instituto Superior Tecnológico Japón se inspira por los principios señalados en la Constitución Política del Estado, en la Ley Orgánica de Educación Superior para el conjunto de instituciones que integran el Sistema Nacional de Educación Superior y en los contenidos en el Reglamento General de los Institutos Tecnológicos Superiores.
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Accesos rápidos */}
      <View style={styles.quickAccess}>
        <Text style={styles.sectionTitle}>Accesos Rápidos</Text>
        <View style={styles.quickAccessGrid}>
          <TouchableOpacity 
            style={styles.quickAccessItem}
            onPress={() => navigation.navigate('Contacto')}
          >
            <Ionicons name="mail" size={32} color="#2c3e50" />
            <Text style={styles.quickAccessText}>Contacto</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickAccessItem}
            onPress={() => navigation.navigate('Carreras')}
          >
            <Ionicons name="school" size={32} color="#2c3e50" />
            <Text style={styles.quickAccessText}>Carreras</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.quickAccessItem}
            onPress={() => navigation.navigate('Admisiones')}
          >
            <Ionicons name="document-text" size={32} color="#2c3e50" />
            <Text style={styles.quickAccessText}>Admisiones</Text>
          </TouchableOpacity>
        </View>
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
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 22,
  },
  highlights: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  card: {
    flexDirection: 'row',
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
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7f8c8d',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  cardText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
  quickAccess: {
    padding: 20,
    paddingTop: 0,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    width: width / 3.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickAccessText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
  },
});