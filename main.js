    const slideContainer = document.querySelector('.carousel-slide');
    const images = document.querySelectorAll('.carousel-slide img');
    
    // Botones
    const prevBtn = document.querySelector('#prevBtn');
    const nextBtn = document.querySelector('#nextBtn');
    const dots = document.querySelectorAll('.dot');

    let counter = 0;
    const size = images[0].clientWidth;

    // Función para actualizar el carrusel
    function updateCarousel() {
        slideContainer.style.transform = 'translateX(' + (-size * counter) + 'px)';
        updateDots();
    }

    // Función para actualizar los puntos indicadores
    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active'));
        if(dots[counter]) dots[counter].classList.add('active');
    }

    // Botón Siguiente
    nextBtn.addEventListener('click', () => {
        if (counter >= images.length - 1) {
            counter = 0; // Vuelve al inicio si llega al final
        } else {
            counter++;
        }
        updateCarousel();
    });

    // Botón Anterior
    prevBtn.addEventListener('click', () => {
        if (counter <= 0) {
            counter = images.length - 1; // Va al final si está en el inicio
        } else {
            counter--;
        }
        updateCarousel();
    });

    // Hacer que sea responsivo (si cambias el tamaño de la ventana)
    window.addEventListener('resize', () => {
        const newSize = images[0].clientWidth;
        slideContainer.style.transform = 'translateX(' + (-newSize * counter) + 'px)';
    });
    
    // Auto-play (Opcional: cambia la imagen cada 5 segundos)
    setInterval(() => {
        if (counter >= images.length - 1) counter = -1;
        counter++;
        updateCarousel();
    }, 5000);
