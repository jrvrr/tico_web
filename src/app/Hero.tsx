import { BlueCharacter, GreenCharacter, PinkCharacter, RedBody, RedFace, YellowCharacter } from "./GeometricCharacters";
import styles from "./Hero.module.css";

function HeroIllustration() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <svg className={styles.red} viewBox="-355 -270 710 310" focusable="false">
        <g transform="translate(-196 -147)" className={styles.linework}>
          <g className={styles.leftHand}>
            <path d="M0 0Q-49 -18 -57 -78M-57 -78C-71 -80 -82 -96 -74 -103Q-67 -109 -60 -97C-61 -118 -45 -117 -45 -103Q-45 -90 -57 -78Z" />
          </g>
        </g>
        <g transform="translate(164 -174)" className={styles.linework}>
          <g className={styles.rightHand}>
            <path d="M0 0Q56 -8 72 -68M72 -68C60 -80 59 -99 69 -100Q77 -101 79 -87C94 -104 106 -89 95 -79Q87 -71 72 -68Z" />
          </g>
        </g>
        <RedBody />
        <g transform="translate(-56 59)">
          <RedFace />
        </g>
      </svg>
      <svg className={styles.pink} viewBox="0 0 355 360" focusable="false">
        <g className={styles.linework}>
          <path d="M156 261Q150 289 128 291L119 278 M213 250Q219 272 236 280L248 268" />
          <path d="M238 179Q264 253 307 247" />
          <path d="M306 248C295 238 302 223 311 231C317 218 330 231 321 239Q315 246 306 248Z" />
        </g>
        <g transform="translate(74 84) rotate(-8) scale(.98) translate(120 -175)">
          <PinkCharacter />
        </g>
        <g className={styles.linework}>
          <g className={styles.greeting}>
            <path d="M106 173Q69 178 38 140 M38 140C28 139 13 126 18 119Q24 111 31 121C27 104 42 103 44 116Q47 129 38 140Z" />
          </g>
        </g>
      </svg>
      <svg className={styles.yellow} viewBox="0 0 340 265" focusable="false">
        <g className={styles.linework}>
          <path d="M104 170Q61 189 25 151 M226 113Q281 91 293 45" />
          <path d="M25 151C8 150 6 137 13 133Q20 129 24 138C27 124 44 135 25 151Z" />
          <circle cx="294" cy="43" r="6" fill="#222" />
        </g>
        <g transform="translate(168 130) rotate(-8) scale(.96) translate(-315 -300)">
          <YellowCharacter />
        </g>
      </svg>
      <svg className={styles.blue} viewBox="0 0 236 207" focusable="false">
        <g className={styles.linework}>
          <path d="M87 115Q56 135 17 110 M159 98Q191 94 213 69 M117 142L131 174L140 156 M147 136L166 157L180 146" />
          <circle cx="16" cy="109" r="6" fill="#222" />
          <circle cx="215" cy="66" r="8" />
          <path d="M47 156Q28 166 20 188 M52 171Q37 182 34 198" strokeWidth="4" />
        </g>
        <g transform="translate(122 98) rotate(-9) scale(1.37)">
          <BlueCharacter compactCap />
        </g>
      </svg>
      <svg className={styles.green} viewBox="0 0 560 298" focusable="false">
        <g className={styles.linework}>
          <path d="M125 228Q65 223 31 180 M31 180C14 177 1 166 7 158Q14 149 25 160C29 136 52 148 31 180Z" />
        </g>
        <g transform="translate(72 97) rotate(-6) scale(1.15) translate(-186 -145)">
          <GreenCharacter />
        </g>
        <g className={styles.linework}>
          <path d="M441 167Q497 140 517 79 M517 79C507 67 499 45 510 40Q521 36 525 54C543 33 558 54 537 70Q524 79 517 79Z" />
        </g>
      </svg>
      <svg className={styles.wave} viewBox="0 0 1440 125" preserveAspectRatio="none" focusable="false">
        <path d="M0 12C136 39 214 115 333 107S662 40 830 64C924 77 922 123 999 111C1171 94 1298 20 1440 5V125H0Z" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <header className={styles.hero} id="inicio">
      <nav className={styles.nav} aria-label="Navegación principal">
        <a className={styles.brand} href="#inicio" aria-label="TICO, ir al inicio">TICO</a>
        <ul className={styles.links}>
          <li><a href="#inicio" aria-current="page">Inicio</a></li>
          <li><a href="#tdo">TDO</a></li>
          <li><a href="#proyecto">Proyecto</a></li>
          <li><a href="#equipo">Equipo</a></li>
        </ul>
        <a className={styles.pill} href="#alianzas">Conócenos</a>
      </nav>
      <div className={styles.copy}>
        <h1><span>Jugar, conectar</span>{" "}<span>y crecer juntos.</span></h1>
        <p>Un proyecto de videojuego con IA para acompañar a niñas y niños con TDO, sus familias y especialistas.</p>
        <div className={styles.actions}>
          <a className={styles.pill} href="#proyecto">Conoce el proyecto</a>
          <a className={styles.secondary} href="#tdo">¿Qué es el TDO?</a>
        </div>
      </div>
      <HeroIllustration />
    </header>
  );
}
