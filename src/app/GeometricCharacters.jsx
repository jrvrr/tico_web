export function RedBody() {
  return (
    <g fill="#fd312d">
      <path d="M-150 0A150 150 0 0 1 150 0" fill="none" stroke="#fd312d" strokeWidth="200" />
      <rect x="50" y="-25" width="200" height="50" rx="20" />
      <rect x="-250" y="-25" width="200" height="50" rx="20" />
    </g>
  );
}

export function RedFace() {
  return (
    <g fill="#222">
      <circle cx="23" cy="-220" r="5" />
      <circle cx="90" cy="-220" r="5" />
      <path d="M41 -215Q56 -195 71 -215" fill="none" stroke="#222" strokeWidth="4.5" strokeLinecap="round" />
    </g>
  );
}

export function PinkCharacter({ animated = false }) {
  return (
    <>
      <rect className={animated ? "pink-body-anim" : undefined} x="-120" y="175" width="185" height="205" rx={animated ? 10 : 20} fill="#f990b3" />

      {/* Ojos - escalan un poquito */}
      <g transform={animated ? undefined : "translate(60 -88)"} className={animated ? "pink-eyes-anim" : undefined}>
          <circle cx="-100" cy="340" r="5" fill="#222" />
          <circle cx="-49" cy="340" r="5" fill="#222" />
      </g>

      {/* Boca y Pelo - siguen el movimiento hacia arriba */}
      <g className={animated ? "pink-mouth-anim" : undefined}>
          <circle transform={animated ? undefined : "translate(60 -88)"} cx="-79" cy="355" r="10" stroke="#222" strokeWidth="3.5" fill="none" />
          {/* Pelo extraído de 1.svg (NUEVO DISEÑO) */}
          <g transform={animated ? "translate(-145, 230) scale(0.70)" : "translate(-65, 142) scale(0.65)"} >
              <path fill="#222" stroke="#222" strokeWidth="2.5" strokeLinejoin="round"
                  d="M599.1,408.05a69.63,69.63,0,0,1-15.06.75,59.44,59.44,0,0,1-17.85-3.51c-7.27-2.81-12.85-8.38-17.25-14.69a121.57,121.57,0,0,1-10-18c-3.14-6.72-6.33-14.22-6.57-21.73-.08-2.7.26-5.75,2.2-7.81,2.32-2.47,6-2.71,9.15-2.43a43.27,43.27,0,0,1,13,3.7A82.19,82.19,0,0,1,569,350.91c5.82,3.74,11.71,8.38,15.4,14.31,2.2,3.54,3.38,7.77,1.44,11.71a3.28,3.28,0,0,0-.34.6c-.1.42-.52.08.17.14.52,0,.34.15.07-.25a10.45,10.45,0,0,1-1.25-3.19,23.74,23.74,0,0,1-.79-7.26,26.65,26.65,0,0,1,3.78-12.57c2-3.2,5.26-5.9,9.21-4.49,4.47,1.59,7.63,6.56,9.35,10.72a21.88,21.88,0,0,1,.45,15.39,25.29,25.29,0,0,1-1.69,3.93c-.92,1.7,1.67,3.21,2.59,1.51a27,27,0,0,0,3.31-13.2A26.58,26.58,0,0,0,604.19,352c-3.06-3.62-7.9-6.77-12.79-5-4.41,1.64-7.06,6.05-8.69,10.23A29.18,29.18,0,0,0,581,372.39c.38,2.38,1,5.35,2.61,7.23s3.79.79,4.78-1.17c4.68-9.31-3.26-18.5-10-24.22a80,80,0,0,0-21.85-13.13c-7.1-2.89-19.21-6.77-24.87.79-2.07,2.76-2.51,6.4-2.3,9.76a46.36,46.36,0,0,0,2.73,12.28,129.48,129.48,0,0,0,9.64,20.76c4.44,7.89,9.86,15.71,17.68,20.59a40.52,40.52,0,0,0,13.63,5.06,75.81,75.81,0,0,0,19.42,1.44c2.47-.15,4.94-.44,7.39-.83,1.9-.31,1.09-3.2-.8-2.9Z"
                  transform="translate(-529.36 -337.49)" />
          </g>
      </g>
    </>
  );
}

export function BlueCharacter({ compactCap = false }) {
  return (
    <>
      <circle cx="0" cy="0" r="40" fill="#009ce0" />
      <g transform={compactCap ? "translate(-62 -51) scale(1.4)" : "translate(-85, -58) scale(1.8, 1.8)"}>
          <g transform="translate(-570.83, -191.84)">
              {/* Visera - Ajustable con translate */}
              <g transform="translate(0, 0)">
                  <line x1="569" y1="217" x2="640" y2="217" stroke="#222" strokeWidth="1.8" strokeLinecap="round" />
              </g>
              {/* Corona (Crown) - Ajustable con translate */}
              <g transform="translate(1, 0)">
                  <path d="M594.3,217 L594.3,206 A 22.7,12 0 0 1 639.7,206 L639.7,217" fill="none" stroke="#222" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              {/* Botón superior - Ajustable con translate */}
              <g transform="translate(0, -2)">
                  <circle cx="619" cy="194.5" r="1.5" stroke="#222" strokeWidth="1.4" fill="none" />
              </g>
          </g>
      </g>
      <circle cx="-30" cy="5" r="4" fill="#222" />
      <circle cx="6" cy="5" r="4" fill="#222" />
      <ellipse cx="-12" cy="8" rx="10" ry="4" stroke="#222" strokeWidth="3" fill="none" />
    </>
  );
}

export function GreenCharacter({ animated = false }) {
  return (
    <>
      <rect x="186" y="145" width="350" height="235" rx="24" fill="#99bc3d" />
      <g transform="translate(65, 0)">
          {[272, 288, 304, 320, 336, 352].map((cx, i) => (
              <line
                  key={i}
                  className={animated ? `green-hair-strand green-hair-${i + 1}` : undefined}
                  x1={cx} y1="162" x2={cx} y2="130"
                  stroke="#222" strokeWidth="4" strokeLinecap="round"
              />
          ))}
      </g>
      <circle className={animated ? "green-eye-left" : undefined} cx="352" cy="218" r="5" fill="#222" />
      <circle className={animated ? "green-eye-right" : undefined} cx="412" cy="218" r="5" fill="#222" />
      <g transform="translate(382, 225)">
          <path d="M -15 0 Q 0 15 15 0" stroke="#222" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

export function YellowCharacter({ animated = false }) {
  return (
    <>
      <path d="M315 214 L426 298 L386 416 L244 416 L204 298 Z" fill="#324fa0" stroke="#324fa0" strokeWidth="20" strokeLinejoin="round" transform="translate(-15, 0)" />
      <path d="M315 214 L426 298 L386 416 L244 416 L204 298 Z" fill="#ffc605" stroke="#ffc605" strokeWidth="20" strokeLinejoin="round" />

      {/* Rostro Animado (Ojos, Boca, Pelo) */}
      <g className={animated ? "poli-anim" : undefined} style={{ transformOrigin: '315px 300px' }}>
          {/* Ojos */}
          <circle cx="285" cy="300" r="6" fill="#222" />
          <circle cx="345" cy="300" r="6" fill="#222" />

          {/* Boca */}
          <path className={animated ? "poli-mouth-anim" : undefined}
              d="M 300 305 Q 315 315 330 305"
              stroke="#222" strokeWidth="5" fill="none" strokeLinecap="round" />

          {/* Pelo */}
          <g transform="translate(295, 215) scale(1.6)">
              <path strokeWidth="3" fill="#222" d="M3.0,14.55 a13.78,13.78,0,0,1,2.07-6.3,10.79,10.79,0,0,1,3.8-3.46c.82-.46,2.7-1.61,3.69-1.08-.08,0,.07.14.13.48a6.33,6.33,0,0,1,0,1.22,16.24,16.24,0,0,1-.88,3.49,24.75,24.75,0,0,1-1.27,3c-.19.38-.4.75-.61,1.12-.05.08-.1.16-.16.24s-.09.14,0,0l-.12.13a1.25,1.25,0,0,1,.84-.32l1.06.44c.55.54.28.91.32.14,0-.25,0-.51.08-.77,0,.15.1-.45.15-.61a5.42,5.42,0,0,1,1-1.71,15,15,0,0,1,4.15-3.35,30.65,30.65,0,0,1,11.1-4,8.9,8.9,0,0,1,3.69.06c.12,0,.28.19.23.12.16.25-.06-.25,0-.13,0,.36,0,.05,0,0a.71.71,0,0,1,0,.29c-.08.33.13-.4,0,.07,0,.19-.34,1-.19.66a15.45,15.45,0,0,1-1.73,2.86c-3.35,4.59-7.7,8.54-11.85,12.38-1.42,1.32.7,3.43,2.12,2.12A115.51,115.51,0,0,0,31.19,10.83a19.54,19.54,0,0,0,3.76-5.84,3.51,3.51,0,0,0-.58-3.69c-1.82-1.82-5.27-1.25-7.51-.84a34.71,34.71,0,0,0-10.34,3.72c-2.82,1.55-5.88,3.69-7.11,6.79-.49,1.23-1.05,3.6,0,4.65,1.26,1.26,2.53-.12,3.17-1.18a20.28,20.28,0,0,0,3.12-9.64c0-1.8-.72-3.62-2.65-4-2.41-.53-5.19,1-7.07,2.35a15.25,15.25,0,0,0-6,11.47c-.14,1.93,2.86,1.92,3,0Z" />
          </g>
      </g>
    </>
  );
}
