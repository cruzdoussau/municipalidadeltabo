import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const source = JSON.parse(await readFile(process.argv[2], "utf8"));
const root = process.cwd();
const imageDirectory = path.join(root, "public/images/noticias/noviembre-2026");

const titleOverrides = {
  DgYpGPVgOBX: "Comité Sol Naciente recibe nuevo equipamiento comunitario en Palo Verde",
  DgX_5tXCNbV: "Comité Los Profesores recibe nuevos elementos de seguridad",
  DgS2YPNoJGU: "El Tabo conmemora el Día de la Eliminación de la Violencia contra la Mujer",
  DgSTx_zEW86: "Programa de Juventud cerró 2026 beneficiando a más de 150 jóvenes",
  DgQ6wuWBqNY: "El Tabo tras su Identidad: la historia de Juan José Cárdenas Marchant",
  DgQqEBuk8_M: "Equidad de Género cierra sus talleres 2026 con muestra comunitaria",
  DgQKoyUjSd2: "El Tabo fortalece la prevención de la violencia contra las mujeres",
  DgNstX9AfAa: "Organizaciones reciben recursos para nuevos proyectos comunitarios",
  DgM8puvBY2e: "El Tabo conmemora el Día de la Eliminación de la Violencia contra la Mujer",
  DgLH6rqD_ll: "Municipio informa los recorridos del Bus Municipal de El Tabo",
  DgKX22XCiHj: "Suspenden operativo Justicia Móvil programado para el 27 de noviembre",
  DgH96emjt3O: "Feria Libre N.° 1 de El Tabo cambia de ubicación",
  DgAp5BJEZeU: "Encuentro Cuequero Gabriel Clavijo Vera celebra su vigésima versión",
  DgAiBrokaPf: "Las Cruces recibe la Liga Nacional de Menores de Vóleibol Playa",
  DgAaKfYEcBz: "Ecoferia promueve el reciclaje y el cuidado del medio ambiente",
  Df9uAtuID9p: "Municipalidad abre convocatoria para contratar 20 patrulleros y patrulleras",
  Df7t_gGo_CQ: "Red Local de Apoyos y Cuidados acompaña a personas cuidadoras",
  Df1_N_lD8hm: "Muni en Terreno visitará La Nación y Alto Mirador",
  Df0fF19ASfw: "Seguridad Pública informa números temporales de atención",
  Dfz8xX0kX97: "Programa Familias realiza jornada recreativa para niños y niñas",
  Dfzadj7jVm7: "Abren postulaciones para la Feria Navideña 2026",
  DfumHM6k5qH: "Fiesta de la Juventud reúne a la comunidad en el Complejo Cinco’s",
  DfswvwOhLch: "El Tabo tras su Identidad reconoce la trayectoria de Julián Ramírez",
  Dfsfue5o2Vu: "Los Supersónicos regresan con medalla de bronce",
  DfrsH3aB7Ve: "El Tabo invita a celebrar el Día Internacional de la Juventud",
  DfpwcMbDW6P: "Justicia Móvil anuncia nueva jornada de atención en El Tabo",
  DfnEyTtDvAs: "Municipio avanza en mejoras de infraestructura vial",
  Dfkf_nZER5_: "Brigada Juvenil de Bomberos de Las Cruces celebra tres años",
  Dfj9q73D5qD: "Operativos veterinarios continúan cuidando a las mascotas de El Tabo",
  Dfh7NIOgTUY: "Más de 80 dirigentes se capacitan en Presupuestos Participativos",
  DfSsKyyjklA: "Operativos veterinarios atenderán en la Plaza de El Tabo",
  DfSXkHhIHB0: "Muni en Terreno anuncia jornadas del 4 al 6 de noviembre",
  DfVllHfBIJ3: "Escuela Las Cruces estrena nueva superficie deportiva",
  DfVQ9AED__J: "Municipio fortalece el Programa de Saneamiento Urbano",
  DfU8XUrhcbn: "Comunidades educativas participarán en simulacro de sismo y tsunami",
  DfUZIEQie1M: "Exposición Composiciones 2 llega al municipio de El Tabo",
  DfPX4D9oMcd: "Condominio de Viviendas Tuteladas de Las Cruces celebra ocho años",
};

const categoryOverrides = {
  DgYpGPVgOBX: "Comunidad", DgXdkB4AU5S: "Comunidad", DgS2YPNoJGU: "DIDECO",
  DgSTx_zEW86: "DIDECO", DgQqEBuk8_M: "DIDECO", DgQKoyUjSd2: "DIDECO",
  DgPhc3DiKT3: "Comunidad", DgOV6crln_W: "DIDECO", DgNstX9AfAa: "Comunidad",
  DgM8puvBY2e: "DIDECO", DgLH6rqD_ll: "Municipalidad", DgKlmGvDwC3: "Deportes",
  DgKX22XCiHj: "Comunidad", DgIjJapAlnm: "Deportes", DgIOl1aCZK_: "DIDECO",
  DgGS_g2jjCc: "Comunidad", DgF_UmGgkgZ: "Municipalidad", Df_kiqIjZUc: "Comunidad",
  Df_W3BHDFdv: "DIDECO", Df9uAtuID9p: "Empleo", Df7t_gGo_CQ: "DIDECO",
  Df7Iz_xgR6t: "DIDECO", Df2hk8cghqt: "Medio Ambiente", Df1_N_lD8hm: "Municipalidad",
  Dfz8xX0kX97: "DIDECO", Dfzadj7jVm7: "DIDECO", Dfv0QtnjlnD: "DIDECO",
  DfumHM6k5qH: "DIDECO", DfrsH3aB7Ve: "DIDECO", DfpwcMbDW6P: "Comunidad",
  DfnEyTtDvAs: "Municipalidad", DfmdRGBCars: "DIDECO", DflCVYKDWxl: "DIDECO",
  Dfkf_nZER5_: "Comunidad", Dfj9q73D5qD: "Medio Ambiente", Dfidh72gHrA: "Municipalidad",
  Dfh7NIOgTUY: "Comunidad", DfhY3VijENb: "Comunidad", Dfda05GCQ2A: "Comunidad",
  Dfchm2BEVVj: "Comunidad", DfavKnrgfBI: "Municipalidad", Dfad_TCCG_w: "Comunidad",
  DfaM1CuATLo: "Comunidad", DfZqfvMGsnG: "Municipalidad", DfVllHfBIJ3: "Educación",
  DfSsKyyjklA: "Medio Ambiente", DfSXkHhIHB0: "Municipalidad", DfQOOUzk3TL: "Comunidad",
  DfP5p_eiCtP: "Seguridad", DfPX4D9oMcd: "DIDECO",
};

const clean = (value) => value
  .normalize("NFKC")
  .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d\ufe0f\u20e3]/gu, "")
  .replace(/\bunsal[oó]n\b/giu, "un salón")
  .replace(/\best[aá] vez\b/giu, "esta vez")
  .replace(/[ \t]+/g, " ")
  .replace(/ *\n */g, "\n")
  .trim();

const slugify = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "")
  .slice(0, 90);

const sentenceTitle = (caption) => {
  const paragraphs = clean(caption).split(/\n{2,}/).map((value) => value.trim()).filter(Boolean);
  let candidate = paragraphs[0] || "Actualidad municipal de El Tabo";
  if (candidate.length > 150) {
    const sentence = candidate.match(/^.{25,145}?[.!?](?:\s|$)/u)?.[0];
    candidate = sentence || `${candidate.slice(0, 140).replace(/\s+\S*$/, "")}…`;
  }
  return candidate.replace(/^[\s¡!¿?.,:;–—-]+|[\s.]+$/g, "").trim();
};

const categoryFor = (caption) => {
  const value = clean(caption).toLocaleLowerCase("es");
  if (/oferta laboral|convocatoria laboral|postulaci[oó]n|curr[ií]culum|vacante|cargo profesional/.test(value)) return "Empleo";
  if (/seguridad|carabinero|patrull|delito|prevenci[oó]n del delito|sismo|tsunami|emergencia|extintor/.test(value)) return "Seguridad";
  if (/cesfam|salud|vacun|hospital|c[aá]ncer|farmacia|atenci[oó]n m[eé]dica|bienestar integral/.test(value)) return "Salud";
  if (/medio ambiente|recicl|ecof|zoonosis|mascota|residuo|econom[ií]a circular|limpieza de playa|sustentab/.test(value)) return "Medio Ambiente";
  if (/deport|campeonato|vole[iy]|f[uú]tbol|tenis|olimpiada|actividad f[ií]sica|b[aá]squet|atletismo/.test(value)) return "Deportes";
  if (/cultura|cueca|folclor|folklor|arte|m[uú]sica|canto|teatro|patrimonio|identidad|artesano/.test(value)) return "Cultura";
  if (/escuela|educaci[oó]n|estudiante|colegio|infancia|ni[ñn]ez|comunidad educativa/.test(value)) return "Educación";
  if (/juventud|equidad de g[eé]nero|adulto mayor|personas mayores|dideco|emprend|mercado campesino|taller/.test(value)) return "DIDECO";
  if (/municipal|concejo|alcalde|infraestructura|luminaria|feria libre|presupuesto participativo/.test(value)) return "Municipalidad";
  return "Comunidad";
};

const extractCaption = (item) => item.title
  .replace(/^Municipalidad de El Tabo on Instagram:\s*"/u, "")
  .replace(/"\s*$/u, "")
  .trim();

await mkdir(imageDirectory, { recursive: true });
const news = [];
const usedSlugs = new Set();

for (const item of source) {
  const dateMatch = item.description.match(/on November (\d{1,2}), 2026:/u);
  if (!dateMatch) continue;
  const day = Number(dateMatch[1]);
  const publishedAt = `2026-11-${String(day).padStart(2, "0")}`;
  const caption = extractCaption(item);
  const paragraphs = clean(caption).split(/\n{2,}/).map((value) => value.trim()).filter(Boolean);
  const normalizedCode = item.code.replaceAll("-", "_");
  const title = titleOverrides[normalizedCode] || sentenceTitle(caption);
  const category = categoryOverrides[normalizedCode] || categoryFor(caption);
  let slug = slugify(title);
  if (usedSlugs.has(slug)) slug = `${slug}-${item.code.toLowerCase()}`;
  usedSlugs.add(slug);

  const articleBody = paragraphs.length > 1 && paragraphs[0].length < 180 ? paragraphs.slice(1) : paragraphs;
  const body = articleBody.length ? articleBody : [clean(caption)];
  const intro = body.find((paragraph) => paragraph.length > 65) || body[0];
  const excerpt = intro.length > 240
    ? `${intro.slice(0, 237).replace(/\s+\S*$/, "")}…`
    : intro;
  const image = `/images/noticias/noviembre-2026/${item.code}.jpg`;
  const response = await fetch(item.image);
  if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`Image download failed for ${item.code}: HTTP ${response.status}`);
  }
  await writeFile(path.join(root, "public", image), Buffer.from(await response.arrayBuffer()));

  news.push({
    id: `instagram-${item.code}`,
    slug,
    title,
    category,
    date: `${day} de noviembre de 2026`,
    publishedAt,
    excerpt,
    image,
    sourceUrl: item.url,
    author: "Municipalidad de El Tabo",
    body,
    tags: [category, "Noviembre 2026"],
    featured: false,
  });
}

news.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
await writeFile(path.join(root, "data/noticias-noviembre-2026.json"), `${JSON.stringify(news, null, 2)}\n`);
console.log(`Imported ${news.length} articles with local images.`);
