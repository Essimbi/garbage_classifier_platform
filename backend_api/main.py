import os
import numpy as np
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import tensorflow as tf

# 1. Initialisation de FastAPI
app = FastAPI(
    title="🗑️ Garbage Classifier API",
    description="API d'inférence en temps réel pour le tri des déchets via MobileNetV2",
    version="1.0.0"
)

# Configuration CORS pour autoriser l'accès depuis l'application React Native
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Constantes de structure
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "garbage_model.keras")
IMG_SIZE = (224, 224)
CLASS_NAMES = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash']

model = None

# 3. Chargement propre du modèle au démarrage
@app.on_event("startup")
def load_model():
    global model
    if not os.path.exists(MODEL_PATH):
        print(f"⚠️ Alerte : Le modèle est introuvable à l'adresse : {MODEL_PATH}")
    else:
        try:
            model = tf.keras.models.load_model(MODEL_PATH)
            print("🎉 Modèle Keras natif chargé avec succès ! Serveur prêt pour l'inférence.")
        except Exception as e:
            print(f"❌ Erreur critique lors du chargement du fichier modèle : {e}")

# 4. Route de Healthcheck
@app.get("/")
def health_check():
    return {
        "status": "online",
        "model_loaded": model is not None,
        "classes": CLASS_NAMES
    }

# 5. Pipeline d'inférence d'images
@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Le fichier envoyé doit être une image.")
    
    if model is None:
        raise HTTPException(status_code=503, detail="Le modèle d'IA n'est pas prêt sur le serveur.")
    
    try:
        # Lecture et décodage de l'image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # Redimensionnement aux dimensions d'entrée de MobileNetV2
        image = image.resize(IMG_SIZE)
        img_array = np.array(image, dtype=np.float32)
        img_array = np.expand_dims(img_array, axis=0)  # Passage au format batch (1, 224, 224, 3)
        
        # Inférence
        predictions = model.predict(img_array, verbose=0)
        best_class_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][best_class_idx])
        
        return {
            "success": True,
            "prediction": CLASS_NAMES[best_class_idx],
            "confidence": round(confidence * 100, 2),
            "all_predictions": {CLASS_NAMES[i]: round(float(predictions[0][i]) * 100, 2) for i in range(len(CLASS_NAMES))}
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur interne lors de l'inférence : {str(e)}")