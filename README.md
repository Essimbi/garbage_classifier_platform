# 🗑️ Garbage Classifier Platform

> Une plateforme complète de classification intelligente des déchets utilisant le Machine Learning, avec API backend, application mobile et système d'entraînement automatisé.

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![React Native](https://img.shields.io/badge/React%20Native-0.85.3-61DAFB.svg)](https://reactnative.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110.0-009688.svg)](https://fastapi.tiangolo.com/)

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Caractéristiques principales](#caractéristiques-principales)
- [Architecture](#architecture)
- [Technologies](#technologies)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [API Documentation](#api-documentation)
- [Machine Learning](#machine-learning)
- [Contribution](#contribution)
- [License](#license)

## 🎯 Vue d'ensemble

**Garbage Classifier Platform** est une application complète permettant de classifier automatiquement les types de déchets (carton, verre, métal, papier, plastique, ordures) à partir d'images. Le projet combine :

- 🤖 Un modèle Deep Learning entraîné avec TensorFlow
- 🔌 Une API REST robuste construite avec FastAPI
- 📱 Une application mobile cross-platform (iOS/Android/Web) avec Expo
- 📊 Un système d'entraînement et d'évaluation automatisé

## ✨ Caractéristiques principales

### Application Mobile
- ✅ Classification en temps réel via caméra
- ✅ Support multi-plateforme (iOS, Android, Web)
- ✅ Interface utilisateur fluide et responsive
- ✅ Intégration avec l'appareil photo et galerie
- ✅ Affichage des résultats avec confiance de prédiction

### Backend API
- ✅ Endpoint REST pour la classification d'images
- ✅ Gestion du téléchargement d'images multipart/form-data
- ✅ Validation robuste des requêtes
- ✅ Gestion des erreurs complète
- ✅ Documentation API interactive (Swagger/OpenAPI)
- ✅ Support Docker pour déploiement facile

### Système ML
- ✅ Dataset de 6 catégories de déchets
- ✅ Pipeline d'entraînement modularisé
- ✅ Sauvegarde des modèles (.h5 et .keras)
- ✅ Augmentation de données pour améliorer la robustesse

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│           Garbage Classifier Platform                    │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐       ┌──────────────┐                │
│  │ Mobile App   │       │   Web App    │                │
│  │ (Expo RN)    │       │  (Expo Web)  │                │
│  └──────┬───────┘       └──────┬───────┘                │
│         │                       │                        │
│         └───────────┬───────────┘                        │
│                     │                                    │
│              ┌──────▼─────────┐                         │
│              │   FastAPI      │                         │
│              │   Backend      │                         │
│              │   (Port 8000)  │                         │
│              └──────┬─────────┘                         │
│                     │                                    │
│         ┌───────────┼───────────┐                       │
│         │           │           │                       │
│    ┌────▼────┐ ┌────▼────┐ ┌───▼────┐                │
│    │ TensorFlow   │ Pillow │ Validation    │
│    │ Model        │ Image  │ Logic        │
│    └─────────┘ └─────────┘ └──────────┘               │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## 🛠️ Technologies

| Composant | Technologie | Version |
|-----------|-------------|---------|
| Backend | FastAPI | 0.110.0 |
| Serveur Web | Uvicorn | 0.28.0 |
| ML Framework | TensorFlow | 2.21.0 |
| Mobile | React Native | 0.85.3 |
| Framework Mobile | Expo | ~56.0.8 |
| Langage | TypeScript | ~6.0.3 |
| Traitement Image | Pillow | ≥10.4.0 |

## 📦 Prérequis

### Système
- **OS**: Linux, macOS ou Windows
- **Git**: v2.20+

### Backend & ML
- **Python**: 3.9 ou supérieur
- **pip**: Package manager Python

### Mobile
- **Node.js**: 18.x ou supérieur
- **npm** ou **yarn**: Package manager JavaScript
- **Expo CLI**: `npm install -g expo-cli` (optionnel)

### Optionnel
- **Docker**: Pour déploiement containerisé du backend
- **Xcode**: Pour développement iOS
- **Android Studio**: Pour développement Android

## 📥 Installation

### 1. Cloner le repository

```bash
git clone https://github.com/yourusername/garbage_classifier_platform.git
cd garbage_classifier_platform
```

### 2. Configuration du Backend API

```bash
# Accéder au répertoire backend
cd backend_api

# Créer un environnement virtuel Python
python3 -m venv venv

# Activer l'environnement virtuel
# Sur Linux/macOS:
source venv/bin/activate
# Sur Windows:
# venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Démarrer le serveur API
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

L'API sera disponible à : `http://localhost:8000`
Documentation Swagger : `http://localhost:8000/docs`

### 3. Configuration du Système ML (Entraînement)

```bash
# Accéder au répertoire d'entraînement
cd ../ai_training

# Créer un environnement virtuel Python (si pas déjà fait)
python3 -m venv venv
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Entraîner le modèle
python train.py

# Évaluer le modèle
python evaluate.py
```

**Note**: Assurez-vous d'avoir le dataset dans `ai_training/dataset/` avec les sous-dossiers :
- `cardboard/`
- `glass/`
- `metal/`
- `paper/`
- `plastic/`
- `trash/`

### 4. Configuration de l'Application Mobile

```bash
# Accéder au répertoire mobile
cd ../mobile_app

# Installer les dépendances Node
npm install
# ou avec yarn
yarn install

# Démarrer l'application
npm start

# Options d'exécution:
npm run android    # Exécuter sur Android
npm run ios        # Exécuter sur iOS
npm run web        # Exécuter sur le navigateur
```

## 🚀 Utilisation

### Utiliser l'Application Mobile

1. **Lancer l'application**
   ```bash
   cd mobile_app
   npm start
   ```

2. **Capturer ou télécharger une image**
   - Utilisez la caméra pour capturer une photo de déchets
   - Ou sélectionnez une image de la galerie

3. **Obtenir la classification**
   - L'application envoie l'image au backend
   - Recevez le type de déchet et le score de confiance

### Utiliser l'API Backend

#### Classification d'une image

```bash
curl -X POST "http://localhost:8000/classify" \
  -F "file=@/chemin/vers/image.jpg"
```

**Réponse réussie (200)**:
```json
{
  "classification": "plastic",
  "confidence": 0.95,
  "probabilities": {
    "cardboard": 0.02,
    "glass": 0.01,
    "metal": 0.01,
    "paper": 0.01,
    "plastic": 0.95,
    "trash": 0.00
  }
}
```

#### Vérifier la santé du serveur

```bash
curl "http://localhost:8000/health"
```

**Réponse**:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "version": "1.0.0"
}
```

### Entraîner et Évaluer le Modèle

```bash
cd ai_training

# Entraînement
python train.py --epochs 50 --batch_size 32

# Évaluation
python evaluate.py

# Les modèles seront sauvegardés dans backend_api/models/
```

## 📁 Structure du projet

```
garbage_classifier_platform/
├── README.md                          # Ce fichier
├── .gitignore                         # Configuration Git
│
├── backend_api/                       # API FastAPI
│   ├── main.py                       # Entrée principale, endpoints
│   ├── requirements.txt               # Dépendances Python
│   ├── Dockerfile                    # Configuration Docker
│   └── models/
│       ├── garbage_model.h5          # Modèle (format HDF5)
│       └── garbage_model.keras       # Modèle (format Keras)
│
├── ai_training/                       # Système d'entraînement ML
│   ├── train.py                      # Script d'entraînement
│   ├── evaluate.py                   # Script d'évaluation
│   ├── requirements.txt               # Dépendances Python
│   └── dataset/                       # Données d'entraînement
│       ├── cardboard/
│       ├── glass/
│       ├── metal/
│       ├── paper/
│       ├── plastic/
│       └── trash/
│
└── mobile_app/                        # Application Expo React Native
    ├── package.json                  # Dépendances Node
    ├── tsconfig.json                # Configuration TypeScript
    ├── app.json                     # Configuration Expo
    ├── README.md                    # Documentation spécifique
    ├── src/
    │   ├── app/                    # Écrans de l'application
    │   │   ├── _layout.tsx
    │   │   ├── index.tsx
    │   │   └── explore.tsx
    │   ├── components/             # Composants réutilisables
    │   │   ├── app-tabs.tsx
    │   │   ├── themed-text.tsx
    │   │   ├── themed-view.tsx
    │   │   └── ui/
    │   ├── constants/
    │   │   └── theme.ts
    │   ├── hooks/
    │   │   ├── use-color-scheme.ts
    │   │   └── use-theme.ts
    │   └── global.css
    ├── assets/
    │   ├── images/
    │   └── expo.icon/
    └── scripts/
        └── reset-project.js
```

## 📚 API Documentation

### Endpoints disponibles

#### 1. **POST /classify**
Classification d'une image en type de déchet.

**Request:**
```http
POST /classify HTTP/1.1
Host: localhost:8000
Content-Type: multipart/form-data

file: <binary image data>
```

**Response (200 OK):**
```json
{
  "classification": "string",
  "confidence": "float",
  "probabilities": {
    "cardboard": "float",
    "glass": "float",
    "metal": "float",
    "paper": "float",
    "plastic": "float",
    "trash": "float"
  }
}
```

**Erreurs possibles:**
- `400 Bad Request`: Pas de fichier fourni
- `415 Unsupported Media Type`: Format d'image non supporté
- `500 Internal Server Error`: Erreur du modèle

#### 2. **GET /health**
Vérifier l'état de santé du serveur.

**Response (200 OK):**
```json
{
  "status": "string",
  "model_loaded": "boolean",
  "version": "string"
}
```

#### 3. **GET /docs**
Documentation interactive Swagger UI.

#### 4. **GET /redoc**
Documentation ReDoc alternative.

## 🤖 Machine Learning

### Architecture du Modèle

Le modèle utilise un réseau de neurones convolutif (CNN) entraîné avec TensorFlow:

```
Input (224x224x3)
    ↓
Convolutional Layers
    ↓
MaxPooling Layers
    ↓
Flatten
    ↓
Dense Layers
    ↓
Output (6 classes)
```

### Classes de Classification

1. **Cardboard** (Carton)
2. **Glass** (Verre)
3. **Metal** (Métal)
4. **Paper** (Papier)
5. **Plastic** (Plastique)
6. **Trash** (Ordures)

### Dataset

- **Nombre de catégories**: 6
- **Format des images**: JPG, PNG
- **Résolution requise**: 224x224 pixels (redimensionnement automatique)
- **Localisation**: `ai_training/dataset/`

### Entraînement

```bash
cd ai_training
python train.py --epochs 50 --batch_size 32 --learning_rate 0.001
```

**Paramètres disponibles**:
- `--epochs`: Nombre d'époques (défaut: 50)
- `--batch_size`: Taille des batches (défaut: 32)
- `--learning_rate`: Taux d'apprentissage (défaut: 0.001)
- `--validation_split`: Ratio validation/entraînement (défaut: 0.2)

### Évaluation

```bash
python evaluate.py
```

Génère un rapport avec:
- Accuracy globale
- Precision par classe
- Recall par classe
- F1-Score
- Matrice de confusion

## 🐳 Déploiement avec Docker

### Backend API

```bash
cd backend_api

# Construire l'image
docker build -t garbage-classifier:latest .

# Lancer le conteneur
docker run -p 8000:8000 garbage-classifier:latest
```

**Note**: Assurez-vous que le modèle (`garbage_model.keras`) est présent dans `backend_api/models/`

### Docker Compose (optionnel)

```bash
docker-compose up -d
```

## 🤝 Contribution

Les contributions sont les bienvenues! Pour contribuer:

1. **Fork** le repository
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commitez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une **Pull Request**

### Directives de contribution

- Respectez le style de code existant
- Ajoutez des tests pour les nouvelles fonctionnalités
- Mettez à jour la documentation
- Assurez-vous que tous les tests passent

## 📝 License

Ce projet est distribué sous la **MIT License**. Voir [LICENSE](LICENSE) pour plus de détails.

## 👨‍💻 Auteur

**Essimbi**

## 🙏 Remerciements

- [FastAPI](https://fastapi.tiangolo.com/) pour le framework backend
- [TensorFlow](https://www.tensorflow.org/) pour le ML
- [Expo](https://expo.dev/) pour le développement mobile
- [React Native](https://reactnative.dev/) pour le framework mobile

## 📞 Support

Pour des questions ou des problèmes:

- 📧 Ouvrez une [Issue](../../issues)
- 💬 Consultez les [Discussions](../../discussions)

---

<div align="center">


[⬆ retour en haut](#-garbage-classifier-platform)

</div>
