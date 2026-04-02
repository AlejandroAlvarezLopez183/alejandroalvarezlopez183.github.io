const textElement = document.querySelector(".typing-text");

// AQUÍ PUEDES EDITAR LAS FRASES QUE QUIERES QUE SALGAN
const phrases = [
    "Desarrollador Backend",
    "Apasionado por la Robótica",
    "Entusiasta de la IA",
    "Usuario de Linux"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100; // Velocidad al escribir (ms)


window.addEventListener('scroll', reveal);

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        // Borrando texto
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Borra más rápido
    } else {
        // Escribiendo texto
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100; // Escribe normal
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        // Terminó de escribir la frase, espera un poco
        isDeleting = true;
        typeSpeed = 2000; // Espera 2 segundos antes de borrar
    } else if (isDeleting && charIndex === 0) {
        // Terminó de borrar, pasa a la siguiente frase
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pequeña pausa antes de escribir la nueva
    }

    setTimeout(typeEffect, typeSpeed);
}

// Iniciar el efecto cuando carga la página
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    reveal(); // Mostrar elementos ya visibles al cargar
});

const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // -60 es un ajuste por la altura del menú fijo
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute("id");
        }
    });

    navLi.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            if (current !== "") { // Evita activar todo si no hay ID
                a.classList.add("active");
            }
        }
    });
});

function reveal() {
    var reveals = document.querySelectorAll('.reveal');

    for (var i = 0; i < reveals.length; i++) {
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150; // Ajusta cuándo empieza la animación

        if (revealtop < windowheight - revealpoint) {
            reveals[i].classList.add('active');
        }
        else {
            reveals[i].classList.remove('active');
        }
    }
}

const menuIcon = document.getElementById("menu-icon");
const navLinks = document.querySelector(".nav-links");

function toggleMenu() {
    navLinks.classList.toggle("active-menu");
    if (navLinks.classList.contains("active-menu")) {
        menuIcon.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
        menuIcon.setAttribute("aria-label", "Cerrar menú");
    } else {
        menuIcon.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        menuIcon.setAttribute("aria-label", "Abrir menú");
    }
}

menuIcon.addEventListener("click", toggleMenu);
menuIcon.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleMenu();
    }
});

// Cerrar menú al hacer clic en un enlace (importante para UX)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active-menu");
        menuIcon.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        menuIcon.setAttribute("aria-label", "Abrir menú");
    });
});

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;
let mouse = {
    x: null,
    y: null,
    radius: 120 // Área de efecto del mouse
}

window.addEventListener('mousemove', function (event) {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Manejo del redimensionamiento de pantalla
window.addEventListener('resize', function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.1;
        this.speedX = (Math.random() * 0.5) - 0.25;
        this.speedY = (Math.random() * 0.5) - 0.25;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
    }
    update() {
        // Movimiento base
        this.x += this.speedX;
        this.y += this.speedY;

        // Interacción con el mouse
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let force = (mouse.radius - distance) / mouse.radius;
            let directionX = forceDirectionX * force * this.density;
            let directionY = forceDirectionY * force * this.density;

            this.x -= directionX;
            this.y -= directionY;
        }

        // Rebote en los bordes
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = 'rgba(100, 255, 218, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 8000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();

// Limpiar mouse cuando sale de la ventana
window.addEventListener('mouseout', function () {
    mouse.x = null;
    mouse.y = null;
});

// Año actual en el footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const toTop = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 500) { // Si bajamos 500px
        toTop.classList.add("active-btn");
    } else {
        toTop.classList.remove("active-btn");
    }
});