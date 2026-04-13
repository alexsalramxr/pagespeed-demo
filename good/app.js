// BUENA PRÁCTICA: Uso de Vanilla JS. `DOMContentLoaded` arranca antes que `window.onload`.
document.addEventListener('DOMContentLoaded', () => {

    const dynamicContainer = document.getElementById('dynamic-content-placeholder');
    const button = document.getElementById('efficient-button');

    // BUENA PRÁCTICA (Híbrida Vanilla + jQuery):
    // El espacio fue reservado en CSS (Skeleton). Usamos jQuery SÓLO para comodidad de manipulación rápida, no para bucles masivos.
    setTimeout(() => {
        // Cacheamos el elemento jQuery (Práctica recomendada para no saturar memoria)
        const $container = $(dynamicContainer);

        $container.removeClass('skeleton-loader').addClass('filled').html(`
            <div style="padding: 20px; text-align: center;">
                <h2 style="margin-bottom: 10px;" class="fw-bold text-success h4">¡OFERTON HÍBRIDO SIN SALTOS!</h2>
                <p style="margin: 0;">Usamos Vanilla JS para lo crítico y <b>jQuery</b> para modificar cómodamente el DOM. El Layout se mantuvo sólido.</p>
            </div>
        `);
    }, 2500);

    // BUENA PRÁCTICA: Aliviar el Main Thread fragmentando tareas pesadas (Yielding to the main thread).
    // Esto asegura que la interacción de usuario (INP/FID) siga siendo instantánea.
    button.addEventListener('click', () => {

        button.textContent = "Procesando...";
        button.disabled = true;

        // Dividimos un cálculo largo en fragmentos que se ejecutan asincrónicamente
        // para dar oportunidad al navegador de responder a clics, scrollear o repintar pantalla.
        function processChunk(start, end) {
            let num = 0;
            for (let i = start; i < end; i++) {
                num += Math.random();
            }
            return num;
        }

        // Simulamos el trabajo asíncrono con requestAnimationFrame o setTimeout(..., 0)
        setTimeout(() => {
            const result = processChunk(0, 10000000); // Tarea más pequeña que bloquea muy poco tiempo

            // Re-habilitamos la interfaz después del trabajo simulado
            button.textContent = "¡Completado sin bloquear la UI!";
            button.disabled = false;
        }, 0);

        // BUENA PRÁCTICA: Al agregar cientos de elementos, se utiliza un `DocumentFragment` 
        // para afectar el DOM en un solo paso (Batch DOM Update) en lugar de causar Reflows/Repaints consecutivos.
        setTimeout(() => {
            const fragment = document.createDocumentFragment();
            for (let i = 0; i < 50; i++) {
                const el = document.createElement('div');
                el.style.display = 'none'; // oculto, solo como ejemplo tonto de inyección
                el.textContent = `Item ${i}`;
                fragment.appendChild(el);
            }
            document.body.appendChild(fragment);
        }, 0);

    });

    // Función para corregir Accesibilidad (A11y) de Owl Carousel
    // Los botones (dots) generados automáticamente no tienen texto ni aria-label, lo que falla en Lighthouse.
    function applyAriaLabels(event) {
        $(event.target).find('.owl-dot').each(function (index) {
            $(this).attr('aria-label', 'Ir a la diapositiva ' + (index + 1));
        });
        $(event.target).find('.owl-prev').attr('aria-label', 'Diapositiva anterior');
        $(event.target).find('.owl-next').attr('aria-label', 'Diapositiva siguiente');
    }

    // BUENA PRÁCTICA: Inicialización Inteligente de Componentes Pesados
    // Se activa de forma asíncrona (gracias al 'defer') y usamos 'lazyLoad'.
    $('#good-owl').show().owlCarousel({
        items: 1,
        lazyLoad: true, // Directiva para evitar 'Defer Offscreen Images'
        loop: true,
        onInitialized: function (event) {
            // Corregimos la queja de Accesibilidad
            applyAriaLabels(event);

            // BUENA PRÁCTICA (Salvaguarda CLS): 
            // Quitamos la caja fantasma gris una vez que el búho aterrizó.
            $('#owl-wrapper').removeClass('skeleton-loader').css('min-height', 'auto');
        }
    });

    // BUENA PRÁCTICA (El LCP Definitivo): 
    // Mismo concepto de Progressive Enhancement pero con "CSS Fallback".
    // No usamos clon DOM, Owl toma la rienda y la regla CSS local se anula sola.
    $('#mega-good-owl').owlCarousel({
        items: 1,
        lazyLoad: true, // Vital para los slides 2, 3, 4 y 5
        autoplay: true,
        onInitialized: function (event) {
            // Accesibilidad de Lighthouse al 100
            applyAriaLabels(event);

            // Retiramos la animación gris de Skeleton del wrapper padre.
            $('#mega-carousel-wrapper').removeClass('skeleton-loader');
        }
    });

});
