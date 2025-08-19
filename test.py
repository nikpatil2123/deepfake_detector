from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import matplotlib.pyplot as plt

# Load the saved model
model = load_model("deepfake_model.h5")

# Function to preprocess an image (resize and normalize)
def preprocess_image(img_path, target_size=(128, 128)):
    img = image.load_img(img_path, target_size=target_size)  # Load and resize the image
    img_array = image.img_to_array(img) / 255.0  # Convert image to array and normalize
    return img_array

# Example: Predicting on a new image
img_path = r"C:\Users\Archana\Desktop\Deepfake\photo.jpg"
 # Replace with the path to your image
img = preprocess_image(img_path)

# Predict the class (Real or Fake)
prediction = model.predict(np.expand_dims(img, axis=0))  # Add batch dimension
print("Prediction (Real: 0, Fake: 1):", prediction)

# Show the image
img_display = image.load_img(img_path)
plt.imshow(img_display)
plt.axis('off')  # Hide axes
plt.show()
