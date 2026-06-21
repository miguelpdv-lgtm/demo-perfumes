/**
 * The Demo-Perfume signature collection.
 *
 * CONSTRAINT: only two GLB models exist in /public. They are reused across the
 * whole catalogue — three fragrances per model — and made to feel like distinct
 * luxury products purely through `mood`: liquid/glass tint, light colour,
 * environment accent, reflection strength, an initial facet rotation, and a
 * per-product colour grade applied in the focus view. Reuse is invisible by
 * design, never by geometry.
 */

export const MODEL_PRIMARY = "/n19_chanel_paris_eau_de_parfum.glb"; // glass, transmission
export const MODEL_SECONDARY = "/perfume_bottle.glb"; // sculpted flacon

export type Notes = {
  salida: string[]; // top
  corazon: string[]; // heart
  fondo: string[]; // base
};

export type Mood = {
  /** Recolour of the bottle's materials (the "liquid"). */
  tint: string;
  /** 0..1 — how strongly the tint overrides the model's own colour. */
  tintStrength: number;
  /** Key / accent light colour. */
  light: string;
  /** Environment accent colour (reflections + atmosphere). */
  env: string;
  /** envMapIntensity — reflection strength. */
  envIntensity: number;
  /** Optional inner glow. */
  emissive?: string;
  emissiveIntensity?: number;
  /** Initial facet the bottle presents, so each product is framed differently. */
  rotation: number;
  /** Colour grade for the focus/preview render. */
  grade: {
    hue: number;
    saturation: number;
    brightness: number;
    contrast: number;
  };
};

export type Perfume = {
  id: string;
  name: string;
  /** The house / brand that signs the fragrance (this is a multi-brand store). */
  brand: string;
  family: string;
  model: string;
  tagline: string;
  story: string;
  concentration: string;
  price: string;
  accent: string;
  notes: Notes;
  mood: Mood;
};

export const PERFUMES: Perfume[] = [
  {
    id: "nocturne-violet",
    name: "Perfume-Demo 1",
    brand: "Maison Lumière",
    family: "Floral Amaderada",
    model: MODEL_PRIMARY,
    tagline: "Un crepúsculo de violetas envuelto en madera fría.",
    story:
      "Compuesta para la hora azul, cuando la luz se rinde. La violeta se abre sobre un lecho de iris y maderas heladas, dejando una estela íntima, melancólica y profundamente elegante.",
    concentration: "Extrait de Parfum",
    price: "€295",
    accent: "#9b6dff",
    notes: {
      salida: ["Violeta", "Bergamota Negra", "Cassis"],
      corazon: ["Iris de Florencia", "Lirio", "Heliotropo"],
      fondo: ["Madera de Cachemira", "Almizcle", "Haba Tonka"],
    },
    mood: {
      tint: "#6a3fb0",
      tintStrength: 0.55,
      light: "#9b6dff",
      env: "#6d49b5",
      envIntensity: 1.35,
      emissive: "#2a1245",
      emissiveIntensity: 0.16,
      rotation: 0,
      grade: { hue: -0.08, saturation: 0.16, brightness: 0.0, contrast: 0.08 },
    },
  },
  {
    id: "amber-eclipse",
    name: "Perfume-Demo 2",
    brand: "Atelier Noir",
    family: "Ámbar Oriental",
    model: MODEL_SECONDARY,
    tagline: "El último destello dorado antes de la oscuridad total.",
    story:
      "Un ámbar solar eclipsado por el incienso. El azafrán incendia la salida, la rosa de Damasco arde en el corazón y la vainilla bourbon prolonga el calor hasta el alba.",
    concentration: "Eau de Parfum",
    price: "€280",
    accent: "#e0a64e",
    notes: {
      salida: ["Azafrán", "Mandarina", "Pimienta Rosa"],
      corazon: ["Ámbar", "Incienso", "Rosa de Damasco"],
      fondo: ["Vainilla Bourbon", "Benjuí", "Sándalo"],
    },
    mood: {
      tint: "#b9772a",
      tintStrength: 0.5,
      light: "#e0a64e",
      env: "#b9772a",
      envIntensity: 1.5,
      emissive: "#5a2e0a",
      emissiveIntensity: 0.12,
      rotation: 0.6,
      grade: { hue: 0.02, saturation: 0.2, brightness: 0.03, contrast: 0.1 },
    },
  },
  {
    id: "rose-obsidian",
    name: "Perfume-Demo 3",
    brand: "Éclat Privé",
    family: "Chipre Floral",
    model: MODEL_PRIMARY,
    tagline: "Una rosa tallada en piedra volcánica.",
    story:
      "El contraste hecho perfume: el terciopelo de la rosa de Mayo sobre el filo del musgo de roble y el cuero. Una flor oscura, mineral, imposible de olvidar.",
    concentration: "Extrait de Parfum",
    price: "€310",
    accent: "#c43f63",
    notes: {
      salida: ["Rosa Negra", "Grosella", "Bergamota"],
      corazon: ["Rosa de Mayo", "Peonía", "Pachulí"],
      fondo: ["Musgo de Roble", "Cuero", "Ámbar Gris"],
    },
    mood: {
      tint: "#7c1f3d",
      tintStrength: 0.6,
      light: "#c43f63",
      env: "#7c1f3d",
      envIntensity: 1.3,
      emissive: "#3a0c1c",
      emissiveIntensity: 0.14,
      rotation: 1.2,
      grade: { hue: -0.02, saturation: 0.18, brightness: -0.02, contrast: 0.12 },
    },
  },
  {
    id: "velvet-oud",
    name: "Perfume-Demo 4",
    brand: "Oud & Or",
    family: "Maderas Especiadas",
    model: MODEL_SECONDARY,
    tagline: "Oud envuelto en terciopelo y especias nocturnas.",
    story:
      "El oud más noble, domado por el cardamomo y la rosa, reposando sobre sándalo y ámbar. Una madera densa y opulenta que se viste de gala al caer la noche.",
    concentration: "Extrait de Parfum",
    price: "€340",
    accent: "#a9743f",
    notes: {
      salida: ["Cardamomo", "Azafrán", "Bergamota"],
      corazon: ["Oud", "Rosa", "Cuero"],
      fondo: ["Sándalo", "Ámbar", "Vetiver"],
    },
    mood: {
      tint: "#4a2410",
      tintStrength: 0.55,
      light: "#a9743f",
      env: "#5a2e12",
      envIntensity: 1.4,
      emissive: "#2a1405",
      emissiveIntensity: 0.1,
      rotation: 2.0,
      grade: { hue: 0.01, saturation: 0.1, brightness: -0.03, contrast: 0.14 },
    },
  },
  {
    id: "iris-shadow",
    name: "Perfume-Demo 5",
    brand: "Vesper Paris",
    family: "Polvo de Iris",
    model: MODEL_PRIMARY,
    tagline: "La sombra pulverizada de un iris al amanecer.",
    story:
      "Aldehídos de seda sobre el iris más raro, el de Florencia. Un perfume polvoriento, aristocrático y frío como el mármol, que deja un rastro de almizcle blanco.",
    concentration: "Eau de Parfum",
    price: "€270",
    accent: "#b9a9d9",
    notes: {
      salida: ["Bergamota", "Aldehídos", "Zanahoria"],
      corazon: ["Iris de Florencia", "Violeta", "Lirio"],
      fondo: ["Almizcle Blanco", "Cedro", "Vetiver"],
    },
    mood: {
      tint: "#b3a6c8",
      tintStrength: 0.32,
      light: "#b9a9d9",
      env: "#8a7fb0",
      envIntensity: 1.55,
      rotation: 2.6,
      grade: { hue: -0.05, saturation: -0.05, brightness: 0.05, contrast: 0.05 },
    },
  },
  {
    id: "santal-lunaire",
    name: "Perfume-Demo 6",
    brand: "Côte Saphir",
    family: "Maderas Lácteas",
    model: MODEL_SECONDARY,
    tagline: "Sándalo cremoso bajo la luz fría de la luna.",
    story:
      "Sándalo de Mysore batido hasta volverse crema, espolvoreado de iris y almizcle. Una madera luminosa y serena, envolvente como el cachemir sobre la piel desnuda.",
    concentration: "Eau de Parfum",
    price: "€290",
    accent: "#d8c8a0",
    notes: {
      salida: ["Cardamomo", "Bergamota", "Aldehídos"],
      corazon: ["Sándalo de Mysore", "Iris", "Jazmín"],
      fondo: ["Almizcle", "Cedro", "Ámbar Blanco"],
    },
    mood: {
      tint: "#c9b083",
      tintStrength: 0.4,
      light: "#d8c8a0",
      env: "#b89b6a",
      envIntensity: 1.45,
      emissive: "#3a3018",
      emissiveIntensity: 0.08,
      rotation: 3.2,
      grade: { hue: 0.0, saturation: 0.05, brightness: 0.04, contrast: 0.06 },
    },
  },
];

export const getPerfume = (id: string | null) =>
  PERFUMES.find((p) => p.id === id) ?? null;
