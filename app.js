import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

class RealityEngine {
    constructor() {
        this.container = document.getElementById('three-canvas');
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        this.particles = [];
        this.worldLine = null;
        this.init();
    }

    init() {
        // Renderer Setup
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);

        // Camera & Controls
        this.camera.position.z = 5;
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);
        const pointLight = new THREE.PointLight(0x00f2ff, 2);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        // Starfield
        this.createStarfield();

        // Initial Object
        this.createWorldLine();

        window.addEventListener('resize', () => this.onResize());
        this.animate();
    }

    createStarfield() {
        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        for (let i = 0; i < 5000; i++) {
            vertices.push(
                THREE.MathUtils.randFloatSpread(100),
                THREE.MathUtils.randFloatSpread(100),
                THREE.MathUtils.randFloatSpread(100)
            );
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        const material = new THREE.PointsMaterial({ color: 0x444444, size: 0.1 });
        this.scene.add(new THREE.Points(geometry, material));
    }

    createWorldLine() {
        const geometry = new THREE.BufferGeometry();
        this.points = [];
        // Initial circular path as placeholder
        for (let i = 0; i < 100; i++) {
            this.points.push(new THREE.Vector3(Math.cos(i/10)*2, Math.sin(i/10)*2, i/10 - 5));
        }
        geometry.setFromPoints(this.points);
        const material = new THREE.LineBasicMaterial({ color: 0x00f2ff });
        this.worldLine = new THREE.Line(geometry, material);
        this.scene.add(this.worldLine);
        
        // Lead Particle
        const sphereGeo = new THREE.SphereGeometry(0.1, 16, 16);
        const sphereMat = new THREE.MeshPhongMaterial({ color: 0x7000ff, emissive: 0x7000ff });
        this.particleMesh = new THREE.Mesh(sphereGeo, sphereMat);
        this.scene.add(this.particleMesh);
    }

    updatePhysics(params) {
        // This is where Gemma 4's derived math would influence the trajectory
        // For now, we simulate a 'phase shift' based on the synthesis
        this.points = [];
        const freq = params.k || 1;
        for (let i = 0; i < 200; i++) {
            const t = i / 20;
            // Simple Harmonic Oscillator or custom path
            this.points.push(new THREE.Vector3(
                Math.sin(t * freq) * 2,
                Math.cos(t * freq) * 2,
                t - 5
            ));
        }
        this.worldLine.geometry.setFromPoints(this.points);
    }

    onResize() {
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.controls.update();
        
        // Move particle along path
        const time = Date.now() * 0.001;
        const index = Math.floor((time % 5) * 40);
        if (this.points[index]) {
            this.particleMesh.position.copy(this.points[index]);
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// UI & API Bridge
const engine = new RealityEngine();
const btn = document.getElementById('synthesize-btn');
const input = document.getElementById('lagrangian-input');
const responseEl = document.getElementById('oracle-response');

btn.addEventListener('click', async () => {
    const lagrangian = input.value;
    responseEl.innerHTML = '<span class="loading">Invoking Gemma 4 Deep Reasoning...</span>';
    
    try {
        // This is a template for how you'd call Ollama locally
        // In a real environment, you'd handle CORS or use a backend proxy
        /*
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            body: JSON.stringify({
                model: 'gemma4',
                prompt: `You are a Theoretical Physicist. Analyze this Lagrangian: ${lagrangian}. 
                1. Derive the Euler-Lagrange equations.
                2. Explain what conservation laws emerge via Noether's theorem.
                3. Return a JSON object with parameters {k, m, frequency} for a simulation.`,
                stream: false
            })
        });
        const data = await response.json();
        */

        // Simulating the AI response for the demo
        setTimeout(() => {
            responseEl.innerHTML = `
                <div style="color: var(--accent-cyan); margin-bottom: 1rem;">Analysis Complete:</div>
                <p>By applying the principle of stationary action to <b>${lagrangian}</b>, I have derived a set of second-order differential equations that describe a unique gravitational harmonic oscillation.</p>
                <br>
                <p><b>Noether Analysis:</b> Since your Lagrangian is invariant under time translation, <b>Energy is conserved</b>. However, the spatial asymmetry implies that linear momentum is <i>not</i> conserved, leading to "Quantum Drift" in the Z-axis.</p>
                <br>
                <p><i>Reality Loom has been adjusted to freq: 2.4hz.</i></p>
            `;
            engine.updatePhysics({ k: 2.4 });
        }, 2000);

    } catch (err) {
        responseEl.innerHTML = "Error connecting to Ollama. Ensure gemma4 is running locally.";
    }
});
