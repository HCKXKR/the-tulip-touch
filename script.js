// GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
gsap.from(".hero-title", {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    delay: 0.2
});

gsap.from(".hero-subtitle", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    delay: 0.4
});

gsap.from(".hero-cta", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    delay: 0.6
});

gsap.from(".parallax-img-wrapper", {
    scale: 0.8,
    rotation: 5,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)",
    delay: 0.3
});

// Scroll Triggers for About Section
gsap.from(".about-text", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    x: -100,
    opacity: 0,
    duration: 1
});

gsap.from(".about-visual", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    x: 100,
    rotation: -10,
    opacity: 0,
    duration: 1
});

// Eraser Cards Stagger Animation
gsap.from(".eraser-card", {
    scrollTrigger: {
        trigger: ".menu-highlights",
        start: "top 75%",
    },
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.7)"
});

// Eraser Illusion Logic
const eraserWrappers = document.querySelectorAll('.eraser-img-wrapper');

eraserWrappers.forEach(wrapper => {
    const colorImg = wrapper.querySelector('.img-color');
    
    wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Use a 120px radius "eraser" to reveal color
        colorImg.style.clipPath = `circle(120px at ${x}px ${y}px)`;
    });
    
    wrapper.addEventListener('mouseleave', () => {
        colorImg.style.clipPath = `circle(0px at 50% 50%)`;
    });
});

// Connect Section
gsap.from(".info-card", {
    scrollTrigger: {
        trigger: ".connect",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: "power3.out"
});

// --- Three.js Background Implementation --- //
const canvas = document.querySelector('#webgl-canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 3;
scene.add(camera);

// Add some floating 2D line-like particles (representing sketch/ink)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 300; // not too many to keep the clean look
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Create a material that looks like ink dots
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x000000,
    transparent: true,
    opacity: 0.8
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Mouse interaction
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX / sizes.width - 0.5;
    mouseY = event.clientY / sizes.height - 0.5;
});

// Window Resize Handling
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
});

// Animation Loop
const clock = new THREE.Clock();

const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    // Rotate the particle system slowly
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // Add slight mouse interaction
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
};

tick();
