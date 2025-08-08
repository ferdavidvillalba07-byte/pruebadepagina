document.addEventListener('DOMContentLoaded', function() {
    const phoneIcon = document.getElementById('phone-icon');
    const phoneDisplay = document.getElementById('phone-display');
    const displayedPhoneNumber = document.getElementById('displayed-phone-number');

    // Asigna un número de 10 dígitos (puedes cambiarlo aquí)
    displayedPhoneNumber.textContent = '0987654321'; // Número de 10 dígitos

    // Lightbox elements
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeButton = document.querySelector('.close-button');

    // ***** LA CLAVE ESTÁ AQUÍ: Seleccionar TODOS los elementos con la clase 'product-image-container' *****
    // Esto asegura que tanto el logo como las imágenes de los productos sean seleccionables.
    const elementsToMagnify = document.querySelectorAll('.product-image-container'); 

    // Función para abrir la lightbox
    function openLightbox(imageSrc) {
        lightboxImg.src = imageSrc;
        lightbox.classList.add('active'); // Añade la clase 'active' para mostrar y animar
        document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
    }

    // Función para cerrar la lightbox
    function closeLightbox() {
        lightbox.classList.remove('active'); // Quita la clase 'active' para ocultar
        document.body.style.overflow = 'auto'; // Permite el scroll de nuevo
    }

    // Añadir el evento click a cada contenedor de imagen (productos y logo)
    elementsToMagnify.forEach(container => {
        // Obtenemos la imagen src directamente del atributo data-full-image del contenedor
        // Esto es crucial para que funcione tanto en imágenes de producto como en el logo.
        const imageSrc = container.getAttribute('data-full-image');
        
        // Solo añade el listener si hay una ruta de imagen que mostrar
        if (imageSrc) {
            container.addEventListener('click', function() {
                openLightbox(imageSrc); 
            });
        }
    });

    // Añadir evento click al botón de cerrar
    closeButton.addEventListener('click', closeLightbox);

    // Añadir evento click a la superposición (para cerrar al hacer clic fuera de la imagen)
    lightbox.addEventListener('click', function(e) {
        // Cierra solo si se hace clic en el fondo oscuro, no en la imagen misma
        if (e.target === this) {
            closeLightbox();
        }
    });

    // Añadir evento para cerrar con la tecla 'Escape'
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape" && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    // Lógica para mostrar/ocultar el número de teléfono
    if (phoneIcon && phoneDisplay) {
        phoneIcon.addEventListener('click', function(event) {
            event.preventDefault(); // Evita que el enlace de '#' haga scroll a la parte superior
            phoneDisplay.classList.toggle('active'); // Alterna la clase 'active' para mostrar/ocultar
        });

        // Opcional: Cerrar el número si se hace clic fuera de él
        document.addEventListener('click', function(event) {
            if (!phoneIcon.contains(event.target) && !phoneDisplay.contains(event.target)) {
                phoneDisplay.classList.remove('active');
            }
        });
    }
});