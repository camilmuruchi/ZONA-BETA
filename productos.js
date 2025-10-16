// ======================================================
// 📦 BASE DE DATOS DE PRODUCTOS
// ======================================================
// Aquí se almacena toda la información de los productos.
// Para agregar un nuevo producto, simplemente copia una de
// las estructuras { ... }, pégala al final (antes del ']')
// y modifica los datos.

const BD_PRODUCTOS = [
  {
    id: 'asus-vivobook-e150ga',
    seccion: 'i3-r3', // ID de la sección donde aparecerá
    marca: 'asus',
    nombre: 'ASUS VivoBook E150GA',
    precio: 'Bs 5.973',
    subtitulo: 'Precio con factura',
    imagenes: [
      'img/ASUS VivoBook E150GA/ASUS VivoBook E150GA-1.jpg',
      'img/ASUS VivoBook E150GA/ASUS VivoBook E150GA-2.jpg',
      'img/ASUS VivoBook E150GA/ASUS VivoBook E150GA-3.jpg'
    ],
    caracteristicas: [
      'Procesador Intel Core i3-N305',
      'Memoria RAM 8 GB DDR4',
      'Unidad SSD de 256 GB',
      'Pantalla 15.6" Full HD',
      'Windows 11 Home (licencia)',
      'Color: Negro elegante',
      'Teclado: Español'
    ]
  },
  // --- PEGA AQUÍ LOS NUEVOS PRODUCTOS GENERADOS ---
    
  
];