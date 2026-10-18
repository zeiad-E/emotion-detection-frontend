# EmoQuira: Speech Emotion Recognition

**Live demo:** https://emotion-detection-frontend-alpha.vercel.app

EmoQuira listens to a voice recording and tells you how the speaker feels. Upload a clip, or several at once, and it returns the probability of each of 6 emotions, shown as an interactive chart.

**Model accuracy: 90%** across 6 emotions: angry, fearful, happy, sad, neutral, and disgust.

## How it works

1. The React frontend uploads an audio file to the backend API.
2. The backend converts the audio with FFmpeg and librosa, then extracts features with a Wav2Vec2 feature extractor.
3. A **HuBERT Large** model (`facebook/hubert-large-ls960-ft`), fine-tuned with **LoRA** adapters (PEFT), classifies the emotion.
4. The API returns a probability for each emotion, and the frontend charts the results.

## Repositories

| Part | Repo | Stack |
|---|---|---|
| Frontend (this repo) | [emotion-detection-frontend](https://github.com/zeiad-E/emotion-detection-frontend) | React, Material UI, Chart.js, Framer Motion |
| Backend API | [emotion-detection-Backend](https://github.com/zeiad-E/emotion-detection-Backend) | Python, Flask, PyTorch, Transformers, PEFT; hosted on Hugging Face Spaces |
| Model research | [emotion-detection-project](https://github.com/zeiad-E/emotion-detection-project) | Python, RAVDESS dataset, feature extraction, and training experiments |

## Features

- Single-file prediction with a probability chart for all 6 emotions
- Batch mode: upload several recordings and analyze each one
- Animated landing page explaining the project, the model, and the team

## Run locally

```bash
npm install
npm start
```

The app calls the hosted backend API, so no local model is needed.

## Author

**Zeiad Emad**: [LinkedIn](https://www.linkedin.com/in/zeiad-emad/) · [GitHub](https://github.com/zeiad-E)
