// Vasanth Kumar G — Portfolio interactions (vanilla JS + Three.js 3D hero)
document.getElementById('year').textContent = new Date().getFullYear();

/* Mobile menu */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav nav');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.addEventListener('click', () => navLinks.classList.remove('open'));

/* Typing effect */
const roles = [
  'Python Full Stack applications',
  'Django web platforms',
  'REST API-driven products',
  'AI & computer-vision systems',
];
const typed = document.getElementById('typed');
let role = 0, char = roles[0].length, deleting = true;
function typeLoop() {
  const word = roles[role];
  typed.textContent = word.slice(0, char);
  if (deleting) {
    char--;
    if (char === 0) { deleting = false; role = (role + 1) % roles.length; }
  } else {
    char++;
    if (char === roles[role].length) { deleting = true; return setTimeout(typeLoop, 1900); }
  }
  setTimeout(typeLoop, deleting ? 34 : 62);
}
setTimeout(typeLoop, 1900);

/* Scroll reveal */
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
  { threshold: 0.14 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* 3D tilt cards */
document.querySelectorAll('.tilt').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => (card.style.transform = ''));
});

/* Contact form -> Python backend (app.py), with mailto fallback for static hosting */
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  const data = Object.fromEntries(new FormData(e.target));
  status.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('backend unavailable');
    status.textContent = '✅ Message sent. Thank you — I will get back to you soon!';
    e.target.reset();
  } catch {
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:vkofficials48@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app…';
  }
});

/* ---------- 3D hero: rotating wireframe geometry + particles (Three.js) ---------- */
(function init3D() {
  const canvas = document.getElementById('hero-3d');
  if (!canvas || typeof THREE === 'undefined') return; // graceful fallback: CSS glows remain
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 9;

  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.15, 1),
    new THREE.MeshBasicMaterial({ color: 0x7c5cff, wireframe: true, transparent: true, opacity: 0.55 })
  );
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.25, 0),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.8 })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.05, 0.035, 12, 140),
    new THREE.MeshBasicMaterial({ color: 0xff4ecd, transparent: true, opacity: 0.65 })
  );
  ring.rotation.x = Math.PI / 2.4;
  group.add(core, inner, ring);
  group.position.x = 2.6;
  scene.add(group);

  const count = 650;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 22;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0x9fd8ff, size: 0.045, transparent: true, opacity: 0.75 })
  );
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
  });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    group.position.x = w < 860 ? 0 : 2.6;
    group.position.y = w < 860 ? 1.9 : 0;
  }
  window.addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    core.rotation.y = t * 0.22; core.rotation.x = t * 0.12;
    inner.rotation.y = -t * 0.38; inner.rotation.z = t * 0.2;
    ring.rotation.z = t * 0.16;
    group.position.y += Math.sin(t * 1.2) * 0.0016;
    group.rotation.y += (mouseX * 0.55 - group.rotation.y) * 0.04;
    group.rotation.x += (mouseY * 0.4 - group.rotation.x) * 0.04;
    particles.rotation.y = t * 0.02;
    renderer.render(scene, camera);
  })();
})();
