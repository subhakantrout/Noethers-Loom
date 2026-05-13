# Noether's Loom: Synthetic Reality Engine

> "Mathematics is the loom upon which the laws of nature are woven."

**Noether's Loom** is a premium scientific web application designed to explore the deep connection between mathematical symmetry and physical conservation laws. Powered by **Gemma 4**'s advanced reasoning capabilities, it allows researchers, students, and enthusiasts to "synthesize" new physical realities by defining their own mathematical foundations.

---

## 🌌 About the Project
At the heart of modern physics lies **Noether's Theorem**, which proves that every differentiable symmetry of the action of a physical system has a corresponding conservation law.

This project was built to make this abstract concept tangible. By using **Gemma 4** via Ollama, the app performs real-time symbolic derivation of Euler-Lagrange equations. It translates complex mathematical strings into 3D world-line trajectories, allowing you to see how "breaking" a symmetry (like shifting space or time) fundamentally alters how objects move.

---

## 🛠️ Technical Architecture
- **AI Core**: Gemma 4 (Deep Reasoning Mode) for symbolic physics derivation.
- **Visual Engine**: Three.js for real-time 3D world-line rendering.
- **Frontend**: Vanilla HTML5/JS/CSS with a custom Glassmorphic design system.
- **Math Logic**: Math.js for client-side physics integration.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Ollama**: [Download here](https://ollama.com).
- **Gemma 4**: Pull the model:
  ```bash
  ollama pull gemma4
  ```

### 2. Configure Environment
To allow the web interface to communicate with your local Ollama instance, you must enable CORS:
**Windows (PowerShell):**
```powershell
$env:OLLAMA_ORIGINS="*"; ollama serve
```

### 3. Run the App
Simply host the folder using any local server:
```bash
npx serve .
```

---

## 🧪 Scientific Exploration
Try entering these Lagrangians in the "Loom" to see different results:
- **Classical Oscillator**: `L = 1/2 m v^2 - 1/2 k x^2`
- **Anharmonic Space**: `L = 1/2 m v^2 - 1/4 λ x^4`
- **Relativistic Approximation**: `L = 1/2 m exp(v^2) - G M / r`

---

## 📄 License
This project is open-source and licensed under the **Apache 2.0 License**.
