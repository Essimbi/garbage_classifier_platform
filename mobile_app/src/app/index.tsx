import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

import { Colors } from '@/constants/theme';

const API_URL = 'http://172.20.10.4:8000/predict';

interface PredictionResult {
  success: boolean;
  prediction: string;
  confidence: number;
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const pickImage = async (useCamera: boolean = false) => {
    const permissionResult = useCamera 
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission requise", "L'accès à l'appareil photo ou à la galerie est nécessaire.");
      return;
    }

    const options: ImagePicker.ImagePickerOptions = {
      mediaTypes: 'images',
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    };

    const pickerResult = useCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);

    if (!pickerResult.canceled && pickerResult.assets && pickerResult.assets.length > 0) {
      const selectedImage = pickerResult.assets[0];
      setImage(selectedImage.uri);
      setResult(null);
      sendImageToAPI(selectedImage.uri);
    }
  };

  const sendImageToAPI = async (imageUri: string) => {
    setLoading(true);
    setResult(null);
    
    try {
      const formData = new FormData();

      if (imageUri.startsWith('blob:') || imageUri.startsWith('http')) {
        const responseBlob = await fetch(imageUri);
        const blob = await responseBlob.blob();
        const fileType = blob.type.split('/')[1] || 'jpeg';
        formData.append('file', blob, `upload.${fileType}`);
      } else {
        const localUri = imageUri.startsWith('file://') ? imageUri : `file://${imageUri}`;
        const filename = localUri.split('/').pop() || 'upload.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const fileType = match ? match[1] : 'jpg';
        const mimeType = fileType.toLowerCase() === 'png' ? 'image/png' : 'image/jpeg';

        formData.append('file', {
          uri: localUri,
          name: filename,
          type: mimeType,
        } as any);
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setResult(data);
      } else {
        Alert.alert("Erreur de détection", data.detail || "Le serveur a renvoyé une erreur.");
      }
    } catch (error) {
      console.error("Erreur lors du fetch :", error);
      Alert.alert("Erreur de connexion", "Impossible de joindre le serveur FastAPI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      
      {/* Status Bar Background */}
      <View style={[styles.statusBarBackground, { backgroundColor: colors.primary }]} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.headerIcon}>
            <SymbolView 
              name={{ ios: 'leaf.circle.fill', android: 'eco', web: 'eco' }}
              size={48}
              tintColor={colors.primary}
            />
          </View>
          <Text style={[styles.headerTitle, { color: colors.primary }]}>Éco-IA</Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            Classifier les déchets
          </Text>
          <Text style={[styles.headerDescription, { color: colors.textSecondary }]}>
            Photographiez ou téléchargez une image pour identifier et trier vos déchets
          </Text>
        </View>

        {/* Image Preview Section */}
        <View style={[styles.imageContainer, { 
          backgroundColor: colors.backgroundElement,
          borderColor: colors.primary 
        }]}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <SymbolView 
                name={{ ios: 'photo.circle.fill', android: 'image', web: 'photo_library' }}
                size={64}
                tintColor={colors.textSecondary}
              />
              <Text style={[styles.placeholderText, { color: colors.textSecondary }]}>
                Aucune image sélectionnée
              </Text>
            </View>
          )}
        </View>

        {/* Loading State */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              Analyse en cours...
            </Text>
          </View>
        )}

        {/* Result Card */}
        {result && !loading && (
          <View style={[styles.resultCard, { 
            backgroundColor: colors.backgroundElement,
            borderColor: colors.success
          }]}>
            <View style={styles.resultHeader}>
              <SymbolView 
                name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
                size={32}
                tintColor={colors.success}
              />
              <Text style={[styles.resultLabel, { color: colors.text }]}>Détection</Text>
            </View>
            <Text style={[styles.resultValue, { color: colors.primary }]}>
              {result.prediction.toUpperCase()}
            </Text>
            <View style={styles.confidenceSection}>
              <View style={styles.confidenceHeader}>
                <Text style={[styles.confidenceLabel, { color: colors.textSecondary }]}>
                  Confiance
                </Text>
                <Text style={[styles.confidencePercent, { color: colors.primary }]}>
                  {result.confidence}%
                </Text>
              </View>
              <View style={[styles.progressTrack, { backgroundColor: colors.backgroundSelected }]}>
                <View 
                  style={[
                    styles.progressBar, 
                    { 
                      width: `${result.confidence}%`,
                      backgroundColor: colors.success
                    }
                  ]} 
                />
              </View>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[
              styles.button, 
              styles.btnGallery,
              { backgroundColor: colors.backgroundElement }
            ]}
            onPress={() => pickImage(false)}
            activeOpacity={0.7}
          >
            <SymbolView 
              name={{ ios: 'photo.circle', android: 'image', web: 'photo_library' }}
              size={24}
              tintColor={colors.primary}
            />
            <Text style={[styles.buttonText, { color: colors.primary }]}>Galerie</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.button, styles.btnCamera, { backgroundColor: colors.primary }]}
            onPress={() => pickImage(true)}
            activeOpacity={0.7}
          >
            <SymbolView 
              name={{ ios: 'camera.circle.fill', android: 'camera_alt', web: 'photo_camera' }}
              size={24}
              tintColor="#FFFFFF"
            />
            <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>Caméra</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Info */}
        <View style={styles.footerInfo}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            💚 Ensemble pour une planète plus verte
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  
  // Header
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  headerIcon: {
    marginBottom: 16,
  },
  headerTitle: { 
    fontSize: 32, 
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  headerSubtitle: { 
    fontSize: 18, 
    fontWeight: '600',
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginHorizontal: 10,
  },

  // Image Container
  imageContainer: { 
    width: '100%',
    height: 280, 
    borderRadius: 20, 
    overflow: 'hidden', 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2,
    marginBottom: 28,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  image: { 
    width: '100%', 
    height: '100%' 
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: { 
    fontSize: 14, 
    textAlign: 'center',
    marginTop: 12,
  },

  // Loading State
  loadingContainer: { 
    marginVertical: 24,
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: { 
    marginTop: 12, 
    fontWeight: '500',
    fontSize: 14,
  },

  // Result Card
  resultCard: { 
    width: '100%', 
    padding: 24, 
    borderRadius: 16, 
    borderWidth: 2,
    marginBottom: 28,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultLabel: { 
    fontSize: 14, 
    fontWeight: '600',
    marginLeft: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resultValue: { 
    fontWeight: '700',
    fontSize: 28,
    marginBottom: 20,
    marginLeft: 40,
  },
  confidenceSection: {
    marginTop: 16,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  confidenceLabel: { 
    fontSize: 13,
    fontWeight: '500',
  },
  confidencePercent: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressTrack: { 
    height: 10, 
    width: '100%', 
    borderRadius: 5, 
    overflow: 'hidden',
  },
  progressBar: { 
    height: '100%', 
    borderRadius: 5,
  },

  // Buttons
  buttonContainer: { 
    flexDirection: 'row', 
    width: '100%', 
    justifyContent: 'space-between', 
    marginBottom: 32,
    gap: 12,
  },
  button: { 
    flex: 1, 
    height: 56, 
    borderRadius: 14, 
    justifyContent: 'center', 
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  btnGallery: { 
  },
  btnCamera: { 
  },
  buttonText: { 
    fontSize: 15, 
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  // Footer
  footerInfo: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 12,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '500',
  },

  // Status Bar Background
  statusBarBackground: {
    height: 3,
    width: '100%',
  },
});