// =========================================================
// Berrio Window Tint — interacción del sitio
// =========================================================

// ── Diccionario de traducciones ──
const translations = {
  es: {
    navServices: "Servicios",
    navSimulator: "Simulador",
    navPromo: "Promoción",
    navPrices: "Precios",
    promoFilm: "Precio con película Nano Carbon.",
    promoAllPrices: "Ver todos los precios",
    priceTitle: "Precios",
    priceLead: "Instalación en nuestro taller de Gainesville. Elige la película y el vehículo.",
    priceBadgePromo: "Precio de la promoción",
    priceBadgeBest: "Máximo rechazo de calor",
    pSedan: "Sedán",
    pSuv: "SUV / Pickup",
    pWindshield: "Parabrisas completo",
    pStrip: "Franja del parabrisas",
    pTwo: "2 ventanas",
    pFull: "Completa",
    pRear: "Vidrio trasero",
    priceCtaCarbon: "Cotizar con Nano Carbon",
    priceCtaCeramic: "Cotizar con Nano Ceramic",
    priceRemovalTitle: "Remoción de tinte viejo",
    priceRemovalDesc: "Retiramos la película vieja y el pegamento sin dañar el vidrio ni el desempañador.",
    priceRemovalNote: "La remoción se confirma después de inspeccionar el vehículo.",
    priceCtaRemoval: "Cotizar remoción",
    priceFoot: "Sedán y SUV / Pickup incluyen ventanas laterales y vidrio trasero. Precios en dólares (USD).",
    simPriceLabel: "Precio",
    bookSquare: "Reservar cita",
    hoursTitle: "Horario",
    hMonFri: "Lunes a viernes",
    hSat: "Sábado",
    hSun: "Domingo",
    hHolidayTitle: "Horario de fiestas",
    h1224: "24 de diciembre",
    h1225: "25 de diciembre",
    h1225note: "Solo con cita confirmada. Confírmala antes de venir.",
    h1231: "31 de diciembre",
    h0101: "1 de enero",
    hClosed: "Cerrado",
    footerHours: "Lun–Vie 8–6 · Sáb 9–5 · Dom 9–2",
    vcapCivic: "Honda Civic en nuestro taller",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navContact: "Contacto",
    navSms: "Enviar mensaje de texto",
    cotizar: "Cotizar",
    barCall: "Llamar",

    heroLead: "Polarizado profesional para tu vehículo, tu casa y tu negocio en Gainesville, Florida. Menos calor, menos deslumbramiento y más privacidad.",
    heroCta: "Cotiza gratis",
    heroServices: "Ver servicios",
    statUv: "de rayos UV bloqueados",
    statHeat: "de calor",
    statLifetime: "De por vida",
    statWarranty: "de garantía",

    servicesTitle: "Vidrio para manejar, vivir y trabajar mejor",
    servicesLead: "Instaladores certificados y servicio el mismo día.",
    serviceAuto: "Polarizado automotriz",
    serviceAutoDesc: "Láminas cerámicas y nano carbón, instaladas en nuestro taller de N Main St.",
    auto1: "Bloquea rayos UV y protege la tapicería.",
    auto2: "Reduce el calor interior y ahorra combustible.",
    auto3: "Mayor privacidad y seguridad en el vehículo.",
    ctaVehicle: "Cotizar mi vehículo",
    svcMoreA: "También hacemos",
    svcMoreRemoval: "remoción de tinte",
    svcMoreAnd: "y",
    svcMorePpf: "película de protección de pintura",
    serviceRes: "Polarizado residencial",
    res1: "Disminuye el consumo de energía en casa.",
    res2: "Protege muebles y pisos de la decoloración.",
    res3: "Refuerza la seguridad y brinda privacidad.",
    ctaHome: "Cotizar mi casa",
    serviceCom: "Polarizado comercial",
    com1: "Mejora la eficiencia energética en oficinas.",
    com2: "Protege equipos y mobiliario.",
    com3: "Privacidad y estética profesional.",
    ctaBusiness: "Cotizar mi negocio",

    simTitle: "Prueba el tono antes de elegirlo",
    simLead: "VLT es el porcentaje de luz que deja pasar el vidrio. Menor porcentaje, más oscuro.",
    simNote: "Representación ilustrativa sobre la foto de un cliente. No es una medición exacta: el tono real cambia con la luz y el vidrio.",
    simFront: "Puertas delanteras",
    simRear: "Puertas traseras",
    simNone: "Sin",
    simSedan: "Sedán",
    simSuv: "SUV o van",
    simFilm: "Lámina",
    filmCeramic: "Nano cerámica",
    filmNano: "Nano carbón",
    filmCeramicDesc: "Máximo rechazo de calor y UV, sin interferencia de señal. El tono se ve igual; la diferencia es el calor que sientes.",
    filmNanoDesc: "Excelente durabilidad y tonos profundos de alta calidad, a un precio más accesible.",
    simCta: "Cotizar esta combinación",
    legalOk: "Dentro de los límites de Florida según la lámina. El vidrio de fábrica puede bajar la medición final.",
    legalFront: "En Florida, las puertas delanteras deben dejar pasar al menos 28% de luz. Elige 30% o más claro.",
    legalRearSedan: "En un sedán, las puertas traseras deben dejar pasar al menos 15% de luz en Florida.",
    legalRearSuv: "En SUV y van, las puertas traseras deben dejar pasar al menos 6% de luz en Florida.",

    cmpTitle: "Desliza para ver la diferencia",
    cmpLead: "A la izquierda, el vidrio original. A la derecha, la misma foto con el polarizado simulado.",
    cmpReal: "El resultado real en esta Nissan Frontier.",
    cmpBefore: "Antes",
    cmpAfter: "Después, simulado",

    promoTitle: "Vehículos nuevos con vidrios originales, Delivery, Uber y DoorDash: precios especiales",
    promoCta: "Escríbenos y agenda",
    promoSedanTitle: "Sedán completo",
    promoSedanDesc: "Las cuatro ventanas laterales y el vidrio trasero.",
    promoTruckTitle: "Pick-up, SUV y van",
    promoTruckDesc: "Ventanas laterales y vidrios traseros.",
    promoNote: "Parabrisas, franja y remoción tienen costo adicional.",

    galTitle: "Salidos de nuestro taller",
    galAll: "Todos",
    galSedan: "Sedanes",
    galSuv: "SUVs",
    galTruck: "Camionetas",
    galBa: "Antes y después",
    galMore: "Ver",
    galMoreSuffix: "más",
    galBefore: "Antes",
    galAfter: "Después",

    vidTitle: "Mira cómo trabajamos",
    vcapHeat: "¿Cuál bloquea más calor?",
    vcapShrink: "Termoformado del vidrio trasero",
    vcapDarker: "Más oscuro no es más protección",
    vcapSilverado: "Chevrolet Silverado: 30% adelante, 15% atrás, 100% legal",
    vcapSierra: "GMC Sierra 2026, cerámico",
    vcapAccord: "Honda Accord 2011, cerámico",
    vcapBronco: "Ford Bronco 2026, polarizado completo",
    vcapYukon: "GMC Yukon Denali",
    vcapCamry26: "Toyota Camry 2026, polarizado completo",
    vcapBmw: "BMW 340i 2016, 5%",
    vcapLincoln: "Lincoln MKX: 5% y parabrisas 30%",
    vcapBefore: "Antes y después",
    vcapRemoval: "Remoción e instalación: 5% y parabrisas 20%",
    vcapSpark: "Chevrolet Spark 2014, 15%",
    vcapSonata: "Hyundai Sonata 2012, nano carbón",
    vcapRam: "RAM 2500",
    vcapFrontier: "Nissan Frontier",
    vcapCamry05: "Toyota Camry 2005, nano cerámico",
    vcapKia: "Kia Optima, polarizado completo",
    vcapKia2: "Kia Optima en el taller",
    vcapRecent: "Trabajo reciente",
    vcapStory: "Nuestra historia",
    vcapThanks: "Gracias por su apoyo, Gainesville",
    vcapShop: "Nuestro taller en 2625 N Main St",

    revCount: "reseñas en Google",
    revTitle: "Lo dicen quienes ya nos eligieron",
    revProfile: "Ver el perfil en Google",
    revNote: "Algunas reseñas están traducidas de su idioma original.",
    leerMas: "Leer más",

    formTitle: "Tu cotización, en un par de minutos",
    formLead: "Cuéntanos qué quieres polarizar y te respondemos con un precio para tu caso. Tiempo estimado de respuesta: 24 horas.",
    formTalk: "¿Prefieres hablar?",
    wzStep: "Paso",
    wzOf: "de",
    wzT1: "Información del vehículo",
    wzT1b: "Tipo de servicio",
    wzT2: "Ventanas",
    wzT3: "Lámina y tono",
    wzT4: "Tus datos",
    wzT5: "Contacto",
    wzT6: "Confirmar",
    wzQ1: "¿En qué trabajamos?",
    wzQ2: "¿Qué ventanas?",
    wzQ3: "Lámina y tono",
    wzQ4: "¿A quién le enviamos la cotización?",
    wzQ5: "¿Cómo prefieres que te contactemos?",
    wzQ6: "Revisa y envía",
    wzHelp2: "Elige todas las que apliquen.",
    wzHelp3: "¿No estás seguro? Déjalo en blanco y te recomendamos el tono ideal.",
    wzBack: "Atrás",
    wzNext: "Continuar",
    sendBtn: "Enviar solicitud",
    optAuto: "Polarizado automotriz",
    optElim: "Remoción de tinte",
    optProt: "Protección de pintura",
    optRes: "Ventanas de casa",
    optCom: "Ventanas de negocio",
    vehType: "Tipo de vehículo",
    vehSedan: "Sedán o cupé",
    vehSuv: "SUV",
    vehTruck: "Camioneta",
    vehVan: "Van",
    anio: "Año",
    selectYear: "Selecciona el año",
    marca: "Marca",
    modelo: "Modelo",
    ventElimSin: "Remoción sin parabrisas",
    ventElimCon: "Remoción con parabrisas",
    ventCompSin: "Instalación completa sin parabrisas",
    ventCompCon: "Instalación completa con parabrisas",
    ventDelanteras: "Ventanas delanteras (2 puertas frontales)",
    ventTrLaterales: "Ventanas traseras (2 puertas traseras)",
    ventCuatro: "Cuatro ventanas de puertas",
    ventParabrisas: "Solo parabrisas",
    ventTrasera: "Solo ventana trasera",
    ventTecho: "Techo solar",
    ventTechoPan: "Techo solar panorámico",
    ventUna: "Solo una ventana",
    ventSunstrip: "Sunstrip (franja del parabrisas)",
    porcentajeLabel: "Nivel de oscuridad (% VLT)",
    ceramicoDesc: "Máximo rechazo de calor y UV. Sin interferencia de señal.",
    nanocarbonDesc: "Excelente durabilidad y tonos profundos de alta calidad.",
    nombre: "Nombre",
    apellido: "Apellido",
    email: "Correo electrónico",
    telefono: "Teléfono",
    emailPH: "ejemplo@correo.com",
    contactText: "Mensaje de texto",
    contactCall: "Llamada telefónica",
    contactEmail: "Correo electrónico",
    notesTitle: "Notas adicionales",
    notasPH: "¿Algún requisito o pregunta especial?",
    terms: "Acepto los Términos de Servicio y la Política de Privacidad, y consiento recibir comunicaciones sobre mi solicitud.",
    errService: "Elige el tipo de servicio.",
    errVehicleType: "Elige el tipo de vehículo.",
    errVehicle: "Completa el año, la marca y el modelo.",
    errWindows: "Elige al menos una opción.",
    errPerson: "Completa tu nombre, apellido, correo y teléfono.",
    errEmail: "Revisa el correo electrónico.",
    errContact: "Elige cómo prefieres que te contactemos.",
    sumService: "Servicio",
    sumVehicle: "Vehículo",
    sumWindows: "Ventanas",
    sumFilm: "Lámina",
    sumTone: "Tono",
    sumName: "Nombre",
    sumEmail: "Correo",
    sumPhone: "Teléfono",
    sumContact: "Contacto",
    sumNotes: "Notas",
    comboText: "Del simulador: delanteras {front}, traseras {rear}, lámina {film}, {body}.",
    toneNone: "Sin polarizado",

    locationTitle: "Visítanos",
    getDirections: "Cómo llegar",
    openMaps: "Abrir en Google Maps",
    footerDesc: "Berrío Window Tint, empresa en Gainesville, Florida, dedicada al tinte profesional de ventanas para vehículos, residencias y espacios comerciales.",
    quicklinks: "Enlaces rápidos",
    schedule: "Programar una cita",
    footerServices: "Servicios",
    footerAuto: "Polarizado de automóviles",
    footerPaint: "Película protectora de pintura",
    footerCom: "Tintado comercial",
    footerRes: "Polarizado residencial",
    contactInfo: "Información de contacto",
    footerRights: "© 2026 Berrío Window Tint - Todos los derechos reservados.",
    whatsappTooltip: "¡Escríbenos!",
    smsTooltip: "¡Envíanos un mensaje!",

    quoteSuccessTitle: "¡Cotización Enviada!",
    quoteSuccessDesc: "Hemos recibido tu solicitud correctamente. Nos pondremos en contacto contigo muy pronto.",
    quoteSuccessTimeLabel: "Tiempo de respuesta estimado:",
    quoteSuccessTimeValue: "24 horas",
    quoteSuccessBtn: "Entendido",
    quoteErrorTerms: "Debes aceptar los términos y condiciones.",
    quoteErrorSubmit: "Hubo un error al enviar. Intenta de nuevo.",

    testimonial1Text: "Tuve una excelente experiencia con esta compañía. Desde el principio fueron muy profesionales, puntuales y muy atentos. Me explicaron todo el proceso claramente.",
    testimonial2Text: "Quedé muy impresionado con su profesionalismo y la eficiencia con la que se completó el trabajo. La calidad de la instalación es excelente.",
    testimonial3Text: "Excelente atención y la calidad del trabajo 100/100 como cliente muy satisfecho, Sr Franklin el mejor definitivamente.",
    testimonial4Text: "Pensé que duraría en entregarme mi auto en 5 horas y fue en tiempo récord. 3 horas ya estaba listo. Recomendado.",
    testimonial5Text: "Me hizo dos vehículos el mismo día y su trabajo es fenomenal. Además, deja todo limpio y limpia tus ventanas al terminar.",
    testimonial6Text: "Muy buen servicio, puntual, muy atento, flexible con los precios y confiable. Lo recomiendo ampliamente.",
    testimonial7Text: "Mi amigo Franklin instaló el polarizado en mi Ford F-150. Todo quedó perfecto y la calidad es excelente.",
    testimonial8Text: "Berrios tiene el mejor servicio, un gran tipo; definitivamente búscalo para tus necesidades de polarizado.",
    testimonial9Text: "Escuché sobre este señor y decidí darle una oportunidad. Vaya sorpresa. Hizo un trabajo increíble en mi GMC Acadia 2017, así que volví para que también hiciera mi Town and Country 2007. Excelente servicio, acción rápida. Frankie conoce muy bien su oficio. Lo recomiendo ampliamente. #TopNotch.",
    testimonial10Text: "Quiero expresar mi más sincero agradecimiento al señor Franklin por el excelente trabajo realizado. Desde el primer momento demostró profesionalismo, puntualidad y atención a cada detalle.",
    testimonial11Text: "Una experiencia excepcional y sin complicaciones. Su atención al detalle en el trabajo de polarizado fue excelente, y el tiempo de entrega fue sorprendentemente rápido.",
    testimonial12Text: "Excelente servicio y atención, recomendado 100%, mi RAV4 quedó excelente.",
    testimonial13Text: "¡Muy rápido y confiable! Hizo un excelente trabajo y usa polarizado cerámico, que es mejor que el polarizado regular. ¡Sin quejas!",
    testimonial14Text: "Excelente servicio, muy amable y muy profesional. De verdad me encantó cómo me dejó el carro, lo recomiendo. Además tiene excelente precio.",
    testimonial15Text: "Lo hicieron muy rápido. Muy profesionales y con excelente comunicación.",
    testimonial16Text: "¡Berrío Window Tint hizo un trabajo increíble! El servicio fue profesional, amable y eficiente de principio a fin. Se nota que se sienten orgullosos de su trabajo, y la calidad del polarizado quedó excelente. Todo se ve limpio, parejo e instalado profesionalmente, sin bordes descuidados ni imperfecciones. Estoy muy contento con cómo quedó mi vehículo y definitivamente recomendaría Berrío Window Tint a cualquiera que busque un excelente servicio y trabajo de alta calidad.",
    testimonial17Text: "Experiencia increíble, muy buen precio, trabajo profesional. Definitivamente lo recomendaré a cualquiera que necesite polarizado.",
    testimonial18Text: "Hizo un trabajo excepcional, este es mi tercer vehículo y he quedado muy satisfecho. Siempre ha sido profesional y trabaja con integridad; puedo decir que es uno de los mejores de la ciudad.",
    testimonial19Text: "Me reemplazó el techo solar y no tuvo problema en que yo llevara mi propia pieza. Es muy flexible y puede hacer muchos otros trabajos personalizados bajo pedido. Mientras esperaba, lo vi polarizar una camioneta enorme y puedo dar fe de que es muy hábil en lo que hace.",
    testimonial20Text: "¡Servicio excepcional! Después de ver el fantástico trabajo que el Sr. Franklin Berrío hizo en nuestro Honda Accord 2008, inmediatamente llevamos nuestro Mitsubishi Outlander 2016 para polarizarlo también. Trabajo rápido, de alta calidad y con gran profesionalismo. El Sr. Franklin Berrío es un maestro en su oficio. ¡Lo recomendamos ampliamente!",
    testimonial21Text: "Berrío Window Tint es el mejor de Gainesville. Trabajo nítido, limpio y profesional, un polarizado increíble. El Sr. Franklin es el mejor del negocio del polarizado de autos. Muy satisfecho con su trabajo, ¡gracias! 👍",
    testimonial22Text: "Franklin es un duro tiñando vidrios. Trabajó en mi Toyota Camry 2026, excelente, dedicado, cuidadoso y limpio. Lo recomiendo al 100%. Muy satisfecha.",
    testimonial23Text: "Son los mejores, me encantó cómo luce mi carrito. Los recomiendo 💯 y los precios súper económicos. ¡Muchas gracias!",
    testimonial24Text: "Fue rápido, la comunicación fue excelente y muy amable. 10/10 lo recomiendo.",
    testimonial25Text: "Mejoró mucho el confort que siento al conducir mi vehículo, especialmente a las horas del mediodía, cuando el sol es muy brillante y caliente.",
    testimonial26Text: "¡Berrio Tint fue fantástico! Franklin es un experto polarizando vidrios. Fue rápido, cortés y profesional. El resultado se ve espectacular. ¡Mi más alta recomendación!",
    testimonial27Text: "Excelente calidad y precio, servicio rápido.",
    testimonial28Text: "Amable y muy trabajador. Franklin estuvo dispuesto a dar más de lo esperado para terminar el trabajo el mismo día.",
    testimonial29Text: "Le volví a polarizar el carro a mi esposa, ¡hizo un gran trabajo y a un precio razonable! Sin duda volveré con él en el futuro.",
    testimonial30Text: "Franklin fue muy atento, amable y profesional. Retiró el polarizado viejo de mi vidrio trasero y luego aplicó el nuevo con el máximo cuidado. Solo tardó un par de horas y el resultado se ve fantástico. ¡Y a un precio súper razonable! De ahora en adelante solo iré a Berrio para polarizar. ✨",
    testimonial31Text: "Trabajo de muy alta calidad por una fracción del costo de otros lugares. Definitivamente traeré mis otros vehículos aquí cuando llegue el momento.",
    testimonial32Text: "Los más profesionales en todo North Central Florida. Si quieren un trabajo de calidad con materiales premium no tienen que buscar ningún otro sitio; los conocimientos de Franklin y las atenciones de su personal les harán sentirse completamente seguros con su inversión."
  },

  en: {
    navServices: "Services",
    navSimulator: "Simulator",
    navPromo: "Promotion",
    navPrices: "Prices",
    promoFilm: "Price with Nano Carbon film.",
    promoAllPrices: "See all prices",
    priceTitle: "Prices",
    priceLead: "Installed at our Gainesville shop. Pick your film and your vehicle.",
    priceBadgePromo: "Promo price",
    priceBadgeBest: "Maximum heat rejection",
    pSedan: "Sedan",
    pSuv: "SUV / Pickup",
    pWindshield: "Full windshield",
    pStrip: "Windshield sun strip",
    pTwo: "2 windows",
    pFull: "Full vehicle",
    pRear: "Rear glass",
    priceCtaCarbon: "Quote with Nano Carbon",
    priceCtaCeramic: "Quote with Nano Ceramic",
    priceRemovalTitle: "Old tint removal",
    priceRemovalDesc: "We remove the old film and adhesive without damaging the glass or the defroster.",
    priceRemovalNote: "Removal is confirmed after we inspect the vehicle.",
    priceCtaRemoval: "Quote removal",
    priceFoot: "Sedan and SUV / Pickup include side windows and rear glass. Prices in US dollars.",
    simPriceLabel: "Price",
    bookSquare: "Book an appointment",
    hoursTitle: "Hours",
    hMonFri: "Monday to Friday",
    hSat: "Saturday",
    hSun: "Sunday",
    hHolidayTitle: "Holiday hours",
    h1224: "December 24",
    h1225: "December 25",
    h1225note: "Confirmed appointments only. Please confirm before coming in.",
    h1231: "December 31",
    h0101: "January 1",
    hClosed: "Closed",
    footerHours: "Mon–Fri 8–6 · Sat 9–5 · Sun 9–2",
    vcapCivic: "Honda Civic at our shop",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navContact: "Contact",
    navSms: "Send a text message",
    cotizar: "Get a quote",
    barCall: "Call",

    heroLead: "Professional window tint for your vehicle, home and business in Gainesville, Florida. Less heat, less glare and more privacy.",
    heroCta: "Free quote",
    heroServices: "See services",
    statUv: "of UV rays blocked",
    statHeat: "less heat",
    statLifetime: "Lifetime",
    statWarranty: "warranty",

    servicesTitle: "Glass to drive, live and work better",
    servicesLead: "Certified installers and same-day service.",
    serviceAuto: "Automotive tint",
    serviceAutoDesc: "Ceramic and nano carbon films, installed at our N Main St shop.",
    auto1: "Blocks UV rays and protects your upholstery.",
    auto2: "Reduces interior heat and saves fuel.",
    auto3: "More privacy and security in your vehicle.",
    ctaVehicle: "Quote my vehicle",
    svcMoreA: "We also do",
    svcMoreRemoval: "tint removal",
    svcMoreAnd: "and",
    svcMorePpf: "paint protection film",
    serviceRes: "Residential tint",
    res1: "Lowers energy use at home.",
    res2: "Protects furniture and floors from fading.",
    res3: "Adds security and privacy.",
    ctaHome: "Quote my home",
    serviceCom: "Commercial tint",
    com1: "Improves energy efficiency in offices.",
    com2: "Protects equipment and furniture.",
    com3: "Privacy and a professional look.",
    ctaBusiness: "Quote my business",

    simTitle: "Try the shade before you choose",
    simLead: "VLT is the percentage of light the glass lets through. Lower percentage, darker tint.",
    simNote: "Illustration over a customer's photo. Not an exact measurement: the real shade changes with light and glass.",
    simFront: "Front doors",
    simRear: "Rear doors",
    simNone: "None",
    simSedan: "Sedan",
    simSuv: "SUV or van",
    simFilm: "Film",
    filmCeramic: "Nano ceramic",
    filmNano: "Nano carbon",
    filmCeramicDesc: "Maximum heat and UV rejection, no signal interference. The shade looks the same; the difference is the heat you feel.",
    filmNanoDesc: "Great durability and deep, high-quality shades at a more affordable price.",
    simCta: "Quote this combination",
    legalOk: "Within Florida limits for the film. Factory glass can lower the final reading.",
    legalFront: "In Florida, front doors must let at least 28% of light through. Choose 30% or lighter.",
    legalRearSedan: "On a sedan, rear doors must let at least 15% of light through in Florida.",
    legalRearSuv: "On SUVs and vans, rear doors must let at least 6% of light through in Florida.",

    cmpTitle: "Slide to see the difference",
    cmpLead: "On the left, the original glass. On the right, the same photo with simulated tint.",
    cmpReal: "The real result on this Nissan Frontier.",
    cmpBefore: "Before",
    cmpAfter: "After, simulated",

    promoTitle: "New vehicles with factory glass, Delivery, Uber and DoorDash: special prices",
    promoCta: "Message us to book",
    promoSedanTitle: "Full sedan",
    promoSedanDesc: "All four side windows and the rear glass.",
    promoTruckTitle: "Pickup, SUV and van",
    promoTruckDesc: "Side windows and rear glass.",
    promoNote: "Windshield, sun strip and removal cost extra.",

    galTitle: "Fresh out of our shop",
    galAll: "All",
    galSedan: "Sedans",
    galSuv: "SUVs",
    galTruck: "Trucks",
    galBa: "Before and after",
    galMore: "See",
    galMoreSuffix: "more",
    galBefore: "Before",
    galAfter: "After",

    vidTitle: "See how we work",
    vcapHeat: "Which one blocks more heat?",
    vcapShrink: "Heat-shrinking the rear glass",
    vcapDarker: "Darker doesn't mean more protection",
    vcapSilverado: "Chevrolet Silverado: 30% front, 15% rest, 100% legal",
    vcapSierra: "2026 GMC Sierra, ceramic",
    vcapAccord: "2011 Honda Accord, ceramic",
    vcapBronco: "2026 Ford Bronco, full tint",
    vcapYukon: "GMC Yukon Denali",
    vcapCamry26: "2026 Toyota Camry, full tint",
    vcapBmw: "2016 BMW 340i, 5%",
    vcapLincoln: "Lincoln MKX: 5% and 30% windshield",
    vcapBefore: "Before and after",
    vcapRemoval: "Removal and install: 5% and 20% windshield",
    vcapSpark: "2014 Chevrolet Spark, 15%",
    vcapSonata: "2012 Hyundai Sonata, nano carbon",
    vcapRam: "RAM 2500",
    vcapFrontier: "Nissan Frontier",
    vcapCamry05: "2005 Toyota Camry, nano ceramic",
    vcapKia: "Kia Optima, full tint",
    vcapKia2: "Kia Optima at the shop",
    vcapRecent: "Recent work",
    vcapStory: "Our story",
    vcapThanks: "Thank you for your support, Gainesville",
    vcapShop: "Our shop at 2625 N Main St",

    revCount: "Google reviews",
    revTitle: "Hear it from those who chose us",
    revProfile: "See our Google profile",
    revNote: "Some reviews were translated from their original language.",
    leerMas: "Read more",

    formTitle: "Your quote, in a couple of minutes",
    formLead: "Tell us what you want tinted and we'll reply with a price for your case. Estimated response time: 24 hours.",
    formTalk: "Rather talk?",
    wzStep: "Step",
    wzOf: "of",
    wzT1: "Vehicle information",
    wzT1b: "Service type",
    wzT2: "Windows",
    wzT3: "Film and shade",
    wzT4: "Your details",
    wzT5: "Contact",
    wzT6: "Confirm",
    wzQ1: "What are we working on?",
    wzQ2: "Which windows?",
    wzQ3: "Film and shade",
    wzQ4: "Who should we send the quote to?",
    wzQ5: "How would you like us to contact you?",
    wzQ6: "Review and send",
    wzHelp2: "Choose all that apply.",
    wzHelp3: "Not sure? Leave it blank and we'll recommend the right shade.",
    wzBack: "Back",
    wzNext: "Continue",
    sendBtn: "Send request",
    optAuto: "Automotive tint",
    optElim: "Tint removal",
    optProt: "Paint protection",
    optRes: "Home windows",
    optCom: "Business windows",
    vehType: "Vehicle type",
    vehSedan: "Sedan or coupe",
    vehSuv: "SUV",
    vehTruck: "Pickup",
    vehVan: "Van",
    anio: "Year",
    selectYear: "Select the year",
    marca: "Make",
    modelo: "Model",
    ventElimSin: "Removal without windshield",
    ventElimCon: "Removal with windshield",
    ventCompSin: "Full install without windshield",
    ventCompCon: "Full install with windshield",
    ventDelanteras: "Front windows (2 front doors)",
    ventTrLaterales: "Rear windows (2 rear doors)",
    ventCuatro: "All four door windows",
    ventParabrisas: "Windshield only",
    ventTrasera: "Rear window only",
    ventTecho: "Sunroof",
    ventTechoPan: "Panoramic sunroof",
    ventUna: "Just one window",
    ventSunstrip: "Sun strip (windshield brow)",
    porcentajeLabel: "Darkness level (% VLT)",
    ceramicoDesc: "Maximum heat and UV rejection. No signal interference.",
    nanocarbonDesc: "Great durability and deep, high-quality shades.",
    nombre: "First name",
    apellido: "Last name",
    email: "Email",
    telefono: "Phone",
    emailPH: "example@email.com",
    contactText: "Text message",
    contactCall: "Phone call",
    contactEmail: "Email",
    notesTitle: "Additional notes",
    notasPH: "Any special requirements or questions?",
    terms: "I accept the Terms of Service and Privacy Policy, and I consent to receive communications about my request.",
    errService: "Choose the type of service.",
    errVehicleType: "Choose the vehicle type.",
    errVehicle: "Fill in the year, make and model.",
    errWindows: "Choose at least one option.",
    errPerson: "Fill in your first name, last name, email and phone.",
    errEmail: "Please check the email address.",
    errContact: "Choose how you'd like us to contact you.",
    sumService: "Service",
    sumVehicle: "Vehicle",
    sumWindows: "Windows",
    sumFilm: "Film",
    sumTone: "Shade",
    sumName: "Name",
    sumEmail: "Email",
    sumPhone: "Phone",
    sumContact: "Contact",
    sumNotes: "Notes",
    comboText: "From the simulator: front {front}, rear {rear}, {film} film, {body}.",
    toneNone: "No tint",

    locationTitle: "Visit us",
    getDirections: "Get directions",
    openMaps: "Open in Google Maps",
    footerDesc: "Berrio Window Tint is a Gainesville, Florida company dedicated to professional window tinting for vehicles, homes and commercial spaces.",
    quicklinks: "Quick links",
    schedule: "Book an appointment",
    footerServices: "Services",
    footerAuto: "Automotive tint",
    footerPaint: "Paint protection film",
    footerCom: "Commercial tint",
    footerRes: "Residential tint",
    contactInfo: "Contact information",
    footerRights: "© 2026 Berrio Window Tint - All rights reserved.",
    whatsappTooltip: "Chat with us!",
    smsTooltip: "Send us a text!",

    quoteSuccessTitle: "Quote Sent!",
    quoteSuccessDesc: "We have successfully received your request. We will contact you shortly.",
    quoteSuccessTimeLabel: "Estimated response time:",
    quoteSuccessTimeValue: "24 hours",
    quoteSuccessBtn: "Got it",
    quoteErrorTerms: "You must accept the terms and conditions.",
    quoteErrorSubmit: "There was an error sending your request. Please try again.",

    testimonial1Text: "I had an excellent experience with this company. From the start they were very professional, punctual, and attentive. They explained the whole process clearly.",
    testimonial2Text: "I was very impressed with your professionalism and the efficiency with which the work was completed. The quality of the installation is excellent.",
    testimonial3Text: "Excellent service and the quality of the work is 100/100 — as a very satisfied customer, Mr. Franklin is definitely the best.",
    testimonial4Text: "I thought it would take 5 hours to get my car back, but it was done in record time — ready in just 3 hours. Highly recommended.",
    testimonial5Text: "Got two vehicles done in the same day and he does phenomenal work. He also cleans up after himself and cleans your windows when he is finished.",
    testimonial6Text: "Very good service, punctual, very helpful, very accommodating in pricing and trustworthy. Highly recommend.",
    testimonial7Text: "My friend Franklin installed window tint on my Ford F-150. Everything turned out perfect and the quality is excellent.",
    testimonial8Text: "Berrios has the best service, great guy, definitely see him for your window tinting needs.",
    testimonial9Text: "Heard about this gentleman and figured I'd give him a try. Man oh man. Did such an awesome job with my 2017 GMC Acadia, I went back and had him do my 2007 Town and Country. Great service, fast action. Frankie knows his business. Highly recommend him. #TopNotch.",
    testimonial10Text: "I want to express my sincere gratitude to Mr. Franklin for the excellent work done. From the very first moment he showed professionalism, punctuality, and attention to every detail.",
    testimonial11Text: "An exceptional, hassle-free experience. Their attention to detail on the tint job was outstanding, and the turnaround time was impressively fast.",
    testimonial12Text: "Excellent service and attention, 100% recommended — my RAV4 turned out excellent.",
    testimonial13Text: "Very fast and dependable! Did a great job and uses ceramic tint which is better than the regular tint! No complaints here!!",
    testimonial14Text: "Excellent service, very friendly and very professional. I truly loved how they left my car, I recommend them. Plus, they have excellent prices.",
    testimonial15Text: "Got it done very fast. Very professional and communicative.",
    testimonial16Text: "Berrio Window Tint did an amazing job! The service was professional, friendly, and efficient from start to finish. You can tell they take pride in their work, and the quality of the tint came out excellent. Everything looks clean, even, and professionally installed with no sloppy edges or imperfections. I'm very happy with how my vehicle turned out and would definitely recommend Berrio Window Tint to anyone looking for great service and high-quality work!",
    testimonial17Text: "Amazing experience, great price, professional job. Will definitely recommend to anyone who needs tinting.",
    testimonial18Text: "Did an outstanding job, this is my third vehicle and I was very pleased. Has always been professional and works with integrity and I can say one of the best in town.",
    testimonial19Text: "He replaced my sunroof, and had no issues that I brought my own part. He is super flexible and can do lots of other customized work upon request. While waiting, I saw him tint a huge pickup truck and can attest that he is skilled in what he does.",
    testimonial20Text: "Outstanding service! After seeing the fantastic job Mr. Franklin Berrio did on our 2008 Honda Accord, we immediately brought back our 2016 Mitsubishi Outlander for tinting. Fast work, high quality, and great professionalism. Mr. Franklin Berrio is a master of his craft. We highly recommend him!",
    testimonial21Text: "Berrio Window Tint is the best in Gainesville. Sharp, clean and professional work, awesome tinting. Mr Franklin is the best in the business of tinting cars. Very satisfied with his work, thanks 👍",
    testimonial22Text: "Franklin is the best when it comes to tinting car windows. He did an excellent job on my Toyota Camry 2026, clean, dedicated, careful. I recommend him 100%, number one. Very pleasant person.",
    testimonial23Text: "They are the best, I loved how my car looks. I recommend them 💯 and the prices are super affordable. Thank you so much!",
    testimonial24Text: "Was quick, communication was on point, and very kind. 10/10 would recommend.",
    testimonial25Text: "It greatly improved my comfort while driving, especially around midday when the sun is very bright and hot.",
    testimonial26Text: "Berrio tint was fantastic! Franklin is an expert at tinting windows. He was fast, courteous, and professional. The results look outstanding. Highest recommendation!",
    testimonial27Text: "Excellent quality and price, quick service.",
    testimonial28Text: "Friendly and hard working. Franklin was willing to go above and beyond to get the job done the same day.",
    testimonial29Text: "I had my wife’s tint redone, he did a great job & at a reasonable price!! I will be using him in the future for sure!",
    testimonial30Text: "Franklin was so responsive, kind, and professional. He removed the old tint on my rear window, then applied new tint with the utmost care. He only took a couple hours, and the finished product looks fantastic! Super reasonable price as well. I am only going to Berrio for window tinting from here on out! ✨",
    testimonial31Text: "Very high quality of work for a fraction of the cost of some of these other places. I am definitely going to bring my other vehicles here when the time comes.",
    testimonial32Text: "The most professional in all of North Central Florida. If you want quality work with premium materials, look no further — Franklin's expertise and his team's attention will make you feel completely confident in your investment."
  }
};

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.es[key] || '';
}

// ── Reservas en Square ──
// Pega aquí el enlace de reservas de Square (ej. https://book.squareup.com/appointments/...).
// Mientras esté vacío, los botones "Reservar cita" se quedan ocultos y el
// enlace del pie sigue llevando al formulario de cotización.
const SQUARE_BOOKING_URL = 'https://squareup.com/appointments/book/LPN5BWRQ1P165';

(function () {
  if (!SQUARE_BOOKING_URL) return;
  document.querySelectorAll('[data-square]').forEach(el => {
    el.href = SQUARE_BOOKING_URL;
    el.hidden = false;
  });
  document.querySelectorAll('[data-square-link]').forEach(el => {
    el.href = SQUARE_BOOKING_URL;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });
})();

// ── Horario: marca el día de hoy y oculta las fechas de fiestas ya pasadas ──
(function () {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const holiday = document.getElementById('holiday-hours');
  let specialToday = false;
  if (holiday) {
    if (today >= holiday.dataset.until) holiday.hidden = true;
    holiday.querySelectorAll('[data-date]').forEach(row => {
      if (row.dataset.date < today) row.hidden = true;
      if (row.dataset.date === today) { row.classList.add('is-today'); specialToday = true; }
    });
  }
  if (!specialToday) {
    document.querySelectorAll('.hours-list [data-days]').forEach(row => {
      if (row.dataset.days.split(',').includes(String(now.getDay()))) row.classList.add('is-today');
    });
  }
})();

// ── Idioma ──
let currentLang = 'en';
try {
  const saved = localStorage.getItem('berrio-lang');
  if (saved === 'es' || saved === 'en') currentLang = saved;
} catch (e) { /* almacenamiento no disponible */ }

function changeLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = translations[lang][el.getAttribute('data-i18n')];
    if (value) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const value = translations[lang][el.getAttribute('data-i18n-placeholder')];
    if (value) el.setAttribute('placeholder', value);
  });
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  try { localStorage.setItem('berrio-lang', lang); } catch (e) { /* sin almacenamiento */ }
  document.dispatchEvent(new CustomEvent('languagechange'));
}

document.querySelectorAll('.lang-switch button').forEach(btn => {
  btn.addEventListener('click', () => changeLanguage(btn.dataset.lang));
});

// Deslizar con el dedo (visor de fotos)
function addSwipe(el, onPrev, onNext) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx > 0) onPrev(); else onNext();
  }, { passive: true });
}

// ── Menú móvil ──
(function () {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  const backdrop = document.getElementById('nav-backdrop');
  if (!toggle || !nav || !backdrop) return;

  function setOpen(open) {
    toggle.classList.toggle('open', open);
    nav.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  backdrop.addEventListener('click', () => setOpen(false));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && nav.classList.contains('open')) setOpen(false);
  });
})();

// Resalta en el menú la sección visible
(function () {
  const links = Array.from(document.querySelectorAll('.main-nav ul a'));
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => obs.observe(s));
})();

// ── Inicio: arrastrar la línea diagonal para comparar con y sin polarizado ──
(function () {
  const media = document.getElementById('hero-compare');
  const handle = media?.querySelector('.hero-handle');
  if (!media || !handle) return;

  const MIN = 34, MAX = 92;
  let pos = 64;
  const set = (p) => {
    pos = Math.max(MIN, Math.min(MAX, p));
    media.style.setProperty('--pos', pos.toFixed(2) + '%');
  };

  let dragging = false;
  handle.addEventListener('pointerdown', (e) => {
    dragging = true;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const r = media.getBoundingClientRect();
    // El centro de la manija está 3% a la izquierda de --pos
    set(((e.clientX - r.left) / r.width) * 100 + 3);
  });
  const stop = () => { dragging = false; };
  handle.addEventListener('pointerup', stop);
  handle.addEventListener('pointercancel', stop);
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { set(pos - 3); e.preventDefault(); }
    if (e.key === 'ArrowRight') { set(pos + 3); e.preventDefault(); }
  });
})();

// ── Comparador antes / después ──
(function () {
  const box = document.getElementById('compare');
  const range = box?.querySelector('.compare-range');
  if (!box || !range) return;
  const update = () => box.style.setProperty('--pos', range.value + '%');
  range.addEventListener('input', update);
  update();
})();

// ── Simulador de tono ──
const simState = { front: 35, rear: 15, body: 'sedan', film: 'Ceramico' };

(function () {
  const front = document.getElementById('glass-front');
  const rear = document.getElementById('glass-rear');
  const legal = document.getElementById('sim-legal');
  const legalMsg = document.getElementById('sim-legal-msg');
  const filmDesc = document.getElementById('film-desc');
  const simPrice = document.getElementById('sim-price');
  if (!front || !rear) return;

  // Mismos precios que la tabla de la sección #precios
  const PRICES = { Ceramico: { sedan: 280, suv: 350 }, Nanocarbon: { sedan: 200, suv: 250 } };

  // Qué tan oscuro se ve cada VLT sobre la foto (aproximado)
  const OPACITY = { 0: 0, 50: 0.38, 35: 0.52, 30: 0.58, 20: 0.7, 15: 0.78, 5: 0.9 };

  function legalKey() {
    if (simState.front && simState.front < 28) return 'legalFront';
    if (simState.body === 'sedan' && simState.rear && simState.rear < 15) return 'legalRearSedan';
    if (simState.body === 'suv' && simState.rear && simState.rear < 6) return 'legalRearSuv';
    return 'legalOk';
  }

  function render() {
    front.style.opacity = OPACITY[simState.front];
    rear.style.opacity = OPACITY[simState.rear];
    document.querySelectorAll('.sim-controls .vlt-seg').forEach(seg => {
      const value = simState[seg.dataset.target];
      seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(Number(b.dataset.vlt) === value)));
    });
    document.querySelectorAll('.film-toggle button').forEach(b => b.setAttribute('aria-checked', String(b.dataset.film === simState.film)));
    const key = legalKey();
    legal.classList.toggle('is-warning', key !== 'legalOk');
    legalMsg.textContent = t(key);
    filmDesc.setAttribute('data-i18n', simState.film === 'Ceramico' ? 'filmCeramicDesc' : 'filmNanoDesc');
    filmDesc.textContent = t(filmDesc.getAttribute('data-i18n'));
    if (simPrice) {
      const filmName = simState.film === 'Ceramico' ? 'Nano Ceramic' : 'Nano Carbon';
      const bodyName = t(simState.body === 'suv' ? 'pSuv' : 'pSedan');
      simPrice.innerHTML = `${t('simPriceLabel')}: <strong>$${PRICES[simState.film][simState.body]}</strong> <span>${filmName} · ${bodyName}</span>`;
    }
  }

  document.querySelectorAll('.sim-controls .vlt-seg').forEach(seg => {
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-vlt]');
      if (!btn) return;
      simState[seg.dataset.target] = Number(btn.dataset.vlt);
      render();
    });
  });
  document.querySelectorAll('input[name="sim-body"]').forEach(r => r.addEventListener('change', () => {
    simState.body = r.value;
    render();
  }));
  document.querySelectorAll('.film-toggle button').forEach(b => b.addEventListener('click', () => {
    simState.film = b.dataset.film;
    render();
  }));

  // Lleva la combinación elegida al formulario de cotización
  document.getElementById('sim-quote')?.addEventListener('click', () => {
    if (typeof quoteFromSimulator === 'function') quoteFromSimulator();
  });

  document.addEventListener('languagechange', render);
  render();
})();

// ── Galería: filtros, "ver más" y visor ──
(function () {
  const grid = document.getElementById('g-grid');
  if (!grid) return;
  const items = Array.from(grid.querySelectorAll('.g-item'));
  const tabs = Array.from(document.querySelectorAll('.g-filters button'));
  const moreBtn = document.getElementById('g-more');
  const moreN = document.getElementById('g-more-n');
  let filter = 'all';
  let expanded = false;

  function matches(item) {
    if (filter === 'all') return true;
    if (filter === 'ba') return item.hasAttribute('data-ba');
    return item.dataset.cat === filter;
  }

  function render() {
    let hiddenExtras = 0;
    items.forEach(item => {
      let show = matches(item);
      if (show && filter === 'all' && !expanded && item.classList.contains('is-extra')) {
        show = false;
        hiddenExtras++;
      }
      item.classList.toggle('is-hidden', !show);
    });
    moreN.textContent = hiddenExtras;
    moreBtn.parentElement.hidden = hiddenExtras === 0;
    tabs.forEach(tab => tab.setAttribute('aria-selected', String(tab.dataset.filter === filter)));
  }

  tabs.forEach(tab => tab.addEventListener('click', () => {
    filter = tab.dataset.filter;
    render();
  }));
  moreBtn.addEventListener('click', () => {
    expanded = true;
    render();
  });
  render();

  // Visor de fotos con anterior / siguiente
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  let visible = [];
  let index = 0;
  let lastFocus = null;

  function show(i) {
    index = (i + visible.length) % visible.length;
    const item = visible[index];
    const img = item.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.alt;
    lbCap.textContent = item.querySelector('figcaption')?.textContent.trim() || '';
  }

  function open(item) {
    visible = items.filter(it => !it.classList.contains('is-hidden'));
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    show(visible.indexOf(item));
    lightbox.querySelector('.lightbox-close').focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
    lastFocus?.focus();
  }

  items.forEach(item => item.querySelector('.g-open').addEventListener('click', () => open(item)));
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  lightbox.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  addSwipe(lightbox, () => show(index - 1), () => show(index + 1));
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
})();

// ── Carruseles horizontales: flechas ──
document.querySelectorAll('.arrow[data-scroll]').forEach(btn => {
  const track = document.querySelector(btn.dataset.scroll);
  if (!track) return;
  btn.addEventListener('click', () => {
    track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.8, behavior: 'smooth' });
  });
});

(function () {
  document.querySelectorAll('.track').forEach(track => {
    const arrows = document.querySelectorAll(`.arrow[data-scroll="#${track.id}"]`);
    function update() {
      const max = track.scrollWidth - track.clientWidth - 2;
      arrows.forEach(a => {
        a.disabled = Number(a.dataset.dir) < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
      });
    }
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();

// ── Videos: se cargan solo al reproducirlos ──
(function () {
  const cards = Array.from(document.querySelectorAll('.v-card'));
  if (!cards.length) return;

  function stop(card) {
    const video = card.querySelector('video');
    video.pause();
    card.classList.add('is-paused');
  }

  cards.forEach(card => {
    const video = card.querySelector('video');
    const button = card.querySelector('.v-play');

    button.addEventListener('click', () => {
      if (video.dataset.src) {
        video.src = video.dataset.src;
        video.removeAttribute('data-src');
      }
      if (video.paused) {
        cards.forEach(c => { if (c !== card) stop(c); });
        video.muted = false;
        card.classList.add('is-playing');
        card.classList.remove('is-paused');
        button.setAttribute('aria-label', 'Pausar video');
        video.play().catch(() => {
          // Si el navegador no permite sonido, se reproduce en silencio
          video.muted = true;
          video.play().catch(() => {});
        });
      } else {
        stop(card);
        button.setAttribute('aria-label', 'Reproducir video');
      }
    });

    video.addEventListener('ended', () => {
      card.classList.remove('is-playing', 'is-paused');
      video.currentTime = 0;
      button.setAttribute('aria-label', 'Reproducir video');
    });
  });

  // Pausa el video si sale de la pantalla
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting && !entry.target.querySelector('video').paused) stop(entry.target);
      });
    }, { threshold: 0.2 });
    cards.forEach(c => obs.observe(c));
  }
})();

// ── Reseñas: "Leer más" abre la reseña completa al frente ──
(function () {
  const cards = Array.from(document.querySelectorAll('.r-card'));
  const modal = document.getElementById('r-modal');
  if (!cards.length || !modal) return;
  const modalText = document.getElementById('r-modal-text');
  const modalName = document.getElementById('r-modal-name');
  let lastFocus = null;

  function checkOverflow() {
    cards.forEach(card => {
      const text = card.querySelector('.r-text');
      card.querySelector('.r-more').classList.toggle('visible', text.scrollHeight > text.clientHeight + 2);
    });
  }

  function open(card) {
    lastFocus = document.activeElement;
    modalText.textContent = card.querySelector('.r-text').textContent;
    modalName.textContent = card.querySelector('.r-name').textContent;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.r-modal-close').focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus();
  }

  cards.forEach(card => {
    card.querySelector('.r-more').addEventListener('click', () => open(card));
    // Un clic en cualquier parte de una reseña recortada también la abre
    card.addEventListener('click', (e) => {
      if (e.target.closest('.r-more')) return;
      if (card.querySelector('.r-more').classList.contains('visible')) open(card);
    });
  });
  modal.querySelector('.r-modal-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  window.addEventListener('load', checkOverflow);
  let timer;
  window.addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(checkOverflow, 200); });
  document.addEventListener('languagechange', () => setTimeout(checkOverflow, 0));
  if (document.fonts?.ready) document.fonts.ready.then(checkOverflow);
})();

// ── Cotización por pasos ──
const quoteWizard = (function () {
  const form = document.getElementById('quote-form');
  if (!form) return null;

  const steps = Array.from(form.querySelectorAll('.wz-step'));
  const byName = Object.fromEntries(steps.map(s => [s.dataset.step, s]));
  const tipoCita = document.getElementById('tipo-cita');
  const vehicleBox = document.getElementById('wz-vehicle');
  const vehicleFields = ['anio', 'marca', 'modelo'].map(id => document.getElementById(id));
  const btnBack = document.getElementById('wz-back');
  const btnNext = document.getElementById('wz-next');
  const btnSubmit = document.getElementById('wz-submit');
  const errorBox = document.getElementById('wz-error');
  const combo = document.getElementById('wz-combo');
  let current = 0;
  let comboKey = null; // combinación del simulador

  const SERVICE_KEYS = { 'Automotriz': 'optAuto', 'Remoción': 'optElim', 'Proteccion': 'optProt', 'Residencial': 'optRes', 'Comercial': 'optCom' };
  const VEHICLE_KEYS = { 'Sedán o cupé': 'vehSedan', 'SUV': 'vehSuv', 'Camioneta': 'vehTruck', 'Van': 'vehVan' };
  const CONTACT_KEYS = { texto: 'contactText', llamada: 'contactCall', email: 'contactEmail' };
  const FILM_KEYS = { Ceramico: 'filmCeramic', Nanocarbon: 'filmNano' };

  const service = () => tipoCita.value;
  const needsVehicle = () => !['Residencial', 'Comercial'].includes(service());

  // Pasos que aplican según el servicio elegido
  function activeSteps() {
    const s = service();
    return steps.filter(step => {
      if (step.dataset.step === 'windows') return s === 'Automotriz' || s === 'Remoción';
      if (step.dataset.step === 'film') return s === 'Automotriz';
      return true;
    });
  }

  function syncService() {
    const checked = form.querySelector('input[name="servicio-tipo"]:checked');
    tipoCita.value = checked ? checked.value : 'Automotriz';
    const vehicle = needsVehicle();
    vehicleBox.hidden = !vehicle;
    vehicleFields.forEach(f => { f.required = vehicle; });
    updateHeader();
  }

  function updateHeader() {
    const active = activeSteps();
    const pos = active.indexOf(steps[current]);
    document.getElementById('wz-num').textContent = pos + 1;
    document.getElementById('wz-total').textContent = active.length;
    let titleKey = steps[current].dataset.title;
    if (titleKey === 'wzT1' && !needsVehicle()) titleKey = 'wzT1b';
    document.getElementById('wz-title').textContent = t(titleKey);
    document.getElementById('wz-bar').style.width = ((pos + 1) / active.length * 100) + '%';
    btnBack.hidden = pos === 0;
    const last = pos === active.length - 1;
    btnNext.hidden = last;
    btnSubmit.hidden = !last;
  }

  function showError(key, fields) {
    errorBox.textContent = t(key);
    errorBox.hidden = false;
    (fields || []).forEach(f => f.classList.add('is-invalid'));
    (fields && fields[0])?.focus();
  }

  function clearError() {
    errorBox.hidden = true;
    form.querySelectorAll('.is-invalid').forEach(f => f.classList.remove('is-invalid'));
  }

  function validate(step) {
    clearError();
    const name = step.dataset.step;
    if (name === 'vehicle' && needsVehicle()) {
      if (!form.querySelector('input[name="tipo-vehiculo"]:checked')) { showError('errVehicleType'); return false; }
      const empty = vehicleFields.filter(f => !f.value.trim());
      if (empty.length) { showError('errVehicle', empty); return false; }
    }
    if (name === 'windows' && !form.querySelector('input[name="servicios"]:checked')) {
      showError('errWindows');
      return false;
    }
    if (name === 'person') {
      const fields = ['nombre', 'apellido', 'email', 'telefono'].map(id => document.getElementById(id));
      const empty = fields.filter(f => !f.value.trim());
      if (empty.length) { showError('errPerson', empty); return false; }
      const email = document.getElementById('email');
      if (!email.checkValidity()) { showError('errEmail', [email]); return false; }
    }
    if (name === 'contact' && !form.querySelector('input[name="contacto"]:checked')) {
      showError('errContact');
      return false;
    }
    return true;
  }

  // Limpia lo que quedó en pasos que ya no aplican, para no enviarlo
  function clearSkipped() {
    const active = activeSteps();
    steps.forEach(step => {
      if (active.includes(step)) return;
      step.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(i => { i.checked = false; });
    });
    if (!needsVehicle()) {
      vehicleFields.forEach(f => { f.value = ''; });
      form.querySelectorAll('input[name="tipo-vehiculo"]').forEach(i => { i.checked = false; });
      syncVehicleCards();
    }
  }

  function go(index) {
    steps.forEach((s, i) => { s.hidden = i !== index; });
    current = index;
    if (steps[index].dataset.step === 'confirm') buildSummary();
    updateHeader();
  }

  function move(delta) {
    const active = activeSteps();
    const pos = active.indexOf(steps[current]);
    if (delta > 0) {
      if (!validate(steps[current])) return;
      if (steps[current].dataset.step === 'vehicle') clearSkipped();
    } else {
      clearError();
    }
    const next = active[Math.max(0, Math.min(active.length - 1, pos + delta))];
    go(steps.indexOf(next));
    // Mantiene el formulario a la vista al cambiar de paso
    const top = form.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function checkedLabel(name) {
    const input = form.querySelector(`input[name="${name}"]:checked`);
    return input ? input.parentElement.textContent.trim() : '';
  }

  function buildSummary() {
    const rows = [];
    const add = (key, value) => { if (value) rows.push([t(key), value]); };
    add('sumService', t(SERVICE_KEYS[service()]));
    if (needsVehicle()) {
      const vt = form.querySelector('input[name="tipo-vehiculo"]:checked');
      add('sumVehicle', [vt ? t(VEHICLE_KEYS[vt.value]) : '', vehicleFields.map(f => f.value.trim()).join(' ')].filter(Boolean).join(' · '));
    }
    add('sumWindows', Array.from(form.querySelectorAll('input[name="servicios"]:checked')).map(i => i.parentElement.textContent.trim()).join(', '));
    add('sumFilm', checkedLabel('tipo-lamina'));
    add('sumTone', comboKey ? comboText() : checkedLabel('porcentaje'));
    add('sumName', `${document.getElementById('nombre').value.trim()} ${document.getElementById('apellido').value.trim()}`.trim());
    add('sumEmail', document.getElementById('email').value.trim());
    add('sumPhone', document.getElementById('telefono').value.trim());
    const ct = form.querySelector('input[name="contacto"]:checked');
    add('sumContact', ct ? t(CONTACT_KEYS[ct.value]) : '');
    add('sumNotes', document.getElementById('notas').value.trim());

    const dl = document.getElementById('wz-summary');
    dl.replaceChildren();
    rows.forEach(([label, value]) => {
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      dl.append(dt, dd);
    });
  }

  function toneLabel(v) { return v ? v + '%' : t('toneNone'); }

  function comboText(lang) {
    const dict = translations[lang || currentLang];
    return dict.comboText
      .replace('{front}', toneLabel(comboKey.front))
      .replace('{rear}', toneLabel(comboKey.rear))
      .replace('{film}', dict[FILM_KEYS[comboKey.film]].toLowerCase())
      .replace('{body}', dict[comboKey.body === 'suv' ? 'simSuv' : 'simSedan'].toLowerCase());
  }

  function renderCombo() {
    combo.hidden = !comboKey;
    if (comboKey) combo.textContent = comboText();
  }

  // Tarjetas de tipo de vehículo (respaldo para navegadores sin :has)
  function syncVehicleCards() {
    form.querySelectorAll('.choice--icon').forEach(label => {
      label.classList.toggle('is-checked', label.querySelector('input').checked);
    });
  }

  function selectService(value) {
    const radio = form.querySelector(`input[name="servicio-tipo"][value="${value}"]`);
    if (radio) radio.checked = true;
    syncService();
    go(0);
  }

  form.querySelectorAll('input[name="servicio-tipo"]').forEach(r => r.addEventListener('change', syncService));
  form.querySelectorAll('input[name="tipo-vehiculo"]').forEach(r => r.addEventListener('change', syncVehicleCards));
  form.addEventListener('input', (e) => e.target.classList.remove('is-invalid'));
  btnNext.addEventListener('click', () => move(1));
  btnBack.addEventListener('click', () => move(-1));

  // Enter en un campo avanza de paso en lugar de enviar
  form.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
    if (!btnNext.hidden) { e.preventDefault(); move(1); }
  });

  // Antes de enviar, revisa todos los pasos que aplican
  form.addEventListener('submit', (e) => {
    for (const step of activeSteps()) {
      if (!validate(step)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        go(steps.indexOf(step));
        return;
      }
    }
  }, true);

  // Botones "Cotizar mi..." de la página
  document.querySelectorAll('[data-quote]').forEach(link => {
    link.addEventListener('click', () => {
      selectService(link.dataset.quote);
      if (link.dataset.film) {
        const film = form.querySelector(`input[name="tipo-lamina"][value="${link.dataset.film}"]`);
        if (film) film.checked = true;
      }
    });
  });

  document.addEventListener('languagechange', () => {
    updateHeader();
    renderCombo();
    if (steps[current].dataset.step === 'confirm') buildSummary();
    if (!errorBox.hidden) errorBox.hidden = true;
  });

  syncService();
  go(0);

  return {
    fromSimulator(state) {
      comboKey = { ...state };
      selectService('Automotriz');
      const vehicle = form.querySelector(`input[name="tipo-vehiculo"][value="${state.body === 'suv' ? 'SUV' : 'Sedán o cupé'}"]`);
      if (vehicle) vehicle.checked = true;
      syncVehicleCards();
      const film = form.querySelector(`input[name="tipo-lamina"][value="${state.film}"]`);
      if (film) film.checked = true;
      const tone = state.front || state.rear;
      form.querySelectorAll('input[name="porcentaje"]').forEach(i => { i.checked = i.value === tone + '%'; });
      renderCombo();
    },
    notes() {
      const parts = [];
      const vt = form.querySelector('input[name="tipo-vehiculo"]:checked');
      if (vt) parts.push('Tipo de vehículo: ' + vt.value);
      if (comboKey && service() === 'Automotriz') parts.push(comboText('es'));
      const notes = document.getElementById('notas').value.trim();
      if (notes) parts.push(notes);
      return parts.join(' | ');
    },
    reset() {
      comboKey = null;
      renderCombo();
      form.querySelector('input[name="servicio-tipo"][value="Automotriz"]').checked = true;
      syncVehicleCards();
      syncService();
      clearError();
      go(0);
    }
  };
})();

// Funciones que usa el envío a Supabase (en index.html)
function quoteFromSimulator() { quoteWizard?.fromSimulator(simState); }
function quoteNotes() { return quoteWizard ? quoteWizard.notes() : document.getElementById('notas').value; }
function resetQuoteWizard() { quoteWizard?.reset(); }

// ── Botón flotante de contacto en pantallas táctiles grandes ──
// El primer toque muestra WhatsApp y SMS; el segundo abre la opción elegida.
(function () {
  const wrapper = document.getElementById('contact-float');
  const mainBtn = wrapper?.querySelector('.whatsapp-float');
  if (!wrapper || !mainBtn) return;
  if (!window.matchMedia('(hover: none)').matches) return;

  mainBtn.addEventListener('click', (e) => {
    if (!wrapper.classList.contains('expanded')) {
      e.preventDefault();
      wrapper.classList.add('expanded');
    }
  });
  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target)) wrapper.classList.remove('expanded');
  });
})();

// ── Aparición suave al hacer scroll ──
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll('.section-head, .price-card, .svc-auto-body, .svc-card, .sim-grid, .compare-grid, .promo-grid, .gallery .h-display, .row-head, .reviews-head, .quote-grid, .visit-grid');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => {
    // Lo que ya está en pantalla al cargar no se anima
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    obs.observe(el);
  });
})();

changeLanguage(currentLang);
