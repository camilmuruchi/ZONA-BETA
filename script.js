// Espera a que todo el HTML esté cargado
document.addEventListener('DOMContentLoaded', function() {

    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('modal-close');
    let BD_PRODUCTOS_LIVE = []; // Usaremos esta variable para los productos

    // ======================================================
    // ⚙️ NUEVA FUNCIÓN: CARGAR PRODUCTOS DESDE LOCALSTORAGE
    // ======================================================
    function cargarProductos() {
        // Intenta cargar los productos desde el almacenamiento local del navegador
        const productosGuardados = localStorage.getItem('BD_PRODUCTOS');
        if (productosGuardados) {
            // Si existen productos guardados, úsalos
            BD_PRODUCTOS_LIVE = JSON.parse(productosGuardados);
        } else {
            // Si es la primera vez que se carga, usa los productos del archivo productos.js
            // y guárdalos en el almacenamiento para futuras visitas.
            BD_PRODUCTOS_LIVE = [...BD_PRODUCTOS]; // BD_PRODUCTOS viene del archivo original
            localStorage.setItem('BD_PRODUCTOS', JSON.stringify(BD_PRODUCTOS_LIVE));
        }
    }

    // ======================================================
    // ⚙️ FUNCIÓN PRINCIPAL: RENDERIZAR PRODUCTOS
    // ======================================================
    function renderizarProductos() {
        // Limpia las secciones antes de renderizar para evitar duplicados
        document.querySelectorAll('.contenedor-tarjetas').forEach(c => c.innerHTML = '');

        // Itera sobre cada producto en nuestra base de datos "en vivo"
        BD_PRODUCTOS_LIVE.forEach(producto => {
            const seccionContenedor = document.querySelector(`#${producto.seccion} .contenedor-tarjetas`);
            if (!seccionContenedor) {
                console.warn(`La sección "${producto.seccion}" para "${producto.nombre}" no fue encontrada.`);
                return;
            }

            const caracteristicasHTML = producto.caracteristicas.map(c => `<li>${c}</li>`).join('');
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';
            tarjeta.dataset.marca = producto.marca.toLowerCase();

            tarjeta.innerHTML = `
                <img src="${producto.imagenes[0] || 'img/placeholder.jpg'}" alt="${producto.nombre}" class="tarjeta-imagen-principal">
                <div class="tarjeta-contenido">
                    <h3 class="tarjeta-titulo">${producto.nombre}</h3>
                    <p class="tarjeta-marca">${producto.marca}</p>
                    <p class="tarjeta-subtitulo">${producto.subtitulo}</p>
                    <ul class="tarjeta-caracteristicas">
                        ${caracteristicasHTML}
                    </ul>
                    <p class="tarjeta-precio">${producto.precio}</p>
                    <a href="${crearLinkWhatsApp(producto)}" target="_blank" aria-label="WhatsApp" class="whatsapp-btn">
                        <i class="fab fa-whatsapp"></i> Consultar
                    </a>
                </div>
            `;

            tarjeta.addEventListener('click', (e) => {
                if (e.target.closest('a')) return;
                abrirModalConProducto(producto);
            });

            seccionContenedor.appendChild(tarjeta);
        });
    }


    // ======================================================
    // 🖼️ LÓGICA DE LA VENTANA MODAL (Sin cambios)
    // ======================================================
    function abrirModalConProducto(producto) {
        modalContent.innerHTML = '';

        const slidesHTML = producto.imagenes.map(img => `<img src="${img}" alt="Vista de ${producto.nombre}" class="carousel-slide">`).join('');
        const carouselHTML = `
            <div class="carousel">
                <div class="carousel-track">${slidesHTML}</div>
                <button class="carousel-btn prev" aria-label="Imagen anterior">&lt;</button>
                <button class="carousel-btn next" aria-label="Siguiente imagen">&gt;</button>
            </div>
        `;

        const caracteristicasHTML = producto.caracteristicas.map(c => `<li>${c}</li>`).join('');
        const contenidoHTML = document.createElement('div');
        contenidoHTML.className = 'tarjeta-contenido';
        contenidoHTML.innerHTML = `
            <h3 class="tarjeta-titulo">${producto.nombre}</h3>
            <p class="tarjeta-marca">${producto.marca}</p>
            <p class="tarjeta-subtitulo">${producto.subtitulo}</p>
            <p class="tarjeta-precio">${producto.precio}</p>
            <ul class="tarjeta-caracteristicas">${caracteristicasHTML}</ul>
            <a href="${crearLinkWhatsApp(producto)}" target="_blank" aria-label="WhatsApp" class="whatsapp-btn">
                <i class="fab fa-whatsapp"></i> Consultar
            </a>
        `;

        modalContent.innerHTML = carouselHTML;
        modalContent.appendChild(contenidoHTML);

        const carouselEnModal = modalContent.querySelector('.carousel');
        if (carouselEnModal) {
            inicializarCarousel(carouselEnModal);
        }

        document.body.classList.add('modal-abierto');
        modalOverlay.classList.add('visible');
    }

    function cerrarModal() {
        document.body.classList.remove('modal-abierto');
        modalOverlay.classList.remove('visible');
    }

    closeModalBtn.addEventListener('click', cerrarModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) cerrarModal();
    });


    // ======================================================
    // 🎠 LÓGICA DEL CARRUSEL (Sin cambios)
    // ======================================================
    function inicializarCarousel(carouselContainer){const track=carouselContainer.querySelector(".carousel-track");if(!track)return;const slides=Array.from(track.children),nextButton=carouselContainer.querySelector(".carousel-btn.next"),prevButton=carouselContainer.querySelector(".carousel-btn.prev");if(slides.length<=1){nextButton&&(nextButton.style.display="none"),prevButton&&(prevButton.style.display="none");return}let currentIndex=0;const moveToSlide=targetIndex=>{const slideWidth=slides[0].getBoundingClientRect().width;track.style.transform=`translateX(-${slideWidth*targetIndex}px)`,currentIndex=targetIndex};nextButton.addEventListener("click",e=>{e.stopPropagation(),moveToSlide((currentIndex+1)%slides.length)}),prevButton.addEventListener("click",e=>{e.stopPropagation(),moveToSlide((currentIndex-1+slides.length)%slides.length)}),window.addEventListener("resize",()=>moveToSlide(currentIndex)),moveToSlide(0)}


    // ======================================================
    // 📞 LÓGICA DE WHATSAPP (Sin cambios)
    // ======================================================
    function crearLinkWhatsApp(producto) {
        const numero = '59169868000';
        const caracteristicasTexto = producto.caracteristicas.map(c => `- ${c}`).join('%0A');
        const mensaje = `Hola, estoy interesado en este producto:%0A%0A*${producto.nombre}*%0A${producto.precio}%0A%0ACaracterísticas:%0A${caracteristicasTexto}`;
        return `https://api.whatsapp.com/send?phone=${numero}&text=${mensaje}`;
    }


    // ======================================================
    // 🏁 INICIALIZACIÓN
    // ======================================================
    
    // 1. Carga los productos desde el almacenamiento local
    cargarProductos();

    // 2. Dibuja todos los productos en la página
    renderizarProductos();

    // 3. Configura los filtros
    const todasLasTarjetas = document.querySelectorAll('.tarjeta');
    const checkboxes = document.querySelectorAll('#filtro-marcas input[type="checkbox"]');
    function filtrarTarjetas(){const marcasSeleccionadas=Array.from(checkboxes).filter(c=>c.checked).map(c=>c.value);todasLasTarjetas.forEach(t=>{const marca=t.dataset.marca;marcasSeleccionadas.length===0||marcasSeleccionadas.includes(marca)?t.classList.remove("oculto"):t.classList.add("oculto")})}checkboxes.forEach(c=>{c.addEventListener("change",filtrarTarjetas)});

    // 4. Configura el menú lateral
    const btnMenu=document.getElementById("btn-menu"),navLateral=document.getElementById("menu-lateral");btnMenu.addEventListener("click",()=>navLateral.classList.toggle("expanded"));

});