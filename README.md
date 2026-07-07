# 🏥 SmartPHR: Advanced AI Health OS

SmartPHR is a fully-loaded, proactive Health Personal Health Record (PHR) system. It bridges the gap between static medical data and real-time health intelligence. By combining a Node.js/MongoDB Vault, a React Frontend, and a Python FastAPI engine powered by Google's Gemini AI, this platform acts as an elite medical consultant, pharmacist, and lifestyle coach.

## ✨ Core Features Built

### 1. 🧠 AI Medical Scanner & Vault
* **Batch Report Analysis:** Upload multi-page medical reports (prescriptions, blood tests, clinical summaries). The AI extracts diagnosis, hospital details, and full medication lists into strict JSON.
* **Auto X-Ray Cropping:** The AI uses spatial vision to detect X-Rays/MRIs within documents, calculates bounding boxes, and auto-crops the scan for the user's gallery.
* **Drug-Drug Interaction Checker (Safety Engine):** The AI cross-references newly scanned medicines against the user's active vault prescriptions to flag dangerous chemical interactions in real-time.

### 2. ⌚ Real-Time Wearable Integration
* **Google Fit Cloud Bridge:** Secure OAuth 2.0 integration to fetch real-time Heart Rate, Steps, SpO2, and Sleep data directly from Fire-Boltt, Fastrack, and other smartwatches.
* **Haptic Watch Reminders:** Utilizes HTML5 Web Push API to ping the user's smartphone, natively pushing vibration alerts and medication reminders directly to their smartwatch.

### 3. 💬 Context-Aware AI Health Agent
* **Self-Aware Chatbot:** The chat agent securely injects the patient's exact medical history, vitals, and active prescriptions into its memory to provide highly personalized, medically-safe advice.

### 4. 🥗 AI Diet & Lifestyle Engine
* **Proactive Health Plans:** Analyzes the user's entire history of diseases and vitals to generate a safe, personalized 7-day meal plan, physical therapy routine, and a list of specific "Superfoods" and "Foods to Avoid."

### 5. 🌍 Accessibility & Analytics
* **One-Click Native Translation:** Instantly translates complex medical jargon into languages like Hindi, Tamil, Spanish, and French.
* **Longitudinal Vitals Tracking:** Automatically graphs Blood Pressure, Heart Rate, and Blood Sugar trends over time using `recharts`.
* **Audio Briefings:** Uses `gTTS` to generate professional audio summaries of the uploaded reports.

---

## 🏗️ System Architecture

The application is split into three microservices:
1. **`frontend-web/`**: The React.js (Vite) User Interface.
2. **`backend-main/`**: The Node.js/Express API managing MongoDB operations and Google Fit OAuth.
3. **`backend-ai/`**: The Python/FastAPI server running Google Gemini 1.5 Flash vision and language models.

---

## ⚙️ Prerequisites

Before running the application, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16+)
* [Python](https://www.python.org/) (3.10+)
* [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas URI)

You will also need:
* A **Google Gemini API Key** (from Google AI Studio).
* A **Google Cloud Client ID & Secret** (with the Fitness API enabled).

---

## 🚀 Step-by-Step Installation & Setup

### Part 1: Node.js Main Backend (`backend-main`)
This server handles the database and the Google Fit smartwatch bridge.

1. Navigate to the folder:
   ```bash
   cd backend-main