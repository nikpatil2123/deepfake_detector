# Deepfake Detection System

A full-stack web application that uses AI to detect deepfake images. The system consists of a React frontend and a Flask backend that serves a pre-trained deepfake detection model.

## Features

- 🖼️ **Image Upload**: Drag and drop or click to upload images
- 🤖 **AI Detection**: Uses a pre-trained TensorFlow model to detect deepfakes
- 📊 **Confidence Score**: Shows detection confidence percentage
- 🎨 **Modern UI**: Beautiful, responsive interface with real-time feedback
- 🔒 **File Validation**: Supports JPG, PNG, GIF, and BMP formats

## Project Structure

```
deepfake/
├── app.py                 # Flask backend server
├── deepfake_model.h5      # Pre-trained deepfake detection model
├── requirements.txt       # Python dependencies
├── test.py               # Model testing script
└── deepfake_detector/     # React frontend
    ├── src/
    │   ├── components/    # React components
    │   ├── pages/         # Page components
    │   └── ...
    ├── package.json
    └── ...
```

## Setup Instructions

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Start the Flask server:**
   ```bash
   python app.py
   ```
   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd deepfake_detector
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and go to `http://localhost:5173`
2. Upload an image by dragging and dropping or clicking the upload area
3. Click "Detect Deepfake" to analyze the image
4. View the results showing whether the image is authentic or a deepfake
5. The confidence score indicates how certain the model is about its prediction

## API Endpoints

- `POST /api/detect` - Upload and analyze an image
- `GET /api/health` - Check server health

## Model Information

The system uses a pre-trained deepfake detection model (`deepfake_model.h5`) that:
- Accepts images of size 128x128 pixels
- Returns a probability score between 0 and 1
- Scores above 0.5 indicate a deepfake, below 0.5 indicate authentic images

## Technologies Used

- **Backend**: Flask, TensorFlow, Python
- **Frontend**: React, Vite, Tailwind CSS
- **AI**: Pre-trained deepfake detection model

## Troubleshooting

- Make sure both the backend and frontend servers are running
- Check that the `deepfake_model.h5` file is in the root directory
- Ensure all Python dependencies are installed correctly
- For CORS issues, verify the Flask-CORS configuration

## License

This project is for educational and research purposes.
