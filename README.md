# 📈 Dynamic Market Chart Engine

A lightweight, high-performance charting system built from scratch using:

- FastAPI (backend)
- yfinance (market data)
- HTML5 Canvas (rendering)
- Web Workers (data processing)
- Vanilla JavaScript (modules)

---

## 🧠 Core Idea

This project is built on a simple but powerful concept:

> The screen (viewport) decides what data to load and render.

Instead of loading everything:
- the frontend calculates how many candles fit
- requests only that slice
- renders it efficiently

---

## ⚙️ Features

- ✔ Dynamic data slicing (no static limits like `tail(5000)`)
- ✔ Responsive canvas rendering
- ✔ Drag-to-pan navigation
- ✔ Adaptive candle density
- ✔ Price-to-pixel math mapping
- ✔ EMA indicator support
- ✔ Web Worker for smooth interaction

---

## 📁 Project Structure

project/
│
├── main.py              # FastAPI entry point (includes uvicorn)
├── data.py              # Data fetching and slicing
│
├── templates/
│   └── index.html       # UI
│
└── static/
    ├── app.js           # Controller (fetch + interaction)
    ├── renderer.js      # Canvas renderer
    ├── worker.js        # Viewport logic
    └── style.css        # Layout & styling

---

## 🚀 Getting Started

### 1. Install dependencies

pip install fastapi uvicorn yfinance

---

### 2. Run the app

python main.py

---

### 3. Open in browser

http://127.0.0.1:8000

---

## 🧮 Architecture

### Backend (FastAPI)

- Fetches data from yfinance  
- Caches dataset per timeframe  
- Returns only requested slices (`start`, `size`)  

---

### Frontend (JavaScript)

- Calculates how many candles fit the screen  
- Requests only visible data window  
- Sends data to Web Worker  

---

### Web Worker

- Manages viewport state  
- Handles panning logic  
- Sends visible slice to renderer  

---

### Renderer (Canvas)

- Maps price → pixel space  
- Draws candles, grid, axes  
- Renders indicators (EMA)  

---

## 📐 Math Layer

Core transformations:

- Price → Pixel  
- Pixel → Price  
- Dynamic scaling with padding  
- Viewport-based slicing  

These enable:

- zoom  
- crosshair  
- accurate interaction  

---

## 🎯 What This Is

This is not just a chart.

It is a:

> **Viewport-driven market visualization engine**

---

## 🔥 Next Steps

- [ ] Zoom (mouse wheel scaling)  
- [ ] Crosshair (hover tracking)  
- [ ] Live data (WebSockets)  
- [ ] Indicators (RSI, Stochastic)  
- [ ] Smooth panning (inertia)  

---

## 🧠 Learning Approach

build → break → fix → understand → improve

---

## ⚠️ Notes

- Canvas size must be set in JavaScript (not only CSS)  
- Avoid loading full datasets at once  
- Web Workers improve responsiveness  

---

## 🏁 Final Thought

This project is a foundation.

Not just for charts — but for understanding:

- data flow  
- rendering systems  
- real-time interaction  

Refine it. Extend it. Make it yours.