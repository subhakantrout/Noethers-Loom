# 🌌 Noether's Loom: Synthetic Reality Engine

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Model: Gemma 4](https://img.shields.io/badge/AI_Core-Gemma_4-purple.svg)](https://blog.google/technology/ai/google-gemma-4-open-model/)
[![Powered by: Ollama](https://img.shields.io/badge/Runtime-Ollama-orange.svg)](https://ollama.com)

> "Mathematics is the loom upon which the laws of nature are woven."

**Noether's Loom** is a premium scientific web application that allows you to redefine the fundamental laws of physics. By manipulating the **Action** (the mathematical core of reality), you can synthesize new universes, explore emergent conservation laws, and visualize trajectories in 3D—all powered by the deep reasoning capabilities of **Gemma 4**.

---

## 📸 Interface Preview

![Synthesis Result](result.png)
*A custom Lagrangian being synthesized into a physical trajectory.*

---

## ✨ Key Features

### 🧠 Gemma 4 "Oracle" Integration
Unlike standard simulation tools that use hardcoded math, Noether's Loom uses **Gemma 4's Deep Reasoning Mode** to:
- **Symbolically Derive**: Solve complex Euler-Lagrange equations from raw text input.
- **Identify Symmetries**: Detect Time, Space, or Gauge symmetries and predict their corresponding conservation laws (Noether's Theorem).
- **Explain Phenomena**: Provide a qualitative "narrative" of what it would feel like to exist in your custom-math universe.

### 🎨 Premium Visual Engine
- **3D World-Line Rendering**: Real-time trajectory calculation using Three.js.
- **Glassmorphic UI**: A state-of-the-art "Midnight Void" interface designed for maximum scientific focus.
- **Quantum Backgrounds**: AI-generated cosmic field textures that respond to simulation state.

### 🧪 Mathematical Sandbox
- Input anything from a simple harmonic oscillator to complex, non-linear, or even non-standard kinetic energy terms (e.g., exponential velocities).

---

## 🔬 The Science: Noether's Theorem
Named after the legendary mathematician **Emmy Noether**, this theorem is the cornerstone of modern theoretical physics. It proves that:
1. **Invariance under Time Translation** → Conservation of **Energy**.
2. **Invariance under Space Translation** → Conservation of **Momentum**.
3. **Invariance under Rotation** → Conservation of **Angular Momentum**.

In Noether's Loom, when you "break" a symmetry in your math (e.g., making the potential dependent on position `x`), the AI correctly identifies that momentum is no longer conserved and visualizes the resulting "drift" or "force."

---

## 🚀 Getting Started

### 1. Prerequisites
- **Ollama**: [Download Ollama](https://ollama.com).
- **Gemma 4**: Pull the model (E4B or 31B recommended):
  ```bash
  ollama pull gemma4
  ```

### 2. Configure Environment (CORS)
To allow the browser to communicate with your local Ollama server, you must enable CORS origins.
**Windows (PowerShell):**
```powershell
$env:OLLAMA_ORIGINS="*"; ollama serve
```

### 3. Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/subhakantrout/Noethers-Loom.git
   ```
2. Serve the directory:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` in your browser.

---

## 📖 Example Syntheses

| Universe Type | Lagrangian Input | Emergent Property |
| :--- | :--- | :--- |
| **Classical Gravitational** | `L = 1/2 m v^2 - G M / r` | Inverse Square Law, Stable Orbits |
| **Anharmonic Quantum** | `L = 1/2 m v^2 - 1/2 k x^2 - 1/4 λ x^4` | Non-linear oscillations, Phase Shift |
| **Exponential Reality** | `L = 1/2 m exp(v^2) - V(x)` | Non-standard kinetics, "Super-fast" limit |

---

## 🛠️ Built With
- **AI Core**: [Gemma 4](https://ai.google.dev/gemma)
- **3D Engine**: [Three.js](https://threejs.org/)
- **Math Logic**: [Math.js](https://mathjs.org/)
- **Design**: Vanilla CSS (Glassmorphism)

---

## 📄 License
This project is licensed under the **Apache 2.0 License**.

## 🤝 Contributing
Contributions are welcome! Whether it's adding new 3D shaders, improving the Euler-Lagrange solver, or adding more scientific presets.

---
*Created by [subhakantrout](https://github.com/subhakantrout) with ❤️ for Science.*
