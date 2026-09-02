# KrishiDrishti AI (कृषिदृष्टी) - AI Crop Disease Detection & Agronomy Advisory

**Smart India Hackathon 2026** | **Problem Statement ID:** SIH26131  
**Team:** AI Avengers  

---

## Overview

**KrishiDrishti AI** is a state-of-the-art agricultural decision support system engineered for Indian farmers. It provides real-time crop disease diagnosis, confidence scoring, disease severity indexing, and comprehensive 4-tier remediation protocols (Immediate Action, Organic/Biological alternatives, Chemical sprays with dosage calculator, and Cultural prevention).

---

## Key Features

1. **5-Step Farmer Workflow**:
   - **Step 1: Crop Selection Filter**: Constrains pathology allow-list to species-specific pathogens (Tomato, Potato, Rice, Wheat, Cotton, Corn, Sugarcane, Apple, Grape, Chili, etc.).
   - **Step 2: Dual Image Input**: File browse (drag-and-drop), real-time camera capture, and 1-click preset sample gallery.
   - **Step 3: AI Vision Engine**: Powered by Google Gemini Vision 3.6 Flash via secure server-side API route (`/api/analyze`).
   - **Step 4: Comprehensive Agronomic Diagnosis**: Causal organism classification, visual symptoms list, confidence meter, and severity staging.
   - **Step 5: 4-Tier Treatment Advisory**: Immediate 24-48h quarantine measures, organic bio-pesticides (e.g. *Trichoderma*, Neem NSKE), chemical formulations with exact dilutions, and cultural practices.

2. **1-Click Judge Test Gallery**:
   - Built-in realistic field leaf samples with known ground truth for instant evaluation:
     - **Tomato**: Early Blight (*Alternaria solani*)
     - **Potato**: Late Blight (*Phytophthora infestans*)
     - **Rice**: Blast (*Magnaporthe oryzae*)
     - **Corn**: Common Rust (*Puccinia sorghi*)
     - **Cotton**: Leaf Curl Virus (CLCuV)
     - **Apple**: Healthy Leaf (*Malus domestica*)

3. **Multilingual Rural Accessibility**:
   - Seamless real-time UI localization in **English**, **हिन्दी (Hindi)**, and **मराठी (Marathi)**.
   - **Text-to-Speech Audio Advisory**: Native voice synthesis in Hindi, Marathi, and English so illiterate and rural farmers can listen to diagnosis and instructions directly on their phones.

4. **Kisan Field Spray Dosage Calculator**:
   - Converts field area (Acres or Gunthas) into exact water volume (Liters) and required chemical/fungicide active ingredient quantities.

5. **Official PDF Diagnostic Report Generation**:
   - Generates downloadable, printable vector PDF reports containing full diagnosis, severity index, field metadata, treatment tiers, and Government Kisan Call Center helpline (**1800-180-1551**).

6. **Resilient User Experience**:
   - **Browser Navigation & Refresh Persistence**: Preserves active scan reports across page refreshes and supports browser backward (`Back`) and forward (`Forward`) navigation without losing state.
   - **Client-Side Image Optimization**: High-res 40MP phone photos are automatically scaled and compressed down to ~250KB before transmission, preventing timeouts.
   - **Automatic Low-Light Warning**: Alerts farmers if photos are captured in dim or inadequate lighting.
   - **Offline Mode Fallback**: Built-in botanical fallback engine ensures 100% demo reliability even during poor rural cellular connectivity or API outages.

---

## Tech Stack

- **Framework**: Next.js 16.3.4 (App Router, Turbopack)
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React, Canvas Confetti
- **Vision AI**: Google Gemini 3.6 Flash (`@google/genai` & REST API)
- **PDF Generation**: jsPDF (custom vector agronomy report format)
- **Voice Synthesis**: Web Speech API (`SpeechSynthesisUtterance`)

---

## Getting Started

### 1. Environment Setup
Add your Gemini API Key in `.env`:
```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run start
```
