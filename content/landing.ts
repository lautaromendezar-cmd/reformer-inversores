// TODO el copy de la landing. Sale del boceto de Gerardo (Google Sites, 22-nov-2026, copia en
// material-22-nov/boceto/) y del "Documento Maestro B2B, versión definitiva 18-nov-2026".
// Regla: los textos van como los escribió él. Sólo se unificó la forma de escribir los montos
// ("USD 125.000") y se corrigieron erratas.
//
// 2-dic-2026: pasado al boceto del 1-dic (material-22-nov/boceto-1-dic/) con la devolución de
// Gerardo (material-22-nov/devolucion-2-dic/_analisis/ANALISIS.md): voseo, «Método Fosque (creado
// por Gerardo Fosque)», «Reformers» en vez de «camas», «Inversión» en vez de «CAPEX», tope de
// USD 270.000 y «mayor productividad por clase» (no facturación ni ingresos), +50% a +80%.
//
// Lo marcado DUDA está en material-22-nov/DUDAS.md para charlarlo con él.

// La portada: primera pantalla, video del salón con la frase encima. Pedido de Gerardo (videos del
// 1-dic-2026, desgrabados en material-22-nov/grabaciones-hero/_analisis/): "una frase que
// represente la cultura, con una promesa", sobre "un pedacito del salón, que no muestre todo".
// La frase y la etiqueta son las de su boceto del 1-dic (material-22-nov/boceto-1-dic/).
export const portada = {
  etiqueta: "Expansión & Franquicias — Argentina y Uruguay",
  // [0] la pregunta, [1] el remate (en color)
  titulo: ["¿Lo único mejor que disfrutar Fosque Reformer?", "Es ser dueño de uno."],
  cta: "Solicitar Dossier Financiero y Territorios",
  seguir: "Conocé el modelo",
  alt: "El salón Fosque Reformer: el sol encendido al fondo, el techo de reflejos dorados y el mural de palmas",
};

// La segunda parte: el mensaje de negocio y, al scrollear, la foto con la Ecuación Financiera.
export const hero = {
  etiqueta: "Etapa 1: Argentina & Uruguay · Primeros 30 Inversores Operadores Socios",
  // El titular de Gerardo, entero y en su orden, partido en tres para darle jerarquía:
  // [0] la entrada (chica, gris), [1] el tramo en color, [2] el resto (grande).
  titulo: ["Invertí en la evolución del Pilates Moderno:", "Salas de 15 a 25 Reformers,", " Inversión al costo operativo y un ecosistema asociativo sin rotación de personal."],
  bajada:
    "Una marca de fitness boutique diseñada para generar ingresos recurrentes, alta rentabilidad y proyección de crecimiento en un negocio con propósito. Impulsada por el Método Fosque (creado por Gerardo Fosque). Retorno estimado de 18 a 24 meses en Argentina y Uruguay.",
  cta: "Solicitar Dossier Financiero y Territorios",
  ctaSecundario: "Ver Comparativa Global",
  // Negocios en la zona social, nunca dentro del salón ni con una clase (regla de Gerardo, 1-dic).
  alt: "En la recepción, una socia operadora y un inversor de unos sesenta años revisan una tablet y se ríen mientras la recepcionista les acerca un café; al fondo, tres alumnos salen con sus mats",
};

export const ecuacion = {
  antetitulo: "Estándar internacional",
  titulo: "Ecuación Financiera Fosque",
  sello: "7% + 1%",
  filas: [
    { nombre: "Canon de Ingreso (Smart Scale)", valor: "USD 1.500 / Reformer" },
    { nombre: "Capacidad por Sala (ABC1)", valor: "15 a 25 Reformers" },
    { nombre: "Punto de Equilibrio (Break-even)", valor: "Mes 3 a Mes 5" },
    { nombre: "Co-propiedad equipo operador", valor: "Hasta 35% Equity" },
  ],
  pie: "Importación directa y al costo operativo",
  enlace: "Ver comparativa global",
};

export const cifras = [
  { valor: "USD 125K – 270K", etiqueta: "Inversión total llave en mano", texto: "Importación directa y al costo operativo de equipamiento y materiales de terminación." },
  { valor: "18 – 24 meses", etiqueta: "ROI estimado", texto: "Break-even acelerado entre el mes 3 y el mes 5." },
  { valor: "15 a 25", etiqueta: "Reformers por sala", texto: "+50% a +80% más productividad por clase que un estudio tradicional." },
  { valor: "Hasta 35%", etiqueta: "Equity socios operativos", texto: "Co-propiedad para el equipo operador: cero rotación." },
];

export const metodo = {
  antetitulo: "Ingeniería del movimiento y productividad",
  titulo: "Cómo el Método Fosque multiplica la rentabilidad de cada clase asegurando una experiencia premium internacional.",
  parrafos: [
    "En los estudios tradicionales, las clases se limitan a 6 a 10 participantes porque el método clásico requiere correcciones y asistencia del Instructor. Gerardo Fosque resolvió esta limitación creando el Método Fosque y el Pilates Moderno, diseñados específicamente para escalar la excelencia y la productividad.",
    "Mediante planificaciones coreográficas estructuradas en 4 Niveles de progresión (Inicia, Activa, Avanzada y Master), esto permite que de 15 a 25 alumnos en simultáneo vivan una clase dinámica, segura, divertida y de eficacia física, mejora energética y emocional.",
  ],
  impactos: [
    {
      // Gerardo, 2-dic: "no es ni más facturación ni más ingresos por clase: es mayor productividad
      // por sesión o por clase, entre 50 y 80 por ciento".
      titulo: "Mayor Productividad por Clase (+50% a +80%)",
      texto: "Una sola clase logra entre un 50% y un 80% más de productividad que un estudio boutique convencional con exactamente el mismo costo fijo de sala e instructor.",
    },
    {
      titulo: "Calidad Estandarizada y Replicable",
      texto: "Al contar con una metodología clara y ciclos planificados, los Instructores/as formados y certificados en la Academia Fosque ofrecen una experiencia de primer nivel, eliminando la dependencia del negocio y potenciando al máximo cada día y horario.",
    },
    {
      titulo: "Retención Excepcional y Boca a Boca",
      texto: "Los resultados físicos concretos y el disfrute integral de cada sesión disparan la renovación automática de membresías y el Lifetime Value (LTV) de cada cliente.",
    },
  ],
  // Una foto vertical por paso del relato (components/landing/Metodo.tsx): introducción + 3 impactos
  alts: [
    "Clase llena en la sala del sol, con alumnos de todas las edades en sincronía; en primer plano, la instructora corrige a una alumna de pelo canoso y las dos se ríen",
    "La sala completa vista desde arriba: todos los Reformers ocupados por gente de distintas edades y una sola instructora guiando al grupo desde el pasillo central",
    "Tres instructores de distintas edades sobre sus Reformers en la misma posición exacta, junto a una formadora de pelo plateado que los observa con una tablet",
    "Cinco alumnos de entre 30 y 65 años salen riéndose por el corredor de arcos; al fondo, la instructora los despide con la mano",
  ],
};

// Textos del selector de niveles del boceto del 1-dic (levelsData en boceto.html).
export const niveles = {
  antetitulo: "4 niveles de progresión — Método Fosque",
  titulo: "Progresión en 4 Niveles",
  ayuda: "Seleccioná un nivel",
  lista: [
    {
      boton: "Nivel 1 · Inicia",
      etiqueta: "Nivel 01 · Entrada Segura al Reformer",
      titulo: "Inicia — Base, Control y Confianza",
      texto: "Diseñado para quienes inician o retoman el movimiento sobre Reformer. Construye alineación postural, respiración consciente, dominio de la resistencia y seguridad corporal desde la primera clase de 55 minutos.",
      impacto: "Consignas estructuradas y transiciones ordenadas para guiar grupos amplios con precisión y calidez.",
    },
    {
      boton: "Nivel 2 · Activa",
      etiqueta: "Nivel 02 · Ritmo Dinámico y Energía",
      titulo: "Activa — Fluidez, Fuerza y Resistencia",
      texto: "Eleva el ritmo cardíaco y la exigencia muscular manteniendo la fluidez característica del Método Fosque, fortaleciendo core, cadenas posteriores y movilidad articular.",
      impacto: "Alta energía grupal, retención sostenida y progresión natural hacia membresías de mayor frecuencia semanal.",
    },
    {
      boton: "Nivel 3 · Avanzada",
      etiqueta: "Nivel 03 · Desafío Atlético Integral",
      titulo: "Avanzada — Potencia, Precisión y Control",
      texto: "Combina secuencias más exigentes sobre Reformer, mayor control isométrico y coordinación neuromuscular para alumnos que buscan transformar su condición física de forma tangible.",
      impacto: "Variantes escalonadas en el mismo equipo para mantener a todos los alumnos en su zona óptima de esfuerzo.",
    },
    {
      boton: "Nivel 4 · Master",
      etiqueta: "Nivel 04 · Máxima Expresión del Método Fosque",
      titulo: "Master — Maestría Corporal y Conexión Plena",
      texto: "Integra fuerza, flexibilidad, equilibrio y control avanzado en una sesión fluida de 55 minutos que potencia la confianza y la sensación de bienestar integral.",
      impacto: "Fidelización de largo plazo y cultura de comunidad que impulsa el boca a boca orgánico.",
    },
  ],
  pie: ["Precisión Biomecánica Occidental + Presencia Oriental", "LTV Promedio > 18 Meses"],
};

// DUDA: cifras de terceros publicadas con nombre. Confirmar con Francorp.
export const comparativa = {
  antetitulo: "Benchmark global de franquicias",
  titulo: "Las Mejores Franquicias de Pilates del Mundo vs. Fosque Reformer",
  bajada: "Construí un negocio próspero basado en la fuerza del método, la comunidad y las membresías recurrentes, con la estructura de inversión más eficiente del mercado.",
  ayudaMovil: "Deslizá la tabla",
  columnas: [
    { nombre: "Club Pilates", origen: "EE. UU. / Global" },
    { nombre: "JETSET Pilates", origen: "EE. UU. / Lujo" },
    { nombre: "STRONG Pilates", origen: "Australia / Global" },
  ],
  propia: { nombre: "Fosque Reformer", origen: "LATAM / Nuevo modelo" },
  filas: [
    {
      variable: "Escala, Método y Posicionamiento",
      otras: ["+1.300 estudios. Masivo, accesible (“Pilates para todos”), 4 niveles estándar.", "Lujo moderno, alta tensión, estética editorial, música de DJ.", "Híbrido (Reformer + Remo/Bici), alta intensidad, tecnología en pantalla."],
      fosque: ["Pilates Moderno (Método Fosque, creado por Gerardo Fosque)", " + Ecosistema Asociativo. Estética boutique + precisión oriental/occidental."],
    },
    {
      variable: "Capacidad por Sala",
      otras: ["12 a 15 Reformers", "12 a 16 Reformers", "14 a 18 máquinas"],
      fosque: ["15 a 25 Reformers", " (+50% a +80% más productividad por clase, con óptima productividad por metro cuadrado asegurando una experiencia premium internacional)."],
    },
    {
      variable: "Inversión Total",
      otras: ["USD 250.000 – 450.000+", "USD 525.540 – 749.575", "AUD 250.000 – 350.000+"],
      fosque: ["USD 125.000 – 270.000", " (Importación directa y al costo operativo de equipamiento y materiales de terminación, sin intermediarios)."],
    },
    {
      variable: "Canon de Ingreso (Fee)",
      otras: ["USD 60.000 fijo", "USD 60.000 – 75.000 fijo", "AUD 50.000 – 65.000 fijo"],
      fosque: ["Modular (Smart Scale): USD 1.500 por Reformer", " (USD 22.500 a 37.500)."],
    },
    {
      variable: "Royalty + Marketing",
      otras: ["8% Royalty + 2% Marketing (10% total)", "7% - 8% Royalty + 2% Marketing (9% - 10% total)", "7% - 8% Royalty + 2% Marketing (9% - 10% total)"],
      fosque: ["7% Royalty + 1% Fondo Marketing (8% total)", " · La carga operativa más competitiva del segmento."],
    },
    {
      variable: "Punto de Equilibrio / ROI",
      otras: ["Break-even: Mes 6-9. ROI: 30 a 42 meses", "Break-even: Mes 6-10. ROI: 30 a 48 meses", "Break-even: Mes 4-7. ROI: 24 a 36 meses"],
      fosque: ["Break-even: Mes 3-5. ROI: 18 a 24 meses", ""],
    },
    {
      variable: "Gestión de Personal",
      otras: ["Empleados tradicionales (alta rotación de instructores).", "Empleados tradicionales + Gerente General.", "Empleados tradicionales + pantallas guía."],
      fosque: ["Co-Propiedad (hasta 35% Equity Socios operativos)", " para el equipo. Cero rotación, mentalidad de dueño."],
    },
  ],
};

// Gerardo, 2-dic (pdf-01): "no vamos por el salón Fosque, vamos por la arquitectura: arquitectura
// moderna, diseño, experiencia y productividad", con sus renders (fachada, entrada, el arbolito,
// la barra de la zona social, los sillones, el arte y los baños). Ver lib/imagenes.ts.
export const salon = {
  antetitulo: "Arquitectura moderna",
  titulo: "Diseño, Experiencia y Productividad",
  bajada: "Espacios de 150 a 250 m² con iluminación lineal cálida, madera natural, piedra y 15 a 25 Reformers Fosque en simetría perfecta, donde las alumnas experimentan el Método Fosque en armonía.",
  etiquetas: ["Iluminación Cálida & Acústica Envolvente", "15 a 25 Reformers al costo de fábrica"],
  pieFoto: "Simetría de 15 a 25 Reformers Fosque y terminaciones importados directo de fábrica · Experiencia inmersiva sincronizada.",
  sello: "150 a 250 m² ABC1",
  alt: "Clase en plena coreografía en la sala del sol: dos filas de alumnos acostados en los Reformers con las piernas extendidas al mismo ángulo, y la instructora marcando el ritmo desde el pasillo",
  altReformer: "El Reformer Fosque negro en primer plano, en la sala del sol, con la fila de Reformers y el mural de palmas desenfocados detrás",
  // Los renders de la sucursal, en el orden del recorrido: de la vereda al salón.
  recorrido: [
    { nombre: "Fachada", alt: "Fachada de la sucursal de día: frente blanco con ondas en tonos tierra, el isotipo y un árbol en la vereda" },
    { nombre: "Entrada", alt: "Corredor de entrada con arcos iluminados, paredes de varillas y hojas en relieve, y un árbol al fondo" },
    { nombre: "Zona social", alt: "Recepción y barra de madera con banquetas verdes frente al mural de palmas retroiluminado; al fondo, los molinetes y el isotipo" },
    { nombre: "Estar", alt: "Sillones claros frente a un mural de arte, con la pared de lockers iluminados y puertas de madera" },
    { nombre: "Vestuarios", alt: "Vestuario con mesada de piedra clara, espejos colgantes y un mural de arte en verdes y dorados" },
    { nombre: "Salón", alt: "El salón vacío: dos filas de Reformers Fosque negros, el mural de palmas retroiluminado, el techo de reflejos dorados y el sol encendido al fondo" },
  ],
};

// «La Ecuación Financiera Inteligente» del boceto del 1-dic, con el diseño de las cuatro ventajas
// (respuesta 2 del PDF). Cada ventaja lleva su imagen, que cambia a medida que pasan (pdf-02):
// 1 el Reformer con gente · 2 el equipamiento llegando de China a Argentina y Uruguay ·
// 3 un esquema de negocios · 4 las sucursales que se multiplican.
export const ecuacionInteligente = {
  antetitulo: "La Ecuación Financiera Inteligente",
  titulo: "Sumate a una comunidad de emprendedores y llevá el concepto de fitness boutique más demandado a tu mercado.",
};

export const ventajas = [
  {
    titulo: "Método Fosque: Propietario y Escalable",
    texto: "El único sistema diseñado para operar salas de 15 a 25 Reformers con eficacia física, energética y emocional, experiencia diferencial y óptima productividad por metro cuadrado asegurando una experiencia premium internacional.",
    alt: "Una alumna de unos cuarenta años trabaja sobre el Reformer Fosque en la sala del sol, con la fila de Reformers detrás",
  },
  {
    titulo: "Inversión al Costo Operativo (USD 125.000 – 270.000)",
    texto: "Eliminamos intermediarios importando directamente desde fábricas auditadas el 100% de los Reformers Fosque, luminarias y terminaciones arquitectónicas. Lográs un estudio de estándar internacional con la mitad del capital que exige una franquicia en EE. UU. o Europa.",
    alt: "Un contenedor recién abierto en un depósito, con Reformers Fosque embalados que llegan directo de fábrica",
  },
  {
    titulo: "Estructura Liviana (7% + 1%) y Ecosistema Asociativo",
    texto: "Con un royalty del 7% y un fondo de marketing global del 1%, maximizás el margen libre de la sucursal. Además, el inversor mayoritario puede ceder o vender hasta el 35% de Equity Socios operativos de la sucursal a su Coordinadora e Instructores líderes bajo reglamento interno, erradicando la rotación de personal.",
    alt: "Sobre la barra de la zona social, una tablet con el esquema del negocio y dos manos que lo repasan",
  },
  {
    titulo: "Sinergia de Holding (Primeros 30 Inversores Fundadores)",
    texto: "Los primeros 30 inversores operadores embajadores socios de la Etapa 1 (Argentina y Uruguay) reciben participación accionaria del holding, capitalizando la expansión regional hacia Chile, Paraguay, México y Colombia.",
    alt: "Varias fachadas de sucursales Fosque Reformer encendidas a lo largo de una avenida al anochecer",
  },
];

export type Formato = {
  id: "compacta" | "flagship";
  nombre: string;
  m2: [number, number];
  reformers: [number, number];
  canon: string;
  inversion: string;
  perfil: string;
};

export const formatos: Formato[] = [
  {
    id: "compacta",
    nombre: "Boutique Compacta",
    m2: [150, 175],
    reformers: [15, 19],
    canon: "USD 22.500 – 28.500",
    inversion: "USD 125.000 – 180.000",
    perfil: "Barrios residenciales ABC1, ciudades del interior o primer estudio.",
  },
  {
    id: "flagship",
    nombre: "Boutique Flagship",
    m2: [180, 250],
    reformers: [20, 25],
    canon: "USD 30.000 – 37.500",
    inversion: "USD 190.000 – 270.000",
    perfil: "Polos corporativos y comerciales de alto flujo (Palermo, Nordelta, Carrasco, Pocitos).",
  },
];

export const formatosTabla = {
  columnas: ["Formato de sala", "Superficie", "Capacidad", "Canon de ingreso (USD 1.500/Reformer)", "Inversión total estimada (inversión + canon + obra)*", "Perfil ideal"],
  nota: "*Valores optimizados mediante importación directa y al costo operativo de equipamiento y materiales de terminación. Condiciones mensuales: 7% Royalty + 1% Fondo Marketing | Break-even: Mes 3-5 | ROI: 18-24 meses.",
};

// La lógica del simulador es la del primer boceto (scripts.js), con las cifras del 1-dic:
//   canon      = Reformers × 1.500
//   inversión  = lineal dentro de la banda de cada formato: Compacta 125.000 (15) → 180.000 (19),
//                Flagship 190.000 (20) → 270.000 (25). "270 mil para el de 25" (Gerardo, pdf03)
//   m²         = 150 + (Reformers − 15) / 10 × 100
//   productividad relativa = (Reformers − 8) / 8, contra un estudio de 8 Reformers
//   formato    = Compacta hasta 19 Reformers, Flagship desde 20
// Gerardo, 2-dic (pdf09): el simulador da más que el "+50% a +80%" del resto de la página porque
// compara contra un estudio de 8; depende de si el estudio es de 15 o de 25.
export const simulador = {
  etiqueta: "Simulador interactivo B2B",
  titulo: "Configurá la capacidad de tu estudio",
  bajada: "Ajustá la cantidad de Reformers Fosque en tu sala (de 15 a 25) para calcular en tiempo real el formato recomendado, el canon modular, la inversión total estimada y el potencial de productividad relativa.",
  control: "Cantidad de Reformers en Sala:",
  unidad: "Reformers",
  marcas: ["15 (Compacta)", "20 (Flagship Base)", "25 (Flagship Max)"],
  formato: "Formato Recomendado",
  sugeridos: "m² sugeridos",
  canon: { titulo: "Canon de ingreso", pie: "USD 1.500 × Reformer instalado" },
  capex: { titulo: "Inversión total estimada", pie: "Equipamiento + Obra + Canon" },
  facturacion: { titulo: "Productividad relativa", pie: "vs. estudio tradicional de 8 Reformers" },
  retorno: { titulo: "Retorno estimado", valor: "18 – 24 meses", cta: "Postular con esta configuración" },
  min: 15,
  max: 25,
  inicial: 20,
};

export function simular(camas: number) {
  const flagship = camas > 19;
  return {
    canon: camas * 1500,
    capex: Math.round(flagship ? 190000 + ((camas - 20) / 5) * 80000 : 125000 + ((camas - 15) / 4) * 55000),
    m2: Math.round(150 + ((camas - 15) / 10) * 100),
    facturacion: Math.round(((camas - 8) / 8) * 100),
    formato: flagship ? formatos[1] : formatos[0],
  };
}

export const sistema = {
  antetitulo: "Acompañamiento integral 360°",
  titulo: "Sistema Llave en Mano: 6 Pilares de Soporte",
  bajada: "Te acompañamos desde la búsqueda del local hasta la apertura con sala llena.",
  pilares: [
    { titulo: "Geomarketing & Real Estate", texto: "Búsqueda de locales a la calle en zonas ABC1 y negociación contractual." },
    { titulo: "Arquitectura & Importación Directa", texto: "Layout optimizado de sala para 15–25 Reformers, acústica, iluminación cálida e importación directa y al costo operativo de equipamiento y materiales de terminación Fosque." },
    { titulo: "Preventa “Fundadores”", texto: "Campaña de lanzamiento 90 días antes de abrir para inaugurar con base sólida de membresías recurrentes." },
    { titulo: "Academia Fosque & Reclutamiento", texto: "Selección y certificación oficial de instructores en la técnica de Pilates Moderno y sus 4 Niveles (Inicia, Activa, Avanzada, Master), asegurando excelencia operativa desde el día uno." },
    { titulo: "Modelo Societario & Legal", texto: "Entrega de contratos marco y reglamentos internos para estructurar la co-propiedad del staff (hasta 35% Equity Socios operativos)." },
    { titulo: "Tecnología & Gestión", texto: "App propia de administración de ventas, de clientes, de reservas, CRM de retención y tablero de métricas en tiempo real para el inversor." },
  ],
  // Una foto por pilar, en el mismo orden
  alts: [
    "Fachada de una sucursal Fosque encendida de noche en una calle comercial",
    "Corredor de arcos iluminados con luz cálida en una sucursal Fosque",
    "Preventa en la recepción: futuros socios de distintas edades se anotan en una tablet que les acerca la coordinadora",
    "Las manos de una instructora guían los pies de una alumna sobre la barra del Reformer",
    "En la sala de palmeras, la coordinadora le da la mano al inversor mientras tres instructores de distintas edades miran con orgullo",
    "Un inversor de unos sesenta años mira el tablero de su sucursal en una tablet junto a la coordinadora, que le señala un gráfico",
  ],
};

export const manifiesto = {
  antetitulo: "Negocios con conciencia · Amabilidad profesional",
  titulo: "Manifiesto Fosque Reformer",
  // La cita, frase por frase: cada una ocupa una pantalla y tiene su paisaje (Manifiesto.tsx).
  frases: [
    "Vivimos cargados de ruido, de apuro, de pantallas… y de miedo.",
    "Corremos para llegar a ningún sitio.",
    "Queremos estar en todas partes y no estamos en ningún lugar.",
    "¿Y si lo que falta no es tiempo, sino presencia?",
  ],
  texto: "El Pilates tradicional necesitaba evolucionar. Nace una nueva era: el Pilates Moderno. En Fosque Reformer ordenamos la abundancia que nos rodea bajo nuestro estándar de Amabilidad Profesional: calidez, respeto y excelencia técnica.",
  // «Nuestro propósito», del boceto del 1-dic: va debajo de la frase.
  proposito: {
    antetitulo: "Nuestro propósito",
    titulo: "Alta rentabilidad y proyección de crecimiento en un negocio con propósito: mejorar vidas.",
    texto: "En Fosque Reformer concebimos cada estudio bajo una filosofía de Negocios con Conciencia donde el Método Fosque impulsa resultados reales en salas de 15 a 25 Reformers. Cultivamos la Amabilidad Profesional en cada detalle, transformamos cada clase en un portal de bienestar y construimos abundancia compartida junto a inversores y equipos que crecen como socios.",
  },
  cupo: "Cupo Fundadores Etapa 1: Los primeros 30 Inversores Operadores Embajadores Socios en Argentina y Uruguay reciben participación accionaria en el Holding de expansión regional.",
  alt: "Silueta a contraluz de una mujer estirándose de costado sobre un Reformer, frente a una montaña entre nubes",
};

// Estados confirmados por Gerardo el 4-dic ("dejalo así"); Neuquén sumado a su pedido.
export const territorios = {
  antetitulo: "Etapa 1 · Territorios protegidos",
  titulo: "Expansión Argentina & Uruguay",
  bajada: "Consultá la disponibilidad por zona geográfica para los primeros 30 Inversores Operadores Embajadores Socios.",
  filtros: [
    { id: "todos", etiqueta: "Todos" },
    { id: "AR", etiqueta: "Argentina" },
    { id: "UY", etiqueta: "Uruguay" },
  ],
  lista: [
    { pais: "AR", nombre: "CABA — Palermo / Recoleta / Belgrano / Núñez", formato: "Boutique Flagship (20-25 Reformers)", estado: "Cupos Limitados" },
    { pais: "AR", nombre: "GBA Norte / Oeste / Sur (Nordelta, San Isidro, V. López)", formato: "Boutique Flagship (20-25 Reformers)", estado: "Disponible" },
    { pais: "AR", nombre: "Córdoba — Cerro de las Rosas / Nueva Córdoba", formato: "Compacta o Flagship", estado: "Disponible" },
    { pais: "AR", nombre: "Rosario & Mendoza — Zonas ABC1", formato: "Compacta o Flagship", estado: "Disponible" },
    { pais: "AR", nombre: "Neuquén — Zonas ABC1", formato: "Compacta o Flagship", estado: "Disponible" },
    { pais: "UY", nombre: "Montevideo — Carrasco / Pocitos / Punta Carretas", formato: "Boutique Flagship (20-25 Reformers)", estado: "Disponible" },
    { pais: "UY", nombre: "Punta del Este — Península / Manantiales", formato: "Boutique Flagship (20-25 Reformers)", estado: "En Evaluación" },
  ],
  etapa2: ["Etapa 2 Regional:", " Tras consolidar Argentina y Uruguay, se abrirán Master Franquicias en Chile, Paraguay, México y Colombia."],
};

export const postulacion = {
  antetitulo: "Calificación de inversor — Territorios exclusivos",
  titulo: "Llevá Fosque Reformer a tu zona. Hablemos.",
  bajada: "Completá tus datos para recibir el Dossier Financiero completo, el flujo de fondos proyectado y consultar disponibilidad de territorios exclusivos en Argentina y Uruguay.",
  campos: {
    nombre: { etiqueta: "Nombre y apellido", ejemplo: "Ej. Martín Rodríguez" },
    whatsapp: { etiqueta: "WhatsApp", ejemplo: "Ej. +54 9 11 5555-1234" },
    email: { etiqueta: "Email", ejemplo: "martin@empresa.com" },
    zona: { etiqueta: "Zona de interés", vacio: "Seleccioná tu plaza o zona objetivo" },
    perfil: { etiqueta: "Perfil de participación", vacio: "Seleccioná tu perfil..." },
    capital: { etiqueta: "Capital disponible para invertir", vacio: "Seleccioná el rango de inversión..." },
  },
  enviar: "Recibir Dossier Financiero y Agendar Reunión",
  enviando: "Enviando…",
  gracias: "¡Gracias",
  // El dossier en PDF todavía no existe: se promete el contacto, no una descarga.
  confirmacion: "Recibimos tu postulación. Te contactamos para enviarte el Dossier Financiero y agendar la entrevista ejecutiva.",
  otra: "Cargar otra postulación",
};

export const pie = {
  descripcion: "Plataforma de Expansión, Inversores y Operadores en Comunidad · Método Fosque (creado por Gerardo Fosque)",
  aviso:
    "Aviso Legal: La información contenida en esta plataforma tiene fines informativos y de presentación comercial B2B. Las proyecciones de punto de equilibrio (mes 3 a 5) y retorno de inversión (18 a 24 meses) son estimaciones basadas en modelos operativos piloto y dependen de la ubicación y gestión de cada sucursal.",
};
