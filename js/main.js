// ESPERAR A QUE EL DOM ESTÉ COMPLETAMENTE CARGADO
document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // MENÚ MÓVIL (HAMBURGUESA)
  // ========================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Toggle del menú al hacer clic en el botón hamburguesa
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });

  // Cerrar menú al hacer clic en un enlace
  const navLinkItems = document.querySelectorAll(".nav-links a");
  navLinkItems.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.classList.remove("active");
    });
  });

  // Cerrar menú al hacer clic fuera de él
  document.addEventListener("click", function (e) {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove("active");
    }
  });

  // ========================================
  // SMOOTH SCROLL PARA NAVEGACIÓN
  // ========================================

  const allLinks = document.querySelectorAll('a[href^="#"]');

  allLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // ========================================
  // FORMULARIO DE CONTACTO
  // ========================================

  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Obtener valores del formulario
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const mensaje = document.getElementById("mensaje").value;

    // Aquí podrías enviar los datos a un servidor
    // Por ahora solo mostramos un mensaje de confirmación

    console.log("Formulario enviado:", {
      nombre,
      email,
      telefono,
      mensaje,
    });

    // Mostrar mensaje de éxito
    alert(
      "¡Gracias por tu mensaje, " +
        nombre +
        "! Nos pondremos en contacto contigo pronto."
    );

    // Limpiar el formulario
    contactForm.reset();
  });

  // ========================================
  // ANIMACIÓN DE TARJETAS AL HACER SCROLL
  // ========================================

  // Configuración del observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  // Callback cuando un elemento es visible
  const observerCallback = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  };

  // Crear el observer
  const observer = new IntersectionObserver(observerCallback, observerOptions);

  // Aplicar animación a las tarjetas de productos
  const productCards = document.querySelectorAll(".producto-card");
  productCards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.5s ease-out";
    observer.observe(card);
  });

  // ========================================
  // SCROLL TO TOP SUAVE
  // ========================================

  // Detectar scroll para mostrar/ocultar botón (opcional)
  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Aquí podrías agregar un botón "scroll to top" si lo deseas
    // Por ejemplo: mostrar botón cuando scroll > 300px
  });

  // ========================================
  // VALIDACIÓN ADICIONAL DE FORMULARIO
  // ========================================

  const emailInput = document.getElementById("email");
  const telefonoInput = document.getElementById("telefono");

  // Validar email en tiempo real
  emailInput.addEventListener("blur", function () {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
      this.style.borderColor = "#d32f2f";
    } else {
      this.style.borderColor = "#ddd";
    }
  });

  // Validar teléfono (solo números)
  telefonoInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9()-\s]/g, "");
  });

  // ========================================
  // MENSAJE DE BIENVENIDA EN CONSOLA
  // ========================================

  console.log(
    "%c🥖 Panadería El Trigal",
    "font-size: 20px; font-weight: bold; color: #945b35;"
  );
  console.log(
    "%cWebsite desarrollado con las mejores prácticas",
    "font-size: 12px; color: #c6712f;"
  );
});

// ========================================
// FUNCIONES AUXILIARES
// ========================================

// Función para formatear fecha (si la necesitas)
function formatearFecha(fecha) {
  const opciones = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return fecha.toLocaleDateString("es-MX", opciones);
}

// Función para validar email
function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Función para validar teléfono
function validarTelefono(telefono) {
  const regex = /^[0-9()-\s]{10,}$/;
  return regex.test(telefono);
}
