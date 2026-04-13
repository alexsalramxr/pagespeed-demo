// MALA PRÁCTICA: Esperar a window.onload para manipular el DOM atrasa todo innecesariamente
$(window).on('load', function() {
    console.log("jQuery ha cargado todas las imágenes y recursos. Ejecutando lógica...");

    // MALA PRÁCTICA: Inyección gigantesca de contenido asíncrono que causa Cumulative Layout Shift (CLS) fatal.
    // El loader original no tenía reserva de espacio, así que todo el Layout saldrá volando hacia abajo bruscamente.
    setTimeout(function() {
        $('#dynamic-content').html(`
            <div class="injected-box bg-warning p-4 border border-5 border-danger rounded text-dark text-start shadow-lg">
                <h2 class="fw-bold h4">¡OFERTON INCREÍBLE!</h2>
                <p>Muevo todo el contenido de la página hacia abajo bruscamente afectando toda la experiencia de usuario.</p>
                <img src="hero-large.jpg" class="img-fluid border border-dark mb-2" alt="Gran banner" style="max-height: 250px; width: 100%; object-fit: cover;">
                <p class="mb-0 text-danger fw-bold fs-5">¡Pésimo CLS registrado en Lighthouse!</p>
            </div>
        `);
    }, 2500);

    // MALA PRÁCTICA: Un manejador de eventos que bloquea intensivamente el Main Thread por usar jQuery ineficientemente y bucles pesados.
    // Esto arruina el INP (Interaction to Next Paint) y el FID (First Input Delay).
    $('#heavy-button').on('click', function() {
        var start = Date.now();
        var num = 0;
        
        // Bloquear el hilo principal simulando un cálculo extremo
        while (Date.now() - start < 3000) {
            num += Math.random();
        }
        
        $(this).text("¡Finalizado pesado: " + num.toFixed(2) + "!");
        
        // Más manipulación ineficiente del DOM usando jQuery dentro de loops
        for(let i=0; i<500; i++) {
            $('body').append('<div style="display:none;">Elemento basura ' + i + '</div>');
        }
    });

    // MALA PRÁCTICA: Iniciar librería pesada sin configuraciones asíncronas ni control de red
    $('.owl-carousel').owlCarousel({
        items: 1,
        loop: true,
        autoplay: true
    });

});
