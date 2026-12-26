"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sileo, Toaster } from "sileo";
import "sileo/styles.css";
import styles from "./page.module.css";

type Field = "name" | "email" | "interest" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const initialValues: Values = {
  name: "",
  email: "",
  interest: "",
  message: "",
};

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const interest = values.interest.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Escribe tu nombre completo.";
  else if (name.length < 3 || name.length > 100 || name.split(/\s+/).length < 2)
    errors.name = "Escribe nombre y apellido (entre 3 y 100 caracteres).";
  else if (!/^[\p{L}\p{M}'’. \-]+$/u.test(name))
    errors.name = "Usa solo letras y signos propios de un nombre.";

  if (!email) errors.email = "Escribe tu correo de contacto.";
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Escribe un correo válido, por ejemplo nombre@dominio.com.";

  if (!interest) errors.interest = "Escribe tu área de interés.";
  else if (interest.length < 3 || interest.length > 120)
    errors.interest = "Escribe entre 3 y 120 caracteres.";

  if (!message) errors.message = "Escribe un mensaje.";
  else if (message.length < 10 || message.length > 1000)
    errors.message = "Escribe entre 10 y 1000 caracteres.";

  return errors;
}
function validateField(field: Field, value: string) {
  return validate({ ...initialValues, [field]: value })[field];
}

const tdoFigureRows = [
  [
    {
      shape: "flower",
      info: {
        title: "No es un episodio",
        text: "Se considera un patrón persistente, no un desacuerdo aislado.",
      },
    },
    { shape: "circle", info: null },
    {
      shape: "arch",
      info: {
        title: "Duración",
        text: "Los criterios consideran al menos seis meses de conducta persistente.",
      },
    },
    { shape: "square", info: null },
    {
      shape: "flower",
      info: {
        title: "Contexto",
        text: "Familia y escuela aportan observaciones de distintas situaciones.",
      },
    },
  ],
  [
    { shape: "arch", info: null },
    {
      shape: "square",
      info: {
        title: "Señales parecidas",
        text: "Ansiedad, depresión, TDAH o dificultades de aprendizaje pueden parecerse.",
      },
    },
    { shape: "circle", info: null },
    {
      shape: "arch",
      info: {
        title: "Causas",
        text: "Influyen distintos factores; no existe una causa única conocida.",
      },
    },
  ],
  [
    { shape: "flower", info: null },
    {
      shape: "circle",
      info: {
        title: "Apoyo",
        text: "Puede incluir orientación familiar y estrategias conductuales.",
      },
    },
    { shape: "square", info: null },
  ],
] as const;

const shapePaths = {
  flower:
    "M50 0 A25 25 0 0 1 75 25 A25 25 0 0 1 75 75 A25 25 0 0 1 50 100 A25 25 0 0 1 25 75 A25 25 0 0 1 25 25 A25 25 0 0 1 50 0 Z",
  arch:
    "M25 0 C11.2 0 0 11.2 0 25 V90 A10 10 0 0 0 20 90 A10 10 0 0 0 40 90 A10 10 0 0 0 60 90 A10 10 0 0 0 80 90 A10 10 0 0 0 100 90 V25 C100 11.2 88.8 0 75 0 Z",
  capsuleCross:
    "M25 0 H75 C80.5 0 85 4.5 85 10 V15 H90 C95.5 15 100 19.5 100 25 V75 C100 80.5 95.5 85 90 85 H85 V90 C85 95.5 80.5 100 75 100 H25 C19.5 100 15 95.5 15 90 V85 H10 C4.5 85 0 80.5 0 75 V25 C0 19.5 4.5 15 10 15 H15 V10 C15 4.5 19.5 0 25 0 Z",
} as const;

type Shape = (typeof tdoFigureRows)[number][number]["shape"] | "pieza_rosa" | "capsuleCross";
const greenShapes = ["flower", "arch", "pieza_rosa", "capsuleCross"] as const;
const creamArcTexts = ["Jugar", "Descubrir", "Aprender", "Acompañar"] as const;
const creamArcConnectors = ["a", "y"] as const;

const carouselSlides = [
  {
    theme: "posterScallop",
    category: "TICO · DISEÑO 01",
    title: "Jugar también es aprender",
    description: "Un espacio para descubrir, crear y crecer.",
    scene: "scenePlay",
    visualLabel: "Ilustración de un juguete colorido",
  },
  {
    theme: "posterRose",
    category: "TICO · DISEÑO 02",
    title: "Ideas que toman forma",
    description: "Pequeños momentos que abren nuevas posibilidades.",
    scene: "sceneIdeas",
    visualLabel: "Ilustración de formas y plantas",
  },
  {
    theme: "posterYellow",
    category: "TICO · DISEÑO 03",
    title: "Crecer a tu propio ritmo",
    description: "Acompañar cada paso con imaginación y cariño.",
    scene: "sceneGrow",
    visualLabel: "Ilustración de una flor y formas geométricas",
  },
] as const;

function ShapeIcon({ shape }: { shape: Shape }) {
  if (shape === "pieza_rosa") {
    return (
      <Image
        src="/assets/svg/pieza_rosa.svg"
        alt=""
        aria-hidden="true"
        width={192}
        height={174}
      />
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {shape === "circle" ? (
        <circle cx="50" cy="50" r="49" />
      ) : shape === "square" ? (
        <rect x="1" y="1" width="98" height="98" rx="31" />
      ) : (
        <path d={shapePaths[shape]} />
      )}
    </svg>
  );
}

export default function Home() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [validated, setValidated] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [flippedCards, setFlippedCards] = useState({ mission: false, vision: false });
  const [interactedCards, setInteractedCards] = useState({ mission: false, vision: false });
  const creamArcTextRef = useRef<SVGSVGElement>(null);
  const scrollEffectsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const arcText = creamArcTextRef.current;
    if (!arcText) return;

    let frame = 0;
    const updateRotation = () => {
      frame = 0;
      const rotation = (window.scrollY * 0.12) % 360;
      arcText.style.setProperty("--scroll-rotation", `${rotation}deg`);
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateRotation);
    };

    updateRotation();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const main = scrollEffectsRef.current;
    if (!main) return;

    const targets = main.querySelectorAll<HTMLElement>("[data-scroll-effect]");
    const setVisibility = (target: HTMLElement, isVisible: boolean) => {
      target.classList.toggle(styles.scrollEffectVisible, isVisible);

      if (target.dataset.scrollEffect === "impact") {
        target
          .querySelectorAll(`.${styles.impactChart}`)
          .forEach((chart) => chart.classList.toggle(styles.impactChartAnimated, isVisible));
      }

      if (target.dataset.scrollEffect === "mission") {
        target
          .querySelectorAll(`.${styles.missionVisionCircle}`)
          .forEach((circle) => circle.classList.toggle(styles.missionVisionCircleVisible, isVisible));
      }
    };

    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => setVisibility(target, true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisibility(entry.target as HTMLElement, entry.isIntersecting);
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setValidated(false);
  }

  function validateOnBlur(field: Field) {
    const error = validateField(field, values[field]);
    setErrors((current) => ({ ...current, [field]: error }));

    if (error) {
      sileo.warning({
        title: "Revisa este campo",
        description: error,
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    const emailInput = event.currentTarget.elements.namedItem("email") as HTMLInputElement;

    if (!nextErrors.email && emailInput.validity.typeMismatch) {
      nextErrors.email = "Escribe un correo válido, por ejemplo nombre@dominio.com.";
    }

    setErrors(nextErrors);
    setValidated(Object.keys(nextErrors).length === 0);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
  }

  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <div className={styles.site}>
          <Toaster
            position="top-right"
            options={{ duration: 4000, fill: "#fff7e6", roundness: 16 }}
          />

          <header id="inicio" className={styles.hero}>
            <nav className={styles.navigation} aria-label="Navegación principal">
              <a className={styles.navBrand} href="#inicio" aria-label="TICO, ir al inicio">
                TICO
              </a>
              <ul className={styles.navigationLinks}>
                <li><a href="#inicio" aria-current="page">Inicio</a></li>
                <li><a href="#tdo">TDO</a></li>
                <li><a href="#proyecto">Proyecto</a></li>
                <li><a href="#equipo">Equipo</a></li>
              </ul>
            </nav>

            <div className={styles.heroBody}>
              <div className={styles.heroCopy}>
                <p className={styles.heroEyebrow}>Un proyecto de juego y tecnología</p>
                <h1 className={styles.heroTitle}>
                  Jugar, conectar y acompañar.
                </h1>
                <p className={styles.heroSubtitle}>
                  TICO propone un videojuego con asistencia de inteligencia artificial para acompañar a niñas y niños con TDO, junto con sus familias y especialistas.
                </p>
                <div className={styles.heroActions}>
                  <a className={`${styles.heroButton} ${styles.heroButtonPrimary}`} href="#proyecto">
                    Conoce TICO
                  </a>
                  <a className={`${styles.heroButton} ${styles.heroButtonSecondary}`} href="#tdo">
                    ¿Qué es el TDO?
                  </a>
                </div>
              </div>
              <div className={styles.robotScene}>
                <span className={styles.robotHalo} aria-hidden="true" />
                <span className={`${styles.heroAccent} ${styles.heroAccentFlower}`} aria-hidden="true">
                  <Image src="/assets/svg/pieza_rosa.svg" alt="" width={192} height={174} />
                </span>
                <svg
                  className={`${styles.heroAccent} ${styles.heroAccentSpark}`}
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M24 2c2.7 12.2 7.8 17.3 22 22-14.2 4.7-19.3 9.8-22 22C21.3 33.8 16.2 28.7 2 24 16.2 19.3 21.3 14.2 24 2Z" />
                </svg>
                <span className={`${styles.heroAccent} ${styles.heroAccentDot}`} aria-hidden="true" />
                <Image
                  className={styles.robot}
                  src="/assets/png/tico.png"
                  alt="TICO, robot azul con una mano levantada"
                  width={555}
                  height={715}
                  priority
                />
              </div>
            </div>
            <svg
              className={styles.heroWave}
              viewBox="0 0 1440 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M0 0H1440V46C1355 42 1318 32 1240 41 1155 51 1124 72 1014 68 910 64 891 43 789 45 674 48 634 73 520 70 408 67 361 49 268 48 158 47 98 64 0 61Z" />
            </svg>
          </header>

          <main ref={scrollEffectsRef}>
            <section
              id="tdo"
              className={styles.tdo}
              data-scroll-effect="tdo"
              aria-labelledby="tdo-title"
            >
              <h2 id="tdo-title">Conoce el TDO</h2>
              <p>Comprender es el primer paso para acompañar.</p>
              <div className={styles.shapeGrid}>
                {tdoFigureRows.map((row, rowIndex) => (
                  <div className={styles.shapeRow} key={rowIndex}>
                    {row.map((figure, figureIndex) => (
                      <div
                        className={styles.shape}
                        key={`${figure.shape}-${figureIndex}`}
                        data-shape={figure.shape}
                        data-keep-small={rowIndex === 2 && figure.shape === "square" ? "true" : undefined}
                        aria-hidden={!figure.info}
                      >
                        <ShapeIcon shape={figure.shape} />
                        {figure.info && (
                          <div className={styles.shapeInfo}>
                            <h3>{figure.info.title}</h3>
                            <p>{figure.info.text}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <p className={styles.tdoSources}>
                Información general, no diagnóstica. Fuentes: {" "}
                <a href="https://www.cdc.gov/children-mental-health/es/about/problemas-del-comportamiento-o-la-conducta-en-los-ninos.html" target="_blank" rel="noreferrer">CDC</a>
                {" · "}
                <a href="https://www.mayoclinic.org/es/diseases-conditions/oppositional-defiant-disorder/symptoms-causes/syc-20375831" target="_blank" rel="noreferrer">Mayo Clinic</a>.
              </p>
            </section>

            <section
              className={styles.impact}
              data-scroll-effect="impact"
              aria-labelledby="impact-title"
            >
              <h2 id="impact-title" className={styles.impactTitle}>
                El impacto del TDO en México
              </h2>
              <article className={styles.impactItem}>
                <div className={styles.impactCopy}>
                  <h3>¿Cómo puede manifestarse?</h3>
                  <p>
                    De acuerdo con una estimación de prevalencia realizada en 2025,
                    7.7% de los niños, niñas y adolescentes presentan dificultades
                    de comportamiento que podrían indicar TND.
                  </p>
                </div>
                <div className={styles.impactChartWrap}>
                  <svg
                    className={styles.impactChart}
                    viewBox="0 0 360 292"
                    role="img"
                    aria-label="Estimación: comunicación 0.9 por ciento, hacer amigos 3.2 por ciento y control del comportamiento 2.9 por ciento"
                  >
                    <path className={styles.impactChartPlane} d="M20 232 32 224 H352 L340 232Z" />
                    <path className={styles.impactChartPlaneGuide} d="M120 232 132 224 M240 232 252 224" />
                    <path className={styles.impactChartAxis} d="M20 232 H340" />
                    <g className={`${styles.impactBar} ${styles.impactBarGreen}`}>
                      <path className={styles.impactBarSide} d="M86 199 98 191 98 224 86 232Z" />
                      <path className={styles.impactBarTop} d="M34 199 46 191 98 191 86 199Z" />
                      <path className={styles.impactBarFront} d="M34 199H86V232H34Z" />
                    </g>
                    <g className={`${styles.impactBar} ${styles.impactBarPink}`}>
                      <path className={styles.impactBarSide} d="M206 114 218 106 218 224 206 232Z" />
                      <path className={styles.impactBarTop} d="M154 114 166 106 218 106 206 114Z" />
                      <path className={styles.impactBarFront} d="M154 114H206V232H154Z" />
                    </g>
                    <g className={`${styles.impactBar} ${styles.impactBarYellow}`}>
                      <path className={styles.impactBarSide} d="M326 125 338 117 338 224 326 232Z" />
                      <path className={styles.impactBarTop} d="M274 125 286 117 338 117 326 125Z" />
                      <path className={styles.impactBarFront} d="M274 125H326V232H274Z" />
                    </g>
                    <text className={styles.impactChartLabel} x="60" y="254" textAnchor="middle">
                      <tspan x="60">Comunicación</tspan>
                      <tspan x="60" dy="15">0.9%</tspan>
                    </text>
                    <text className={styles.impactChartLabel} x="180" y="254" textAnchor="middle">
                      <tspan x="180">Hacer amigos</tspan>
                      <tspan x="180" dy="15">3.2%</tspan>
                    </text>
                    <text className={styles.impactChartLabel} x="300" y="254" textAnchor="middle">
                      <tspan x="300">Control del</tspan>
                      <tspan x="300" dy="12">comportamiento</tspan>
                      <tspan x="300" dy="12">2.9%</tspan>
                    </text>
                  </svg>
                </div>
              </article>
              <article className={styles.impactItem}>
                <div className={styles.impactCopy}>
                  <h3>Edad vulnerable</h3>
                  <p>
                    La estimación indica una mayor proporción de señales o
                    comportamientos correspondientes al trastorno negativista
                    desafiante en el rango de 5 a 17 años: 8.6%.
                  </p>
                </div>
                <div className={styles.impactChartWrap}>
                  <svg
                    className={styles.impactChart}
                    viewBox="0 0 360 292"
                    role="img"
                    aria-label="Estimaciones por edad: de 5 a 17 años, 8.6 por ciento; de 2 a 17 años, 7.7 por ciento; de 2 a 4 años, 3.7 por ciento"
                  >
                    <path className={styles.impactChartPlane} d="M20 232 32 224 H352 L340 232Z" />
                    <path className={styles.impactChartPlaneGuide} d="M120 232 132 224 M240 232 252 224" />
                    <path className={styles.impactChartAxis} d="M20 232 H340" />
                    <text className={styles.impactAgeValue} x="60" y="72">8.6%</text>
                    <g className={`${styles.impactBar} ${styles.impactBarGreen}`}>
                      <path className={styles.impactBarSide} d="M86 88 98 80 98 224 86 232Z" />
                      <path className={styles.impactBarTop} d="M34 88 46 80 98 80 86 88Z" />
                      <path className={styles.impactBarFront} d="M34 88H86V232H34Z" />
                    </g>
                    <text className={styles.impactAgeValue} x="180" y="97">7.7%</text>
                    <g className={`${styles.impactBar} ${styles.impactBarPink}`}>
                      <path className={styles.impactBarSide} d="M206 113 218 105 218 224 206 232Z" />
                      <path className={styles.impactBarTop} d="M154 113 166 105 218 105 206 113Z" />
                      <path className={styles.impactBarFront} d="M154 113H206V232H154Z" />
                    </g>
                    <text className={styles.impactAgeValue} x="300" y="164">3.7%</text>
                    <g className={`${styles.impactBar} ${styles.impactBarYellow}`}>
                      <path className={styles.impactBarSide} d="M326 180 338 172 338 224 326 232Z" />
                      <path className={styles.impactBarTop} d="M274 180 286 172 338 172 326 180Z" />
                      <path className={styles.impactBarFront} d="M274 180H326V232H274Z" />
                    </g>
                    <text className={styles.impactChartLabel} x="60" y="254" textAnchor="middle">
                      <tspan x="60">5–17 años</tspan>
                    </text>
                    <text className={styles.impactChartLabel} x="180" y="254" textAnchor="middle">
                      <tspan x="180">2–17 años</tspan>
                    </text>
                    <text className={styles.impactChartLabel} x="300" y="254" textAnchor="middle">
                      <tspan x="300">2–4 años</tspan>
                    </text>
                  </svg>
                </div>
              </article>
              <p className={styles.impactNote}>
                Cifras presentadas según la estimación de prevalencia de 2025.
              </p>
            </section>

            <section
              id="proyecto"
              className={styles.introPanel}
              data-scroll-effect="intro"
              aria-labelledby="intro-title"
            >
              <h2 id="intro-title" className={styles.introTitle}>
                Lo que nos mueve
              </h2>
              <div className={styles.greenShapeRow} role="group" aria-label="Lo que nos mueve">
                {greenShapes.map((shape) => (
                  <span className={styles.valueShape} key={shape} data-shape={shape}>
                    <ShapeIcon shape={shape} />
                  </span>
                ))}
              </div>
              <div className={styles.creamPiece}>
                <Image
                  className={styles.creamCenterImage}
                  src="/assets/png/ticoCabeza.png"
                  alt="Tico, acompañante de las experiencias de juego y aprendizaje"
                  width={512}
                  height={512}
                />
                <svg
                  ref={creamArcTextRef}
                  className={styles.creamArcText}
                  viewBox="0 0 1000 1000"
                  role="img"
                  aria-label="Jugar a descubrir, aprender y acompañar alrededor de Tico"
                >
                  <defs>
                    <path id="cream-title-arc-top" d="M224 224 A390 390 0 0 1 776 224" />
                    <path id="cream-title-arc-right" d="M776 224 A390 390 0 0 1 776 776" />
                    <path id="cream-title-arc-bottom" d="M224 776 A390 390 0 0 0 776 776" />
                    <path id="cream-title-arc-left" d="M224 224 A390 390 0 0 0 224 776" />
                    <path id="cream-title-connector-top" d="M581 119 A390 390 0 0 1 881 419" />
                    <path id="cream-title-connector-bottom" d="M139 640 A390 390 0 0 0 351 860" />
                  </defs>
                  <text className={styles.creamArcLabel}>
                    <textPath
                      href="#cream-title-arc-top"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcHeavy}
                    >
                      {creamArcTexts[0]}
                    </textPath>
                    <textPath
                      href="#cream-title-connector-top"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcItalic}
                    >
                      {creamArcConnectors[0]}
                    </textPath>
                    <textPath
                      href="#cream-title-arc-right"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcSerif}
                    >
                      {creamArcTexts[1]}
                    </textPath>
                    <textPath
                      href="#cream-title-arc-bottom"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcHeavy}
                    >
                      {creamArcTexts[2]}
                    </textPath>
                    <textPath
                      href="#cream-title-connector-bottom"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcItalic}
                    >
                      {creamArcConnectors[1]}
                    </textPath>
                    <textPath
                      href="#cream-title-arc-left"
                      startOffset="50%"
                      textAnchor="middle"
                      className={styles.creamArcPink}
                    >
                      {creamArcTexts[3]}
                    </textPath>
                  </text>
                </svg>
                <div className={styles.creamCopy}>
                  <a className={styles.introButton} href="#mission-vision-title">
                    Conoce el proyecto
                  </a>
                </div>
                <div className={styles.carouselPanel} data-scroll-effect="carousel">
                  <div className={styles.carouselHeading}>
                    <h2>Un mundo de ideas</h2>
                    <p>Explora los diseños de Tico</p>
                  </div>
                  <div
                    className={styles.carousel}
                    role="region"
                    aria-roledescription="carrusel"
                    aria-label="Diseños de Tico"
                  >
                    <div className={styles.carouselViewport} aria-live="polite" aria-atomic="true">
                      {carouselSlides.map((slide, index) => {
                      const position =
                        (index - activeSlide + carouselSlides.length) %
                        carouselSlides.length;
                      const positionClass =
                        position === 0
                          ? styles.carouselSlideActive
                          : position === 1
                            ? styles.carouselSlideNext
                            : styles.carouselSlidePrevious;

                      return (
                        <article
                          key={slide.title}
                          className={`${styles.carouselSlide} ${positionClass}`}
                          aria-hidden={position !== 0}
                          aria-roledescription="diapositiva"
                          aria-label={`${index + 1} de ${carouselSlides.length}: ${slide.title}`}
                        >
                          <div className={`${styles.artwork} ${styles[slide.theme]}`}>
                            <div className={styles.posterSide}>
                              <span className={styles.posterFlower} aria-hidden="true">✿</span>
                              <span className={styles.posterCategory}>{slide.category}</span>
                              <span className={styles.posterNumber}>0{index + 1}</span>
                            </div>
                            <div className={styles.posterCopy}>
                              <span>DESCUBRE CON TICO</span>
                              <h3>{slide.title}</h3>
                              <p>{slide.description}</p>
                            </div>
                            <div
                              className={`${styles.posterScene} ${styles[slide.scene]}`}
                              role="img"
                              aria-label={slide.visualLabel}
                            >
                              <span className={styles.sceneSun} />
                              <span className={styles.sceneHill} />
                              <span className={styles.scenePlant} />
                              <span className={styles.sceneToy}>
                                <i />
                                <i />
                                <i />
                              </span>
                              <span className={styles.sceneFlower}>✿</span>
                            </div>
                          </div>
                        </article>
                      );
                      })}
                    </div>
                    <div className={styles.carouselControls}>
                      <button
                        className={styles.carouselArrow}
                        type="button"
                        onClick={() => setActiveSlide((current) => (current - 1 + carouselSlides.length) % carouselSlides.length)}
                        aria-label="Ver diseño anterior"
                      >
                        <span aria-hidden="true">←</span>
                      </button>
                      <div className={styles.carouselIndicators} role="group" aria-label="Elegir diseño">
                        {carouselSlides.map((slide, index) => (
                          <button
                            key={slide.title}
                            type="button"
                            className={`${styles.carouselIndicator} ${
                              activeSlide === index ? styles.carouselIndicatorActive : ""
                            }`}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Mostrar diseño ${index + 1}: ${slide.title}`}
                            aria-pressed={activeSlide === index}
                          />
                        ))}
                      </div>
                      <button
                        className={styles.carouselArrow}
                        type="button"
                        onClick={() => setActiveSlide((current) => (current + 1) % carouselSlides.length)}
                        aria-label="Ver diseño siguiente"
                      >
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              className={styles.missionVision}
              data-scroll-effect="mission"
              aria-labelledby="mission-vision-title"
            >
              <h2 id="mission-vision-title">Misión y visión</h2>
              <div className={styles.missionVisionCircles}>
                <button
                  type="button"
                  className={`${styles.missionVisionCircle} ${styles.missionCircle} ${
                    interactedCards.mission ? styles.missionVisionCircleInteracted : ""
                  }`}
                  aria-label={flippedCards.mission ? "Volver a mostrar Misión" : "Descubrir la Misión"}
                  aria-pressed={flippedCards.mission}
                  onClick={() => {
                    setInteractedCards((current) => ({ ...current, mission: true }));
                    setFlippedCards((current) => ({ ...current, mission: !current.mission }))
                  }}
                >
                  <span
                    className={`${styles.missionVisionCard} ${
                      flippedCards.mission ? styles.missionVisionCardFlipped : ""
                    }`}
                  >
                    <span className={`${styles.missionVisionFace} ${styles.missionVisionFront}`} aria-hidden={flippedCards.mission}>
                      <svg className={styles.missionVisionOutline} viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="45" />
                      </svg>
                      <span className={styles.missionVisionLabel}>Misión</span>
                    </span>
                    <span className={`${styles.missionVisionFace} ${styles.missionVisionBack}`} aria-hidden={!flippedCards.mission}>
                      <span>
                        Acompañar el desarrollo de niñas y niños mediante el juego, la creatividad y experiencias accesibles.
                      </span>
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`${styles.missionVisionCircle} ${styles.visionCircle} ${
                    interactedCards.vision ? styles.missionVisionCircleInteracted : ""
                  }`}
                  aria-label={flippedCards.vision ? "Volver a mostrar Visión" : "Descubrir la Visión"}
                  aria-pressed={flippedCards.vision}
                  onClick={() => {
                    setInteractedCards((current) => ({ ...current, vision: true }));
                    setFlippedCards((current) => ({ ...current, vision: !current.vision }))
                  }}
                >
                  <span
                    className={`${styles.missionVisionCard} ${
                      flippedCards.vision ? styles.missionVisionCardFlipped : ""
                    }`}
                  >
                    <span className={`${styles.missionVisionFace} ${styles.missionVisionFront}`} aria-hidden={flippedCards.vision}>
                      <svg className={styles.missionVisionOutline} viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="45" />
                      </svg>
                      <span className={styles.missionVisionLabel}>Visión</span>
                    </span>
                    <span className={`${styles.missionVisionFace} ${styles.missionVisionBack}`} aria-hidden={!flippedCards.vision}>
                      <span>
                        Ser un referente en experiencias inclusivas que potencien el aprendizaje y bienestar de cada niña y niño.
                      </span>
                    </span>
                  </span>
                </button>
              </div>
            </section>

            <section
              id="alianzas"
              className={styles.upper}
              data-scroll-effect="project"
              aria-labelledby="page-title"
            >
              <h2 id="page-title" className={styles.title}>
                Alianzas que transforman
              </h2>

              <div className={styles.content}>
                <div className={styles.flower}>
                  <svg className={styles.flowerShape} viewBox="0 0 296 296" aria-hidden="true">
                    <rect x="37" y="37" width="222" height="222" />
                    {[37, 111, 185, 259].map((x) => (
                      <g key={x}>
                        <circle cx={x} cy="37" r="37" />
                        <circle cx={x} cy="259" r="37" />
                      </g>
                    ))}
                    {[111, 185].map((y) => (
                      <g key={y}>
                        <circle cx="37" cy={y} r="37" />
                        <circle cx="259" cy={y} r="37" />
                      </g>
                    ))}
                  </svg>
                  <div className={styles.flowerCopy}>
                    <p>
                      Buscamos conectar con mentes y organizaciones que compartan
                      nuestro deseo de mejorar la salud mental infantil.
                    </p>
                    <p>
                      Si nuestra visión resuena contigo, exploremos cómo podemos
                      colaborar.
                    </p>
                  </div>
                </div>

                <form
                  id="equipo"
                  className={styles.paper}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="form-title"
                >
                  <h3 id="form-title" className={styles.formTitle}>
                    Formulario
                  </h3>

                  <div className={styles.field}>
                    <label htmlFor="name">Nombre completo</label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      minLength={3}
                      maxLength={100}
                      value={values.name}
                      onChange={(event) => update("name", event.target.value)}
                      onBlur={() => validateOnBlur("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <span id="name-error" className={styles.error}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="email">Correo de contacto</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={values.email}
                      onChange={(event) => update("email", event.target.value)}
                      onBlur={() => validateOnBlur("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                    />
                    {errors.email && (
                      <span id="email-error" className={styles.error}>
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="interest">Área de interés</label>
                    <input
                      id="interest"
                      name="interest"
                      required
                      minLength={3}
                      maxLength={120}
                      value={values.interest}
                      onChange={(event) => update("interest", event.target.value)}
                      onBlur={() => validateOnBlur("interest")}
                      aria-invalid={Boolean(errors.interest)}
                      aria-describedby={errors.interest ? "interest-error" : undefined}
                    />
                    {errors.interest && (
                      <span id="interest-error" className={styles.error}>
                        {errors.interest}
                      </span>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="message">Mensaje</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={1000}
                      rows={2}
                      value={values.message}
                      onChange={(event) => update("message", event.target.value)}
                      onBlur={() => validateOnBlur("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <span id="message-error" className={styles.error}>
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button className={styles.submit} type="submit">
                    Enviar
                  </button>
                  {validated && (
                    <p className={styles.status} role="status">
                      Datos válidos. El formulario está listo para conectar el envío.
                    </p>
                  )}
                </form>
              </div>
            </section>
          </main>

          <footer className={styles.footer} aria-label="Pie de página">
            <svg
              className={styles.footerBubbles}
              viewBox="0 0 1600 450"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <radialGradient id="footerBubbleGradient" cx="32%" cy="27%" r="78%">
                  <stop offset="0%" stopColor="#e4f6ff" />
                  <stop offset="18%" stopColor="#a8daf6" />
                  <stop offset="58%" stopColor="#69a8dd" />
                  <stop offset="100%" stopColor="#275b91" />
                </radialGradient>
                <pattern id="footerBubbleDots" width="8" height="8" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.7" fill="#eaf6ff" opacity="0.5" />
                </pattern>
                <filter id="footerBubbleGoo" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
                  <feColorMatrix
                    in="blur"
                    mode="matrix"
                    values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10"
                    result="goo"
                  />
                  <feBlend in="SourceGraphic" in2="goo" />
                </filter>
                <symbol id="footerBubbleSphere" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="96" fill="url(#footerBubbleGradient)" />
                  <circle cx="100" cy="100" r="96" fill="url(#footerBubbleDots)" opacity="0.35" />
                  <ellipse cx="56" cy="55" rx="14" ry="25" transform="rotate(24 56 55)" fill="white" opacity="0.72" />
                  <ellipse cx="86" cy="43" rx="7" ry="11" fill="white" opacity="0.86" />
                  <ellipse cx="47" cy="78" rx="5" ry="9" fill="white" opacity="0.42" />
                </symbol>
              </defs>

              <g className={styles.footerBubbleCloud} filter="url(#footerBubbleGoo)">
                <g className={styles.footerBubbleDriftA}>
                  <use href="#footerBubbleSphere" x="540" y="216" width="140" height="140" />
                </g>
                <g className={styles.footerBubbleDriftB}>
                  <use href="#footerBubbleSphere" x="620" y="204" width="120" height="120" />
                </g>
                <g className={styles.footerBubbleDriftC}>
                  <use href="#footerBubbleSphere" x="700" y="238" width="96" height="96" />
                </g>
                <g className={styles.footerBubbleDriftA}>
                  <use href="#footerBubbleSphere" x="775" y="287" width="70" height="70" />
                </g>
                <g className={styles.footerBubbleDriftB}>
                  <use href="#footerBubbleSphere" x="1157" y="122" width="116" height="116" />
                </g>
                <g className={styles.footerBubbleDriftC}>
                  <use href="#footerBubbleSphere" x="1228" y="152" width="104" height="104" />
                </g>
                <g className={styles.footerBubbleDriftA}>
                  <use href="#footerBubbleSphere" x="1300" y="139" width="80" height="80" />
                </g>
                <g className={styles.footerBubbleDriftB}>
                  <use href="#footerBubbleSphere" x="983" y="298" width="64" height="64" />
                </g>
                <g className={styles.footerBubbleDriftC}>
                  <use href="#footerBubbleSphere" x="1474" y="274" width="52" height="52" />
                </g>
                <g className={styles.footerBubbleDriftA}>
                  <use href="#footerBubbleSphere" x="441" y="186" width="48" height="48" />
                </g>
              </g>
            </svg>

            <div className={styles.footerTop}>
              <p className={styles.footerContactIntro}>¿Tienes una pregunta o quieres colaborar?</p>
              <a className={styles.footerEmail} href="mailto:soytico.support@gmail.com">
                soytico.support@gmail.com
              </a>
            </div>

            <div className={styles.footerBrandRow}>
              <a className={styles.footerWordmark} href="#inicio" aria-label="Tico, ir al inicio">
                Tico<span aria-hidden="true">.</span>
              </a>
              <nav className={styles.footerNavigation} aria-label="Enlaces del pie de página">
                <ul className={styles.footerLinks}>
                  <li><a href="#inicio">Inicio</a></li>
                  <li><a href="#tdo">TDO</a></li>
                  <li><a href="#proyecto">Proyecto</a></li>
                  <li><a href="#equipo">Equipo</a></li>
                </ul>
              </nav>
            </div>

            <div className={styles.footerBottom}>
              <p className={styles.footerCredit}>Tico · Bienestar emocional y desarrollo infantil</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
