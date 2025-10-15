import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// ----- Escena, cámara y renderizador -----
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222); // fondo oscuro

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 3, 15); // cámara más alejada para ver todos los cubos

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// ----- Luz direccional -----
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(10, 15, 10);
scene.add(directionalLight);

// ----- Cubos -----
const cubes = [];
const colors = [0x00ff00, 0x0000ff, 0xff0000]; // verde, azul, rojo
const positionsX = [-5, 0, 5]; // más separación para que no choquen
const speeds = [0.01, 0.03, 0.06]; // velocidades diferentes
const size = 2; // tamaño de los cubos

for (let i = 0; i < 3; i++) {
    const geometry = new THREE.BoxGeometry(size, size, size);
    const material = new THREE.MeshStandardMaterial({ color: colors[i] });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.x = positionsX[i];
    cube.position.y = size / 2; // para que queden sobre el suelo
    scene.add(cube);
    cubes.push({ mesh: cube, speed: speeds[i] });
}

// ----- Animación -----
function animate() {
    requestAnimationFrame(animate);

    cubes.forEach(c => {
        c.mesh.rotation.x += c.speed;
        c.mesh.rotation.y += c.speed;
    });

    renderer.render(scene, camera);
}
animate();

// ----- Ajuste de ventana -----
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
