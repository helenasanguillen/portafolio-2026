// =========================================================
// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer
// =========================================================

// 1. Mobile menu
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a section is selected
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 2. Current year in the footer
document.getElementById("anio").textContent = new Date().getFullYear();

// =========================================================
// 3) Language switch: English (default) <-> Español
//    Each element with data-i18n has its Spanish text below.
//    The English text stays in index.html.
// =========================================================
const ES = {
  // Menu
  "nav.about": `Sobre mí`,
  "nav.journey": `Mi trayectoria`,
  "nav.skills": `Habilidades`,
  "nav.certs": `Certificaciones`,
  "nav.python": `Proyectos en Python`,
  "nav.web": `Desarrollo web`,
  "nav.ach": `Logros`,
  "nav.contact": `Contacto`,

  // Home
  "h.role": `Tecnología · Liderazgo · Impacto social`,
  "h.projects": `Ver mis proyectos`,
  "h.cv": `Descargar CV`,

  // About
  "a.title": `Convierto ideas en proyectos que ayudan a las personas`,
  "a.p1": `Me llamo Helena Sanguillen y soy estudiante de secundaria en Panamá, con un fuerte interés en la tecnología, el desarrollo social, el liderazgo y la educación.`,
  "a.p2": `Me considero una persona responsable, proactiva, curiosa y adaptable. Disfruto aprender cosas nuevas, trabajar en equipo, resolver problemas y convertir ideas en proyectos que puedan tener un impacto positivo en la vida de las personas.`,
  "a.p3": `A lo largo de mi recorrido académico he desarrollado un interés especial por la tecnología como herramienta de innovación y cambio social. También me apasionan las relaciones internacionales, las políticas públicas, la educación y crear oportunidades para los jóvenes.`,
  "a.p4": `<strong>Mi meta:</strong> continuar mis estudios superiores, ya sea como piloto o en Relaciones Internacionales, mientras sigo desarrollando mis habilidades académicas, tecnológicas y de liderazgo, y contribuir a soluciones que generen un cambio significativo en mi comunidad y más allá.`,

  // Journey
  "j.label": `Mi trayectoria en ¡Supérate!`,
  "j.title": `Tres años, tres etapas`,
  "j.intro": `Mis tres años en ¡Supérate! JUPÁ me permitieron desarrollar poco a poco mis conocimientos tecnológicos, pasando de conceptos básicos a aplicaciones más avanzadas y proyectos prácticos.`,
  "y1.date": `2024 · Décimo grado`,
  "y1.title": `Explorando la tecnología y construyendo bases`,
  "y1.l1": `<strong>Power Apps:</strong> exploré el desarrollo de aplicaciones low-code y participé en las primeras etapas de Doppy, creando los primeros conceptos de la aplicación.`,
  "y1.l2": `<strong>Python:</strong> aprendí los fundamentos de la programación y conceptos básicos de código.`,
  "y1.l3": `<strong>Microsoft Excel:</strong> recibí formación introductoria en hojas de cálculo y funciones básicas, preparándome para una futura certificación.`,
  "y1.l4": `<strong>Fundamentos de programación:</strong> desarrollé una comprensión inicial del pensamiento lógico y la resolución de problemas a través de la tecnología.`,
  "y1.key": `<strong>Aprendizaje clave:</strong> descubrí cómo la tecnología puede convertir ideas en soluciones prácticas.`,
  "y2.date": `2025 · Undécimo grado`,
  "y2.title": `Desarrollando habilidades técnicas`,
  "y2.l1": `<strong>Desarrollo web:</strong> aprendí más sobre cómo se construyen los sitios web, incluyendo su estructura, diseño y funcionalidad.`,
  "y2.l2": `<strong>Python:</strong> amplié mis conocimientos de programación y trabajé más a fondo con conceptos de código.`,
  "y2.l3": `<strong>Microsoft Excel:</strong> recibí una formación más completa en manejo de hojas de cálculo, funciones y organización de datos, preparándome para la certificación Excel Básico.`,
  "y2.l4": `<strong>Desarrollo de proyectos:</strong> seguí explorando cómo convertir ideas en soluciones digitales funcionales.`,
  "y2.key": `<strong>Aprendizaje clave:</strong> fortalecí mis bases técnicas y entendí mejor cómo se crean el software y las aplicaciones digitales.`,
  "y3.date": `2026 · Duodécimo grado`,
  "y3.title": `Avanzando y aplicando mis conocimientos`,
  "y3.l1": `<strong>JavaScript:</strong> desarrollé una mejor comprensión de la programación y la interactividad web.`,
  "y3.l2": `<strong>Desarrollo web:</strong> amplié mis conocimientos de HTML, CSS, JavaScript y del proceso de crear aplicaciones web funcionales.`,
  "y3.l3": `<strong>Bases de datos:</strong> trabajé con SQL y exploré la gestión e integración de bases de datos con Supabase.`,
  "y3.l4": `<strong>Microsoft Excel:</strong> completé la formación avanzada en preparación para la certificación Excel Expert.`,
  "y3.l5": `<strong>Herramientas de diseño y desarrollo:</strong> seguí trabajando con Visual Studio Code, Figma y Canva.`,
  "y3.key": `<strong>Aprendizaje clave:</strong> aprendí a abordar la tecnología de forma más profesional, combinando programación, diseño, bases de datos y resolución de problemas para crear soluciones prácticas.`,
  "j.growth": `Mi crecimiento general`,
  "j.g1": `A lo largo de estos tres años pasé de explorar herramientas digitales y entender los fundamentos de la programación a desarrollar aplicaciones, trabajar con bases de datos y colaborar en proyectos de tecnología.`,
  "j.g2": `Más importante aún, aprendí que la tecnología no consiste solo en escribir código: se trata de identificar problemas, entender las necesidades de las personas y crear soluciones que marquen la diferencia.`,

  // Skills
  "s.title": `Con qué trabajo`,
  "s.g1": `Programación`,
  "s.g3": `Datos y low-code`,
  "s.g4": `Diseño`,
  "s.g5": `Habilidades blandas`,
  "sc1": `Liderazgo y trabajo en equipo`,
  "sc2": `Comunicación y oratoria`,
  "sc3": `Resolución de problemas`,
  "sc4": `Adaptabilidad y resiliencia`,
  "sc5": `Organización y gestión del tiempo`,
  "sc6": `Creatividad e iniciativa`,
  "sc7": `Coordinación de proyectos`,
  "sc8": `Participación comunitaria`,

  // Certifications
  "c.verify": `Verificar credencial ↗`,
  "c1.meta": `Microsoft · Octubre de 2025 · Puntaje: 900/1000`,
  "c2.meta": `Microsoft · Mayo de 2026 · Puntaje: 945/1000`,
  "c3.title": `Examen de inglés TOEIC`,
  "c3.meta": `ETS · Noviembre de 2025 · Puntaje: 740 puntos`,

  // Python
  "p.title": `Desarrollo en Python`,
  "p.card": `Formación en Python en ¡Supérate!`,
  "p.p1": `Durante mi formación en ¡Supérate! estudié los fundamentos de Python y fui ampliando poco a poco mis conocimientos de programación.`,
  "p.p2": `En lugar de presentar un proyecto independiente sin verificar, esta sección refleja mi formación académica en Python y el desarrollo de mis habilidades de programación y pensamiento lógico.`,
  "p.tags": `Python · Fundamentos de programación · Pensamiento lógico`,

  // Web
  "w.title": `Proyectos web`,
  "w.type": `Sitio web · Líder de equipo`,
  "w.problem": `<strong>Problema:</strong> a los dueños de mascotas les cuesta llevar el control de las vacunas, la información médica y las citas veterinarias de sus mascotas. Además, las clínicas veterinarias pueden depender de procesos en papel que dificultan el manejo de la información.`,
  "w.solution": `<strong>Solución:</strong> Doppy es una plataforma digital que conecta a dueños de mascotas, veterinarios y clínicas veterinarias. Busca centralizar el historial de salud de las mascotas, la información de vacunación y los recordatorios de citas.`,
  "w.contrib": `<strong>Mi aporte:</strong> he sido parte del proyecto desde sus primeras etapas: primero exploré el concepto con Power Apps y luego ayudé a que evolucionara hacia una plataforma web. Como líder del equipo, he contribuido en la distribución de tareas, la coordinación del equipo, el marketing, la marca, el diseño UX y el proceso de desarrollo.`,
  "w.learned": `<strong>Lo que aprendí:</strong> a coordinar un equipo, organizar responsabilidades, abordar problemas reales con tecnología y entender las distintas etapas del desarrollo de un producto digital.`,
  "w.demo": `Demo en vivo`,

  // Expo Tech
  "e.h3": `Doppy en Expo Tech`,
  "e.p1": `Doppy fue seleccionado como uno de los tres proyectos que representaron al programa ¡Supérate! en Expo Tech.`,
  "e.p2": `El proyecto creció desde un Hackathon en 2024 hasta Expo Logros 2025 y Expo Tech 2026.`,
  "e.role": `<strong>Mi rol:</strong> líder del equipo. Contribuí a preparar la presentación del proyecto, coordinar al equipo, definir su propuesta de valor y comunicar cómo la tecnología puede mejorar los servicios veterinarios y la gestión de la salud de las mascotas.`,

  // Achievements
  "ac.title": `Logros y valores en acción`,
  "ac.sub1": `Logros académicos y de liderazgo`,
  "ac1.t": `Becada ¡Supérate! JUPÁ (2024–2026)`,
  "ac1.p": `Participé en un programa de becas de desarrollo académico y personal de tres años.`,
  "ac2.t": `Reconocimiento TOEIC`,
  "ac2.p": `Recibí un reconocimiento por obtener el tercer mejor puntaje del TOEIC en mi centro.`,
  "ac3.t": `Programa Youth Ambassadors (2024)`,
  "ac3.p": `Fui seleccionada para participar en una experiencia de intercambio internacional en Estados Unidos, con actividades educativas y culturales.`,
  "ac4.p": `Seleccionada como Embajadora del Programa, participando en iniciativas de liderazgo y de impacto comunitario.`,
  "ac5.p": `Participé como mentoreada en un programa de desarrollo juvenil, con talleres y actividades comunitarias.`,
  "ac.sub2": `Servicio comunitario y voluntariado`,
  "v1.p": `Ayudé a organizar una iniciativa comunitaria con aproximadamente 48 participantes que benefició a unas 50 personas. Participé como voluntaria durante tres años consecutivos (2024–2026).`,
  "v2.p": `Ayudé a organizar una colecta de útiles escolares y entregué las donaciones a estudiantes de una comunidad de Darién.`,
  "v3.p": `Ayudé a coordinar una actividad de voluntariado para familias.`,
  "v4.p": `Participé en actividades de voluntariado comunitario enfocadas en el desarrollo social.`,

  // Contact
  "ct.title": `Conectemos`,
  "ct.email": `Correo`,
  "ct.cv": `Descargar CV (PDF, en español) ↗`,
  "ct.loc": `Ubicación`,
  "ct.country": `Panamá`,
  "f.motto": `Del aprendizaje a la excelencia profesional.`,

  // Atributos (alt y aria-label)
  "alt.nav": `Secciones`,
  "alt.menu": `Abrir menú`,
  "alt.stars": `Cinco estrellas`,
  "alt.photo": `Foto de Helena Sanguillen`,
  "alt.c1": `Insignia Microsoft Office Specialist Excel Associate`,
  "alt.c2": `Insignia Microsoft Office Specialist Excel Expert`,
  "alt.c3": `Logo de ETS TOEIC`,
  "alt.w1": `Panel de control de Doppy para clínicas`,
  "alt.w2": `Pantalla de inicio de sesión de Doppy en computadora`,
  "alt.w3": `Pantalla de inicio de sesión de Doppy en celular`,
  "alt.e1": `Presentando Doppy en el escenario de Expo Tech 2026`,
  "alt.e2": `Dos presentadoras en Expo Tech 2026`,
  "alt.e3": `Foto grupal de los participantes de Expo Tech 2026`,
};

const ES_META = "Portafolio profesional de Helena Sanguillen, estudiante de último año del Programa ¡Supérate!";
const ES_TITLE = "Helena Sanguillen | Portafolio";
const langButton = document.getElementById("lang-btn");
const metaDescription = document.querySelector('meta[name="description"]');
const EN_META = metaDescription.content;
const EN_TITLE = document.title;

function setLanguage(lang) {
  const es = lang === "es";
  document.documentElement.lang = lang;

  // Texts
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    el.innerHTML = es && ES[el.dataset.i18n] !== undefined ? ES[el.dataset.i18n] : el.dataset.en;
  });

  // Attributes, written as data-i18n-attr="alt:key" or "aria-label:key"
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attr, key] = pair.split(":");
      const store = "en" + attr.replace(/-/g, "");
      if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || "";
      el.setAttribute(attr, es && ES[key] !== undefined ? ES[key] : el.dataset[store]);
    });
  });

  metaDescription.content = es ? ES_META : EN_META;
  document.title = es ? ES_TITLE : EN_TITLE;
  langButton.textContent = es ? "EN" : "ES";
  const label = es ? "View in English" : "Ver en español";
  langButton.setAttribute("aria-label", label);
  langButton.title = label;

  try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
}

langButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "es" ? "en" : "es");
});

// English is the default; remember the visitor's choice
let savedLang = "en";
try { savedLang = localStorage.getItem("lang") || "en"; } catch (e) { /* ignore */ }
if (savedLang === "es") setLanguage("es");
