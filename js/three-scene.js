/* ===============================
   THREE.JS 3D HERO BACKGROUND
=============================== */

const canvas = document.getElementById("hero-canvas");

if (canvas && typeof THREE !== "undefined") {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    camera.position.z = 6;

    const geometry = new THREE.TorusKnotGeometry(1.3, 0.35, 140, 20);

    const material = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        metalness: 0.65,
        roughness: 0.25,
        wireframe: true
    });

    const knot = new THREE.Mesh(geometry, material);
    knot.position.x = 2.8;
    scene.add(knot);

    const sphereGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x7c3aed
    });

    const particles = [];

    for (let i = 0; i < 90; i++) {
        const particle = new THREE.Mesh(sphereGeometry, sphereMaterial);

        particle.position.x = (Math.random() - 0.5) * 14;
        particle.position.y = (Math.random() - 0.5) * 9;
        particle.position.z = (Math.random() - 0.5) * 8;

        particle.userData = {
            speed: Math.random() * 0.01 + 0.003
        };

        scene.add(particle);
        particles.push(particle);
    }

    const light1 = new THREE.PointLight(0x00e5ff, 1.8);
    light1.position.set(4, 4, 4);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x7c3aed, 1.5);
    light2.position.set(-4, -3, 4);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("mousemove", (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    });

    function animate() {
        requestAnimationFrame(animate);

        knot.rotation.x += 0.004;
        knot.rotation.y += 0.006;

        knot.position.y = Math.sin(Date.now() * 0.001) * 0.25;
        knot.position.x = 2.8 + mouseX * 0.3;

        particles.forEach((particle, index) => {
            particle.position.y += particle.userData.speed;

            if (particle.position.y > 5) {
                particle.position.y = -5;
            }

            particle.rotation.x += 0.01;
            particle.rotation.y += 0.01;

            particle.position.x += Math.sin(Date.now() * 0.001 + index) * 0.0008;
        });

        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });
}