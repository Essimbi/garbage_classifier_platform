import os
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import tensorflow as tf
from tensorflow.keras.preprocessing import image_dataset_from_directory
from sklearn.metrics import confusion_matrix, classification_report

# 1. Configuration
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
DATASET_DIR = os.path.join(os.path.dirname(__file__), "dataset")
MODEL_PATH = os.path.join(os.path.dirname(__file__), "../backend_api/models/garbage_model.keras")

# 2. Chargement du modèle et des données de validation
print("Chargement du modèle Keras natif...")
model = tf.keras.models.load_model(MODEL_PATH)

val_dataset = image_dataset_from_directory(
    DATASET_DIR,
    validation_split=0.2,
    subset="validation",
    seed=123,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE
)
class_names = val_dataset.class_names

# 3. Extraction des vraies étiquettes et des prédictions
print("Calcul des prédictions sur le jeu de validation (Inférence CPU)...")
y_true = []
y_pred = []

for images, labels in val_dataset:
    preprocessed_images = tf.keras.applications.mobilenet_v2.preprocess_input(images)
    preds = model.predict(preprocessed_images, verbose=0)
    
    y_true.extend(labels.numpy())
    y_pred.extend(np.argmax(preds, axis=1))

y_true = np.array(y_true)
y_pred = np.array(y_pred)

# 4. Génération et sauvegarde de la Matrice de Confusion
plt.figure(figsize=(10, 8))
cm = confusion_matrix(y_true, y_pred)
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=class_names, yticklabels=class_names)
plt.title('Matrice de Confusion - Classification des Déchets')
plt.ylabel('Vraies Classes')
plt.xlabel('Classes Prédites')
plt.tight_layout()

output_image_path = os.path.join(os.path.dirname(__file__), 'confusion_matrix.png')
plt.savefig(output_image_path)
print(f"Matrice de confusion sauvegardée sous : {output_image_path}")

# 5. Affichage du Rapport de Classification complet
print("\n RAPPORT DE CLASSIFICATION STRUCTURÉ :")
print(classification_report(y_true, y_pred, target_names=class_names))

plt.show()