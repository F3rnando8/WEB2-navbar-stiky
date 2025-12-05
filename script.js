/* ===============================================
   NAVBAR STICKY - JAVASCRIPT
   =============================================== */

// Elementos
const navbar = document.getElementById('navbar');
const btnTop = document.getElementById('btnTop');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navbarSelect = document.getElementById('navbar-select'); // Nuevo selector
const navLinks = document.querySelectorAll('.nav-link');

// ------------------------------------------------
// 1. LÓGICA DEL SELECTOR DE NAVBAR
// ------------------------------------------------

// Función para cambiar la clase del navbar
function changeNavbarStyle(newClass) {
    // 1. Eliminar todas las clases de navbar existentes (navbar-1 a navbar-5)
    for (let i = 1; i <= 5; i++) {
        navbar.classList.remove(`navbar-${i}`);
    }
    
    // 2. Añadir la nueva clase seleccionada
    navbar.classList.add(newClass);
    
    // 3. Opcional: Cerrar el menú móvil si estaba abierto
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    
    console.log(`✅ Navbar cambiado a: ${newClass}`);
}

// Event listener para el selector
navbarSelect.addEventListener('change', (e) => {
    changeNavbarStyle(e.target.value);
});


// ------------------------------------------------
// 2. NAVBAR SCROLLED Y VOLVER ARRIBA
// ------------------------------------------------

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Añadir clase .scrolled cuando scrolleamos hacia abajo (después de 50px)
    if (currentScroll > 50) {
        // Añade la clase .scrolled a la clase actual del navbar (e.g., navbar-3 scrolled)
        navbar.classList.add('scrolled'); 
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Mostrar/Ocultar botón "Volver arriba"
    if (currentScroll > 500) {
        btnTop.classList.add('visible');
    } else {
        btnTop.classList.remove('visible');
    }
});

// Volver arriba
btnTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// ------------------------------------------------
// 3. MENÚ HAMBURGUESA (MÓVIL)
// ------------------------------------------------

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Cerrar el menú móvil al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ------------------------------------------------
// 4. INICIALIZACIÓN
// ------------------------------------------------

// Establecer la altura correcta del menú móvil (para el top)
function setNavMenuTop() {
    const navHeight = navbar.offsetHeight;
    navMenu.style.top = `${navHeight + 40}px`; // Altura del navbar + Altura del selector
}

// Ejecutar al cargar y redimensionar
window.addEventListener('load', setNavMenuTop);
window.addEventListener('resize', setNavMenuTop);

// Inicializar el estilo del selector al cargar
changeNavbarStyle(navbarSelect.value); 

console.log('🚀 Sistema de 5 Navbars Sticky Cargado.');