export const site = {
  name: "RDN Design",
  email: "",
  instagram: "",
  location: "Polska",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rdn-design-studio.cherishedmacaron16.chatgpt.site"
};

// Путь к фотографиям
const projectPath = "/projects";

const gallery = (folder: string, files: string[]) =>
  files.map(file => `${projectPath}/${folder}/${file}.webp`);

export const images = {
  hero: `${projectPath}/гостинная/IMG_0320_результат.webp`,
  living: `${projectPath}/гостинная/IMG_0321_результат.webp`,
  kitchen: `${projectPath}/кухня/Кухня 1_результат.webp`,
  detail: `${projectPath}/ванная/Scene 1_результат.webp`,
  space: `${projectPath}/кафе/Кафе 1_результат.webp`,
  dining: `${projectPath}/спальня/Спальня 1_результат.webp`
};

export const projects = [

  // 1. BATHROOM
  {
    slug: "sculpted-silence",
    name: "Sculpted Silence",
    category: "Residential",
    year: "2026",
    gallery: gallery("ванная", [
      "Scene 1_результат",
      "Scene 2_результат",
      "Scene 3_результат",
      "Scene 4_результат",
      "Scene 5(1)_результат",
      "Scene 6(1)_результат",
      "Scene 7(1)_результат"
    ]),
    description: "A sculptural interpretation of contemporary bathroom design. Natural materials, expressive forms and carefully composed lighting create an atmosphere of calm.",
    materials: "Natural stone, marble, brushed metal, porcelain"
  },

  // 2. LIVING ROOM
  {
    slug: "the-art-of-living",
    name: "The Art of Living",
    category: "Residential",
    year: "2026",
    gallery: gallery("гостинная", [
      "IMG_0320_результат",
      "IMG_0321_результат",
      "IMG_0322_результат",
      "IMG_0323_результат",
      "IMG_0324_результат",
      "IMG_0325_результат",
      "IMG_0326_результат",
      "IMG_0327_результат",
      "IMG_0328_результат",
      "IMG_0329_результат",
      "IMG_0330_результат",
      "IMG_0331_результат",
      "IMG_0332_результат"
    ]),
    description: "An exploration of contemporary living through expressive forms, tactile materials and a carefully balanced atmosphere.",
    materials: "Natural stone, wood, textured fabrics, metal"
  },

  // 3. OFFICE
  {
    slug: "focused-geometry",
    name: "Focused Geometry",
    category: "Residential",
    year: "2026",
    gallery: gallery("кабинет", [
      "Scene 6_1_результат",
      "Scene 7_результат",
      "Scene 8_1_результат",
      "Scene 9_результат",
      "Scene 10_результат"
    ]),
    description: "A workspace shaped by architectural geometry, visual clarity and carefully selected materials.",
    materials: "Wood, stone, metal, glass"
  },

  // 4. CAFE
  {
    slug: "atmosphere-of-taste",
    name: "Atmosphere of Taste",
    category: "Commercial",
    year: "2026",
    gallery: gallery("кафе", [
      "Кафе 1_результат",
      "Кафе 2_результат",
      "Кафе 3_результат",
      "Кафе 4_результат",
      "Кафе 5_результат",
      "Кафе 6_результат",
      "Кафе 7_результат",
      "Кафе 8_результат",
      "Кафе 9_результат",
      "Кафе 10_результат",
      "Кафе 11_результат",
      "Кафе 12_результат"
    ]),
    description: "A contemporary hospitality concept where atmosphere, materiality and spatial composition shape the guest experience.",
    materials: "Wood, stone, textured surfaces, metal"
  },

  // 5. KITCHEN
  {
    slug: "material-harmony",
    name: "Material Harmony",
    category: "Residential",
    year: "2026",
    gallery: gallery("кухня", [
      "Кухня 1_результат",
      "Кухня 2_результат",
      "Кухня 3_результат",
      "Кухня 4_результат",
      "Кухня 5_результат",
      "Кухня 6_результат"
    ]),
    description: "A study of material combinations, proportions and functional elegance in contemporary kitchen design.",
    materials: "Natural stone, wood, metal, porcelain"
  },

  // 6. BEDROOM
  {
    slug: "quiet-balance",
    name: "Quiet Balance",
    category: "Residential",
    year: "2026",
    gallery: gallery("спальня", [
      "Спальня 1_результат",
      "Спальня 2_результат",
      "Спальня 3_результат",
      "Спальня 4_результат",
      "Спальня 5_результат",
      "Спальня 6_результат",
      "Спальня 7_результат",
      "Спальня 8_результат"
    ]),
    description: "A private retreat built around softness, balanced proportions and a restrained material palette.",
    materials: "Wood, natural textiles, stone, soft lighting"
  }

].map(project => ({
  ...project,
  image: project.gallery[0],
  second: project.gallery[1] || project.gallery[0]
}));
