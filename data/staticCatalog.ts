import { allLandings } from "@/data/transfer-landings";
import {
  GENERATED_STATIC_COUNTRIES,
  GENERATED_STATIC_DESTINATIONS,
  GENERATED_STATIC_HOTELS,
  GENERATED_STATIC_TOURS
} from "./static-catalog.generated";

export type StaticCountry = {
  code?: string;
  name: string;
  slug: string;
};

export type StaticDestination = {
  id?: string;
  name: string;
  slug: string;
  countrySlug: string;
  countryName: string;
};

export type StaticTourOption = {
  id: string;
  name: string;
  type?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  pricePerPerson?: number | null;
  basePrice?: number | null;
  baseCapacity?: number | null;
  extraPricePerPerson?: number | null;
  isDefault?: boolean;
};

export type StaticTour = {
  id: string;
  productId: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  shortDescription: string;
  description: string;
  price: number;
  priceChild?: number | null;
  priceYouth?: number | null;
  duration: string;
  category: string;
  location: string;
  language: string;
  capacity?: number | null;
  countrySlug: string;
  countryName: string;
  destinationSlug: string;
  destinationName: string;
  heroImage: string;
  gallery: string[];
  includes: string[];
  notIncluded: string[];
  highlights: string[];
  pickup?: string | null;
  meetingPoint?: string | null;
  cancellationPolicy?: string | null;
  timeOptions?: string[];
  operatingDays?: string[];
  featured?: boolean;
  titleByLocale?: Partial<Record<"es" | "en" | "fr", string>>;
  shortDescriptionByLocale?: Partial<Record<"es" | "en" | "fr", string>>;
  descriptionByLocale?: Partial<Record<"es" | "en" | "fr", string>>;
  includesByLocale?: Partial<Record<"es" | "en" | "fr", string[]>>;
  highlightsByLocale?: Partial<Record<"es" | "en" | "fr", string[]>>;
  options?: StaticTourOption[];
};

export type StaticHotel = {
  id: string;
  slug: string;
  name: string;
  heroImage: string | null;
  description: string;
  zoneName: string;
  zoneId: string;
  transferPriceFrom?: number | null;
  transferLandingSlug?: string;
  amenities?: string[];
};

type StaticCatalogFilters = {
  country?: string | null;
  destination?: string | null;
  language?: string | null;
  duration?: string | null;
  minPrice?: string | number | null;
  maxPrice?: string | number | null;
};

const STATIC_COUNTRIES_BASE: StaticCountry[] = [
  { code: "RD", name: "Republica Dominicana", slug: "dominican-republic" }
];

const STATIC_DESTINATIONS_BASE: StaticDestination[] = [
  {
    id: "static-destination-punta-cana",
    name: "Punta Cana",
    slug: "punta-cana",
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana"
  },
  {
    id: "static-destination-bayahibe-la-romana",
    name: "Bayahibe y La Romana",
    slug: "bayahibe-la-romana",
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana"
  },
  {
    id: "static-destination-samana",
    name: "Samana",
    slug: "samana",
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana"
  },
  {
    id: "static-destination-santo-domingo",
    name: "Santo Domingo",
    slug: "santo-domingo",
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana"
  },
  {
    id: "static-destination-sosua-puerto-plata",
    name: "Sosua y Puerto Plata",
    slug: "sosua-puerto-plata",
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana"
  }
];

const DEFAULT_INCLUDES = [
  "Coordinacion antes del servicio",
  "Soporte local Mercatrip",
  "Confirmacion por mensaje",
  "Operador verificado"
];

const DEFAULT_NOT_INCLUDED = ["Propinas", "Fotos profesionales", "Gastos personales"];

const pickup = "Recogida coordinada segun zona de hotel o punto de encuentro confirmado.";
const cancellationPolicy = "Cancelacion flexible segun disponibilidad del operador. Reconfirmamos la politica antes del pago.";

const buildOption = (slug: string, price: number): StaticTourOption => ({
  id: `static-option-${slug}`,
  name: "Opcion regular",
  type: "shared",
  description: "Precio por persona con operacion compartida y cupos sujetos a disponibilidad.",
  pricePerPerson: price,
  isDefault: true
});

const STATIC_TOURS_BASE: StaticTour[] = [
  {
    id: "static-tour-buggy-punta-cana",
    productId: "static-buggy-punta-cana",
    slug: "tour-en-buggy-en-punta-cana",
    title: "Buggy Punta Cana: playa, cueva y ruta off-road",
    subtitle: "Aventura off-road con salida coordinada",
    shortDescription: "Maneja por caminos de tierra, visita una cueva natural y termina con playa o parada local.",
    description:
      "Tour en buggy por Punta Cana con ruta off-road, barro, parada en cueva o cenote y visita a una casa tipica para degustar cafe y cacao. Ideal para viajeros que buscan una actividad activa sin ocupar todo el dia.",
    price: 45,
    duration: "4 horas",
    category: "Aventura",
    location: "Punta Cana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 20,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/hero-cenote.webp",
    gallery: ["/mercatrip/hero-cenote.webp", "/mercatrip/footer-travelers.webp", "/fototours/fotosimple.jpg"],
    includes: ["Buggy compartido o doble", "Guia local", "Parada en cueva o cenote", "Degustacion local", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Ruta con barro y charcos", "Cueva natural", "Casa tipica dominicana", "Fotos en Macao o zona rural"],
    pickup,
    cancellationPolicy,
    timeOptions: ["08:30", "11:30", "14:30"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    featured: true,
    options: [buildOption("tour-en-buggy-en-punta-cana", 45)]
  },
  {
    id: "static-tour-buggy-atv-punta-cana",
    productId: "static-buggy-atv-punta-cana",
    slug: "excursion-en-buggy-y-atv-en-punta-cana",
    title: "Buggy y ATV en Punta Cana",
    subtitle: "Elige buggy o ATV en una ruta de medio dia",
    shortDescription: "Ruta 4x4 con opcion de buggy o ATV, parada de agua dulce y experiencia local.",
    description:
      "Excursion de aventura en Punta Cana para manejar buggy o ATV por senderos rurales, zonas de barro y paradas naturales. Incluye coordinacion de recogida y asistencia local para elegir la opcion adecuada.",
    price: 55,
    duration: "4 horas",
    category: "Aventura",
    location: "Punta Cana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 18,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/hero-cenote.webp",
    gallery: ["/mercatrip/hero-cenote.webp", "/fototours/fototour.jpeg", "/mercatrip/footer-travelers.webp"],
    includes: ["ATV o buggy segun seleccion", "Casco", "Guia de ruta", "Parada en cueva o cenote", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Opcion ATV", "Opcion buggy doble", "Ruta rural", "Parada para nadar"],
    pickup,
    cancellationPolicy,
    timeOptions: ["08:00", "11:00", "14:00"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    featured: true,
    options: [buildOption("excursion-en-buggy-y-atv-en-punta-cana", 55)]
  },
  {
    id: "static-tour-saona-punta-cana",
    productId: "static-saona-punta-cana",
    slug: "tour-y-entrada-para-de-isla-saona-desde-punta-cana",
    title: "Isla Saona desde Punta Cana",
    subtitle: "Dia completo con playa, piscina natural y navegacion",
    shortDescription: "Excursion a Isla Saona con transporte coordinado, playa caribena y parada en piscina natural.",
    description:
      "Dia completo hacia Isla Saona desde Punta Cana con recogida coordinada, traslado hacia Bayahibe, navegacion, tiempo de playa y parada en piscina natural. Es una de las experiencias clasicas para viajeros que quieren ver el Caribe dominicano.",
    price: 75,
    duration: "10 horas",
    category: "Playa",
    location: "Punta Cana y Bayahibe, Republica Dominicana",
    language: "Espanol, Ingles, Frances",
    capacity: 45,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/hero-catamaran.webp",
    gallery: ["/mercatrip/hero-catamaran.webp", "/mercatrip/footer-travelers.webp", "/fototours/fotosimple.jpg"],
    includes: ["Transporte desde zonas seleccionadas", "Lancha o catamaran segun operacion", "Almuerzo", "Piscina natural", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Playa en Isla Saona", "Piscina natural", "Navegacion caribena", "Almuerzo incluido"],
    pickup,
    cancellationPolicy,
    timeOptions: ["07:00"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"],
    featured: true,
    options: [buildOption("tour-y-entrada-para-de-isla-saona-desde-punta-cana", 75)]
  },
  {
    id: "static-tour-saona-bayahibe",
    productId: "static-saona-bayahibe",
    slug: "tour-isla-saona-desde-bayhibe-la-romana",
    title: "Isla Saona desde Bayahibe y La Romana",
    subtitle: "Salida mas directa hacia Saona",
    shortDescription: "Salida desde Bayahibe o La Romana para disfrutar Saona con menos traslado terrestre.",
    description:
      "Tour a Isla Saona saliendo desde Bayahibe o La Romana. Pensado para viajeros hospedados en la zona que quieren una salida mas directa, con playa, navegacion y asistencia local.",
    price: 65,
    duration: "8 horas",
    category: "Playa",
    location: "Bayahibe y La Romana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 40,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "bayahibe-la-romana",
    destinationName: "Bayahibe y La Romana",
    heroImage: "/mercatrip/hero-catamaran.webp",
    gallery: ["/mercatrip/hero-catamaran.webp", "/fototours/fotosimple.jpg"],
    includes: ["Navegacion a Saona", "Tiempo de playa", "Asistencia de tripulacion", "Coordinacion local", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Salida desde Bayahibe", "Menos tiempo por carretera", "Playa y piscina natural", "Operador local"],
    pickup,
    cancellationPolicy,
    timeOptions: ["08:30"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"],
    featured: true,
    options: [buildOption("tour-isla-saona-desde-bayhibe-la-romana", 65)]
  },
  {
    id: "static-tour-catamaran-sunset",
    productId: "static-catamaran-sunset",
    slug: "sunset-catamaran-snorkel",
    title: "Catamaran party boat con snorkel",
    subtitle: "Musica, open bar local y mar Caribe",
    shortDescription: "Salida en catamaran con ambiente de fiesta, snorkel y parada de agua tranquila.",
    description:
      "Experiencia de catamaran en Punta Cana con musica, bebidas locales, parada de snorkel y navegacion costera. Una opcion social para grupos, parejas y viajeros que buscan mar sin un dia completo de excursion.",
    price: 69,
    duration: "4 horas",
    category: "Acuatico",
    location: "Punta Cana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 35,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/hero-catamaran.webp",
    gallery: ["/mercatrip/hero-catamaran.webp", "/mercatrip/footer-travelers.webp"],
    includes: ["Catamaran compartido", "Open bar local", "Snorkel segun condiciones", "Tripulacion", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Musica a bordo", "Parada de snorkel", "Piscina natural", "Ideal para grupos"],
    pickup,
    cancellationPolicy,
    timeOptions: ["09:00", "14:00"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    featured: true,
    options: [buildOption("sunset-catamaran-snorkel", 69)]
  },
  {
    id: "static-tour-parasailing",
    productId: "static-parasailing-punta-cana",
    slug: "parasailing-punta-cana",
    title: "Parasailing en Punta Cana",
    subtitle: "Vuelo panoramico sobre la costa",
    shortDescription: "Actividad aerea sobre el mar con vistas de Bavaro y coordinacion local.",
    description:
      "Parasailing en Punta Cana para ver la costa desde el aire en una actividad corta y facil de combinar con playa, hotel o catamaran. La salida depende de condiciones de viento y mar.",
    price: 90,
    duration: "1 hora",
    category: "Acuatico",
    location: "Punta Cana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 8,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/footer-travelers.webp",
    gallery: ["/mercatrip/footer-travelers.webp", "/mercatrip/hero-catamaran.webp"],
    includes: ["Coordinacion de horario", "Equipo de vuelo", "Asistencia de operador nautico", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Vista aerea", "Actividad corta", "Ideal para fotos", "Operacion segun clima"],
    pickup,
    cancellationPolicy,
    timeOptions: ["10:00", "12:00", "15:00"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"],
    featured: true,
    options: [buildOption("parasailing-punta-cana", 90)]
  },
  {
    id: "static-tour-samana-cayo",
    productId: "static-samana-cayo-levantado",
    slug: "cayo-levantado-luxury-beach-day",
    title: "Samana y Cayo Levantado desde Punta Cana",
    subtitle: "Dia completo de playa y naturaleza",
    shortDescription: "Excursion hacia Samana con playa en Cayo Levantado y coordinacion desde Punta Cana.",
    description:
      "Salida de dia completo desde Punta Cana hacia Samana y Cayo Levantado. Combina carretera, cruce maritimo, paisaje tropical y una parada de playa de alto valor visual.",
    price: 145,
    duration: "12 horas",
    category: "Naturaleza",
    location: "Samana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 30,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "samana",
    destinationName: "Samana",
    heroImage: "/mercatrip/footer-travelers.webp",
    gallery: ["/mercatrip/footer-travelers.webp", "/mercatrip/hero-catamaran.webp"],
    includes: ["Traslado terrestre", "Cruce maritimo segun operacion", "Tiempo de playa", "Asistencia local", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Cayo Levantado", "Paisajes de Samana", "Dia completo", "Playa caribena"],
    pickup,
    cancellationPolicy,
    timeOptions: ["06:00"],
    operatingDays: ["Martes", "Jueves", "Sabado"],
    featured: false,
    options: [buildOption("cayo-levantado-luxury-beach-day", 145)]
  },
  {
    id: "static-tour-samana-whales",
    productId: "static-samana-whales",
    slug: "avistamiento-de-ballenas-samana-cayo-levantado-y-cascadas-desde-punta-cana",
    title: "Ballenas en Samana, Cayo Levantado y cascada",
    subtitle: "Temporada natural con salida desde Punta Cana",
    shortDescription: "Experiencia de temporada para ver ballenas jorobadas y explorar Samana.",
    description:
      "Excursion de temporada hacia Samana para avistamiento de ballenas jorobadas, con combinacion de playa, paisaje natural y cascada segun la operacion confirmada.",
    price: 169,
    duration: "12 horas",
    category: "Naturaleza",
    location: "Samana, Republica Dominicana",
    language: "Espanol, Ingles, Frances",
    capacity: 35,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "samana",
    destinationName: "Samana",
    heroImage: "/mercatrip/footer-travelers.webp",
    gallery: ["/mercatrip/footer-travelers.webp", "/mercatrip/hero-catamaran.webp", "/fototours/fotosimple.jpg"],
    includes: ["Coordinacion de temporada", "Guia local", "Transporte", "Navegacion segun clima", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Ballenas jorobadas en temporada", "Samana", "Cayo Levantado", "Cascada segun itinerario"],
    pickup,
    cancellationPolicy,
    timeOptions: ["05:30"],
    operatingDays: ["Lunes", "Miercoles", "Viernes", "Sabado"],
    featured: false,
    options: [buildOption("avistamiento-de-ballenas-samana-cayo-levantado-y-cascadas-desde-punta-cana", 169)]
  },
  {
    id: "static-tour-santo-domingo",
    productId: "static-santo-domingo",
    slug: "excursion-de-un-dia-a-santo-domingo-desde-punta-cana",
    title: "Santo Domingo desde Punta Cana",
    subtitle: "Historia colonial en un dia",
    shortDescription: "Tour cultural a la capital dominicana con zona colonial, monumentos y guia.",
    description:
      "Excursion de dia completo desde Punta Cana hacia Santo Domingo para conocer la Zona Colonial, monumentos historicos y puntos culturales de la capital dominicana.",
    price: 95,
    duration: "10 horas",
    category: "Cultura",
    location: "Santo Domingo, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 40,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "santo-domingo",
    destinationName: "Santo Domingo",
    heroImage: "/mercatrip/footer-travelers.webp",
    gallery: ["/mercatrip/footer-travelers.webp", "/mercatrip/hero-transfer.webp"],
    includes: ["Transporte", "Guia", "Paradas historicas", "Coordinacion de recogida", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Zona Colonial", "Los Tres Ojos", "Calle Las Damas", "Almuerzo segun operacion"],
    pickup,
    cancellationPolicy,
    timeOptions: ["07:00"],
    operatingDays: ["Martes", "Jueves", "Sabado"],
    featured: true,
    options: [buildOption("excursion-de-un-dia-a-santo-domingo-desde-punta-cana", 95)]
  },
  {
    id: "static-tour-cultural-safari",
    productId: "static-cultural-safari",
    slug: "tour-de-safari-cultural-por-el-pais-de-republica-dominicana-desde-punta-cana",
    title: "Safari cultural dominicano desde Punta Cana",
    subtitle: "Campo, sabores locales y vida dominicana",
    shortDescription: "Ruta cultural por comunidades, plantaciones y paradas de degustacion.",
    description:
      "Tour cultural para conocer el campo dominicano, productos locales, comunidades y sabores tradicionales. Una experiencia relajada y educativa para salir del circuito de playa.",
    price: 79,
    duration: "7 horas",
    category: "Cultura",
    location: "Punta Cana, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 28,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "punta-cana",
    destinationName: "Punta Cana",
    heroImage: "/mercatrip/footer-travelers.webp",
    gallery: ["/mercatrip/footer-travelers.webp", "/mercatrip/hero-cenote.webp"],
    includes: ["Transporte", "Guia local", "Degustaciones", "Paradas culturales", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Cafe y cacao", "Campo dominicano", "Cultura local", "Fotos panoramicas"],
    pickup,
    cancellationPolicy,
    timeOptions: ["08:00"],
    operatingDays: ["Lunes", "Miercoles", "Viernes"],
    featured: false,
    options: [buildOption("tour-de-safari-cultural-por-el-pais-de-republica-dominicana-desde-punta-cana", 79)]
  },
  {
    id: "static-tour-party-boat-sosua",
    productId: "static-party-boat-sosua",
    slug: "party-boat-sosua",
    title: "Sosua Party Boat",
    subtitle: "Snorkel, open bar y opcion privada",
    shortDescription: "Salida en barco por Sosua con snorkel, musica y ambiente de grupo.",
    description:
      "Party boat en Sosua para viajeros en Puerto Plata o costa norte. Combina snorkel, musica, bebidas locales y opciones privadas segun disponibilidad.",
    price: 85,
    duration: "4 horas",
    category: "Acuatico",
    location: "Sosua y Puerto Plata, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 30,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "sosua-puerto-plata",
    destinationName: "Sosua y Puerto Plata",
    heroImage: "/mercatrip/hero-catamaran.webp",
    gallery: ["/mercatrip/hero-catamaran.webp", "/fototours/fototour.jpeg"],
    includes: ["Barco compartido", "Snorkel", "Bebidas locales", "Tripulacion", ...DEFAULT_INCLUDES],
    notIncluded: DEFAULT_NOT_INCLUDED,
    highlights: ["Snorkel en Sosua", "Open bar local", "Musica a bordo", "Opciones privadas"],
    pickup,
    cancellationPolicy,
    timeOptions: ["09:30", "13:30"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    featured: true,
    options: [buildOption("party-boat-sosua", 85)]
  },
  {
    id: "static-tour-private-party-boat-sosua",
    productId: "static-private-party-boat-sosua",
    slug: "barco-privado-para-fiestas-con-todo-incluido-desde-puerto-plata-sosua",
    title: "Barco privado para fiestas desde Puerto Plata y Sosua",
    subtitle: "Experiencia privada para grupos",
    shortDescription: "Charter privado con tripulacion, musica y coordinacion para grupos en la costa norte.",
    description:
      "Barco privado para celebraciones, grupos y experiencias VIP desde Sosua o Puerto Plata. La tarifa final depende del tamano del grupo, horario y extras solicitados.",
    price: 450,
    duration: "4 horas",
    category: "Privados",
    location: "Sosua y Puerto Plata, Republica Dominicana",
    language: "Espanol, Ingles",
    capacity: 20,
    countrySlug: "dominican-republic",
    countryName: "Republica Dominicana",
    destinationSlug: "sosua-puerto-plata",
    destinationName: "Sosua y Puerto Plata",
    heroImage: "/mercatrip/hero-catamaran.webp",
    gallery: ["/mercatrip/hero-catamaran.webp", "/mercatrip/footer-travelers.webp"],
    includes: ["Barco privado", "Tripulacion", "Musica", "Coordinacion del grupo", ...DEFAULT_INCLUDES],
    notIncluded: ["Traslado fuera de zona", "Extras premium", ...DEFAULT_NOT_INCLUDED],
    highlights: ["Privado para grupos", "Celebraciones", "Ruta flexible", "Costa norte"],
    pickup,
    cancellationPolicy,
    timeOptions: ["09:00", "14:00"],
    operatingDays: ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"],
    featured: false,
    options: [buildOption("barco-privado-para-fiestas-con-todo-incluido-desde-puerto-plata-sosua", 450)]
  }
];

const normalizeSlug = (value?: string | null) =>
  (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const mergeBySlug = <T extends { slug: string }>(items: T[]) => {
  const bySlug = new Map<string, T>();
  for (const item of items) {
    const key = normalizeSlug(item.slug);
    if (!key || bySlug.has(key)) continue;
    bySlug.set(key, item);
  }
  return Array.from(bySlug.values());
};

const inferHotelZone = (name: string, slug: string) => {
  const text = `${name} ${slug}`.toLowerCase();
  if (text.includes("cap cana") || text.includes("cap-cana")) return "Cap Cana";
  if (text.includes("uvero")) return "Uvero Alto";
  if (text.includes("macao")) return "Macao";
  if (text.includes("cabeza")) return "Cabeza de Toro";
  if (text.includes("bavaro") || text.includes("barcelo") || text.includes("riu")) return "Bavaro";
  if (text.includes("punta cana") || text.includes("punta-cana")) return "Punta Cana";
  return "Punta Cana";
};

const STATIC_HOTELS_FROM_TRANSFERS: StaticHotel[] = allLandings().map((landing) => {
  const zoneName = inferHotelZone(landing.hotelName, landing.hotelSlug);
  return {
    id: `static-hotel-${landing.hotelSlug}`,
    slug: landing.hotelSlug,
    name: landing.hotelName,
    heroImage: landing.heroImage || "/mercatrip/hero-transfer.webp",
    description: landing.metaDescription || landing.heroSubtitle || `Alojamiento en ${zoneName} con traslado coordinado.`,
    zoneName,
    zoneId: `static-zone-${normalizeSlug(zoneName)}`,
    transferPriceFrom: landing.priceFrom,
    transferLandingSlug: landing.landingSlug,
    amenities: ["Traslado disponible", "Soporte local", "Cotizacion asistida"]
  };
});

export const STATIC_COUNTRIES = mergeBySlug([
  ...GENERATED_STATIC_COUNTRIES,
  ...STATIC_COUNTRIES_BASE
]);

export const STATIC_DESTINATIONS = mergeBySlug([
  ...GENERATED_STATIC_DESTINATIONS,
  ...STATIC_DESTINATIONS_BASE
]);

export const STATIC_TOURS = mergeBySlug([
  ...GENERATED_STATIC_TOURS,
  ...STATIC_TOURS_BASE
]);

export const STATIC_HOTELS = mergeBySlug([
  ...GENERATED_STATIC_HOTELS,
  ...STATIC_HOTELS_FROM_TRANSFERS
]);

const parseNumber = (value: StaticCatalogFilters["minPrice"]) => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const getStaticTours = (filters: StaticCatalogFilters = {}) => {
  const country = normalizeSlug(filters.country);
  const destination = normalizeSlug(filters.destination);
  const language = (filters.language ?? "").trim().toLowerCase();
  const duration = (filters.duration ?? "").trim().toLowerCase();
  const minPrice = parseNumber(filters.minPrice);
  const maxPrice = parseNumber(filters.maxPrice);

  return STATIC_TOURS.filter((tour) => {
    if (country && normalizeSlug(tour.countrySlug) !== country) return false;
    if (destination && normalizeSlug(tour.destinationSlug) !== destination) return false;
    if (language && !tour.language.toLowerCase().includes(language)) return false;
    if (duration && tour.duration.toLowerCase() !== duration) return false;
    if (minPrice !== null && tour.price < minPrice) return false;
    if (maxPrice !== null && tour.price > maxPrice) return false;
    return true;
  });
};

export const findStaticTourBySlug = (slug: string) => {
  const normalized = normalizeSlug(slug);
  return STATIC_TOURS.find((tour) => normalizeSlug(tour.slug) === normalized) ?? null;
};

export const getStaticHotels = () => STATIC_HOTELS;

export const findStaticHotelBySlug = (slug: string) => {
  const normalized = normalizeSlug(slug);
  return STATIC_HOTELS.find((hotel) => normalizeSlug(hotel.slug) === normalized) ?? null;
};

export const getStaticTourTitle = (tour: StaticTour, locale: "es" | "en" | "fr") =>
  tour.titleByLocale?.[locale] ?? tour.title;

export const getStaticTourShortDescription = (tour: StaticTour, locale: "es" | "en" | "fr") =>
  tour.shortDescriptionByLocale?.[locale] ?? tour.shortDescription;

export const getStaticTourDescription = (tour: StaticTour, locale: "es" | "en" | "fr") =>
  tour.descriptionByLocale?.[locale] ?? tour.description;

export const getStaticTourIncludes = (tour: StaticTour, locale: "es" | "en" | "fr") =>
  tour.includesByLocale?.[locale] ?? tour.includes;

export const getStaticTourHighlights = (tour: StaticTour, locale: "es" | "en" | "fr") =>
  tour.highlightsByLocale?.[locale] ?? tour.highlights;
