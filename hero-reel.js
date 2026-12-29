// ============================================================
// GIANLUCA GALLERANI — FULL-SCREEN EDITORIAL & SIN FILTRO REELS
// Typography: Inter Tight + Instrument Serif
// ============================================================

const BASE_AXIS_Y = 0.56;
const NEW_AXIS_Y = 0.26;

const ROCKET_X0 = 0.10;
const ROCKET_Y0 = 0.88;
const ROCKET_X1 = 0.90;
const ROCKET_Y1 = -0.78;
const ROCKET_WIDE_ZOOM = 0.40;
const ROCKET_WIDE_CAM_X = 0.50;
const ROCKET_WIDE_CAM_Y = 0.05;

const EDITORIAL_STAGES = [
  {
    id: 0,
    duration: 2.15,
    xStart: 0.08,
    xEnd: 0.18,
    yNorm: BASE_AXIS_Y,
    isLight: false,
    bg: [10, 10, 10],
    ink: [255, 255, 255],
    muted: [155, 155, 166],
    accent: [159, 122, 234],
    flame: [217, 56, 30],
    es: {
      short: "01 Fundador",
      tag: "01 / ORIGEN",
      sansTitle: "FUNDACIÓN",
      serifTitle: "el origen.",
      sub: "Color original · El barquito parte sobre el eje"
    },
    en: {
      short: "01 Founder",
      tag: "01 / ORIGIN",
      sansTitle: "FOUNDING",
      serifTitle: "the origin.",
      sub: "Original color · The boat sets sail on the axis"
    }
  },
  {
    id: 1,
    duration: 1.92,
    xStart: 0.18,
    xEnd: 0.28,
    yNorm: 0.75,
    isLight: true,
    bg: [246, 245, 241],
    ink: [10, 10, 10],
    muted: [90, 90, 100],
    accent: [109, 40, 217],
    flame: [217, 56, 30],
    es: {
      short: "02 Agencia 1",
      tag: "02 / AGENCIA 01",
      sansTitle: "PRIMERA",
      serifTitle: "agencia.",
      sub: "Desvío hacia abajo · Cambia el color"
    },
    en: {
      short: "02 Agency 1",
      tag: "02 / AGENCY 01",
      sansTitle: "FIRST",
      serifTitle: "agency.",
      sub: "Drops below axis · Brand color shifts"
    }
  },
  {
    id: 2,
    duration: 1.85,
    xStart: 0.28,
    xEnd: 0.375,
    yNorm: 0.41,
    isLight: false,
    bg: [22, 46, 41],
    ink: [246, 245, 241],
    muted: [164, 186, 180],
    accent: [212, 232, 224],
    flame: [217, 56, 30],
    es: {
      short: "03 Agencia 2",
      tag: "03 / AGENCIA 02",
      sansTitle: "SEGUNDA",
      serifTitle: "agencia.",
      sub: "Salto sobre el eje · Nuevo giro externo"
    },
    en: {
      short: "03 Agency 2",
      tag: "03 / AGENCY 02",
      sansTitle: "SECOND",
      serifTitle: "agency.",
      sub: "Jumps above axis · Another outside turn"
    }
  },
  {
    id: 3,
    duration: 1.85,
    xStart: 0.375,
    xEnd: 0.47,
    yNorm: 0.77,
    isLight: false,
    bg: [201, 45, 20],
    ink: [246, 238, 223],
    muted: [246, 238, 223],
    accent: [28, 17, 13],
    flame: [28, 17, 13],
    es: {
      short: "04 Agencia 3",
      tag: "04 / AGENCIA 03",
      sansTitle: "TERCERA",
      serifTitle: "agencia.",
      sub: "Caída brusca · Pérdida de identidad"
    },
    en: {
      short: "04 Agency 3",
      tag: "04 / AGENCY 03",
      sansTitle: "THIRD",
      serifTitle: "agency.",
      sub: "Sharp drop · Identity drifts further"
    }
  },
  {
    id: 4,
    duration: 2.00,
    xStart: 0.47,
    xEnd: 0.57,
    yNorm: 0.66,
    isLight: false,
    bg: [38, 38, 44],
    ink: [236, 236, 240],
    muted: [148, 148, 160],
    accent: [160, 160, 172],
    flame: [217, 56, 30],
    es: {
      short: "05 Interno sin él",
      tag: "05 / EQUIPO INTERNO",
      sansTitle: "INTERNO",
      serifTitle: "sin fundador.",
      sub: "Por debajo del eje · Sin el pulso original"
    },
    en: {
      short: "05 In-house (solo)",
      tag: "05 / IN-HOUSE TEAM",
      sansTitle: "IN-HOUSE",
      serifTitle: "without founder.",
      sub: "Below the axis · Missing the original pulse"
    }
  },
  {
    id: 5,
    duration: 2.15,
    xStart: 0.57,
    xEnd: 0.675,
    yNorm: 0.47,
    isLight: false,
    bg: [10, 10, 10],
    ink: [255, 255, 255],
    muted: [155, 155, 166],
    accent: [159, 122, 234],
    flame: [217, 56, 30],
    es: {
      short: "06 Interno + él",
      tag: "06 / CON EL FUNDADOR",
      sansTitle: "INTERNO",
      serifTitle: "con él.",
      sub: "Sube sobre el eje · Vuelve el color original"
    },
    en: {
      short: "06 In-house + founder",
      tag: "06 / WITH FOUNDER",
      sansTitle: "IN-HOUSE",
      serifTitle: "with founder.",
      sub: "Rises above axis · Original color returns"
    }
  },
  {
    id: 6,
    duration: 1.92,
    xStart: 0.675,
    xEnd: 0.77,
    yNorm: 0.78,
    isLight: true,
    bg: [236, 224, 204],
    ink: [28, 17, 13],
    muted: [110, 70, 58],
    accent: [201, 45, 20],
    flame: [217, 56, 30],
    es: {
      short: "07 Otra agencia",
      tag: "07 / NUEVA AGENCIA",
      sansTitle: "OTRA VEZ",
      serifTitle: "agencia.",
      sub: "Nuevo desvío hacia abajo · Cambia el color"
    },
    en: {
      short: "07 New agency",
      tag: "07 / NEW AGENCY",
      sansTitle: "BACK TO",
      serifTitle: "an agency.",
      sub: "Another drop · Brand color fractures again"
    }
  },
  {
    id: 7,
    duration: 3.38,
    xStart: 0.77,
    xEnd: 0.92,
    yNorm: NEW_AXIS_Y,
    isLight: false,
    bg: [10, 10, 10],
    ink: [255, 255, 255],
    muted: [155, 155, 166],
    accent: [159, 122, 234],
    flame: [217, 56, 30],
    es: {
      short: "08 Conmigo",
      tag: "08 / DIRECCIÓN CREATIVA",
      sansTitle: "EL SALTO",
      serifTitle: "conmigo.",
      sub: "Color original · El eje sube y se ve todo el viaje"
    },
    en: {
      short: "08 With me",
      tag: "08 / CREATIVE DIRECTION",
      sansTitle: "THE LEAP",
      serifTitle: "with me.",
      sub: "Original color · The axis rises with the full arc"
    }
  }
];

const UNFILTERED_PHASES = [
  {
    id: 0,
    duration: 2.15,
    bg: [201, 45, 20],
    ink: [246, 238, 223],
    muted: [246, 238, 223],
    accent: [28, 17, 13],
    thrusterCore: [255, 245, 225],
    thrusterOuter: [28, 17, 13],
    es: {
      short: "01 Ignición",
      tag: "01 / IGNICIÓN",
      sansTitle: "SIN FILTRO",
      serifTitle: "ignición.",
      sub: "Sin agencias ni vueltas · Propulsor encendido"
    },
    en: {
      short: "01 Ignition",
      tag: "01 / IGNITION",
      sansTitle: "UNFILTERED",
      serifTitle: "ignition.",
      sub: "Zero agency detours · Thruster engaged"
    }
  },
  {
    id: 1,
    duration: 2.31,
    bg: [72, 16, 18],
    ink: [246, 238, 223],
    muted: [224, 188, 176],
    accent: [255, 90, 47],
    thrusterCore: [255, 246, 220],
    thrusterOuter: [255, 90, 47],
    es: {
      short: "02 Fuera de eje",
      tag: "02 / FUERA DE EJE",
      sansTitle: "AFUERA",
      serifTitle: "de los ejes.",
      sub: "Línea recta ascendente · Rompiendo cualquier techo"
    },
    en: {
      short: "02 Off the charts",
      tag: "02 / OFF THE CHARTS",
      sansTitle: "BREAKING",
      serifTitle: "every axis.",
      sub: "Straight-line ascent · No ceiling left intact"
    }
  },
  {
    id: 2,
    duration: 2.62,
    bg: [12, 12, 24],
    ink: [255, 255, 255],
    muted: [176, 178, 202],
    accent: [255, 90, 47],
    thrusterCore: [255, 248, 232],
    thrusterOuter: [255, 90, 47],
    es: {
      short: "03 Estratosfera",
      tag: "03 / ESTRATOSFERA",
      sansTitle: "RUMBO A",
      serifTitle: "la estratosfera.",
      sub: "Velocidad de escape · Sin fricción ni plan B"
    },
    en: {
      short: "03 Stratosphere",
      tag: "03 / STRATOSPHERE",
      sansTitle: "INTO THE",
      serifTitle: "stratosphere.",
      sub: "Escape velocity · Zero friction, zero Plan B"
    }
  },
  {
    id: 3,
    duration: 3.38,
    bg: [5, 5, 10],
    ink: [255, 255, 255],
    muted: [164, 164, 186],
    accent: [255, 90, 47],
    thrusterCore: [255, 250, 238],
    thrusterOuter: [255, 90, 47],
    es: {
      short: "04 La galaxia",
      tag: "04 / LA GALAXIA",
      sansTitle: "DIRECTO A",
      serifTitle: "la galaxia.",
      sub: "En línea recta · Sin techo, sin filtro"
    },
    en: {
      short: "04 The galaxy",
      tag: "04 / DEEP SPACE",
      sansTitle: "STRAIGHT TO",
      serifTitle: "the galaxy.",
      sub: "Unbroken straight line · No filter, no limits"
    }
  }
];

function stampTimeline(items) {
  let acc = 0;
  return items.map((item) => {
    const tStart = acc;
    acc += item.duration;
    return { ...item, tStart, tEnd: acc };
  });
}

const EDITORIAL_SEQ = stampTimeline(EDITORIAL_STAGES);
const EDITORIAL_TOTAL = EDITORIAL_SEQ[EDITORIAL_SEQ.length - 1].tEnd; // 17.22s

const UNFILTERED_SEQ = stampTimeline(UNFILTERED_PHASES);
const UNFILTERED_TOTAL = UNFILTERED_SEQ[UNFILTERED_SEQ.length - 1].tEnd; // 10.46s

// Deterministic starfield for stratosphere & galaxy
const STARS = Array.from({ length: 130 }, (_, i) => {
  const h1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const h2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const h3 = Math.sin(i * 419.2 + 371.9) * 43758.5453;
  const r1 = h1 - Math.floor(h1);
  const r2 = h2 - Math.floor(h2);
  const r3 = h3 - Math.floor(h3);
  return {
    wx: -1.15 + r1 * 3.3,
    wy: -1.85 + r2 * 2.45,
    radius: 0.65 + r3 * 1.45,
    twinkleOffset: r1 * Math.PI * 2,
    tint: r3 > 0.78 ? "violet" : r3 > 0.62 ? "warm" : "white"
  };
});

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutQuart(t) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 4);
}

function easeInOutCubic(t) {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutExpo(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10));
}

function lerpRGB(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t))
  ];
}

function rgbStr(c, alpha = 1) {
  return alpha < 1
    ? `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`
    : `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

function getSeqState(seq, total, t) {
  const clamped = Math.max(0, Math.min(total - 0.0001, t));
  for (let i = 0; i < seq.length; i++) {
    if (clamped < seq[i].tEnd) {
      const item = seq[i];
      const localElapsed = clamped - item.tStart;
      return { idx: i, item, localElapsed, localProgress: localElapsed / item.duration };
    }
  }
  const last = seq[seq.length - 1];
  return { idx: seq.length - 1, item: last, localElapsed: last.duration, localProgress: 1 };
}

function getEditorialY(wx) {
  const x = Math.max(EDITORIAL_SEQ[0].xStart, Math.min(EDITORIAL_SEQ[EDITORIAL_SEQ.length - 1].xEnd, wx));
  for (let i = 0; i < EDITORIAL_SEQ.length; i++) {
    const curr = EDITORIAL_SEQ[i];
    if (x <= curr.xEnd || i === EDITORIAL_SEQ.length - 1) {
      if (i === 0) return curr.yNorm;
      const prev = EDITORIAL_SEQ[i - 1];
      const u = (x - curr.xStart) / (curr.xEnd - curr.xStart);
      const transWindow = i === 7 ? 0.28 : 0.22;
      if (u < transWindow) {
        return lerp(prev.yNorm, curr.yNorm, easeOutExpo(u / transWindow));
      }
      return curr.yNorm;
    }
  }
  return NEW_AXIS_Y;
}

function getEditorialBoatPos(t) {
  const { item, localProgress } = getSeqState(EDITORIAL_SEQ, EDITORIAL_TOTAL, t);
  const wx = lerp(item.xStart, item.xEnd, localProgress);
  const wy = getEditorialY(wx);
  return { wx, wy };
}

function getRocketProgress(t) {
  const ignite = 0.40;
  const endClimb = UNFILTERED_TOTAL - 0.46;
  if (t <= ignite) {
    return 0.014 * easeOutQuart(t / ignite);
  }
  const u = clamp01((t - ignite) / (endClimb - ignite));
  return 0.014 + 0.986 * (0.28 * u + 0.72 * Math.pow(u, 1.35));
}

function getRocketBoatPos(t) {
  const s = getRocketProgress(t);
  return {
    s,
    wx: lerp(ROCKET_X0, ROCKET_X1, s),
    wy: lerp(ROCKET_Y0, ROCKET_Y1, s)
  };
}

function drawJibAndHull(ctx, s, pal) {
  // Front Jib Sail (clean editorial double-outlined curved sail on right)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-s * 0.11, -s * 0.19);
  ctx.quadraticCurveTo(s * 0.16, -s * 0.48, s * 0.01, -s * 0.87);
  ctx.quadraticCurveTo(s * 0.33, -s * 0.56, s * 0.37, -s * 0.20);
  ctx.quadraticCurveTo(s * 0.14, -s * 0.22, -s * 0.11, -s * 0.19);
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.bg, 0.90);
  ctx.fill();
  ctx.lineWidth = Math.max(1.2, s * 0.022);
  ctx.strokeStyle = rgbStr(pal.ink);
  ctx.stroke();

  // Inner jib double outline (matches barco-1)
  ctx.beginPath();
  ctx.moveTo(-s * 0.02, -s * 0.23);
  ctx.quadraticCurveTo(s * 0.17, -s * 0.48, s * 0.05, -s * 0.77);
  ctx.quadraticCurveTo(s * 0.29, -s * 0.53, s * 0.32, -s * 0.24);
  ctx.quadraticCurveTo(s * 0.15, -s * 0.25, -s * 0.02, -s * 0.23);
  ctx.strokeStyle = rgbStr(pal.ink, 0.55);
  ctx.lineWidth = Math.max(0.9, s * 0.014);
  ctx.stroke();
  ctx.restore();

  // Sleek Hull (pointing right, double-line sheer & deck arch)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-s * 0.43, -s * 0.02);
  ctx.lineTo(-s * 0.46, -s * 0.06);
  ctx.quadraticCurveTo(s * 0.04, -s * 0.12, s * 0.52, -s * 0.16);
  ctx.quadraticCurveTo(s * 0.42, -s * 0.07, s * 0.34, -s * 0.03);
  ctx.lineTo(-s * 0.43, -s * 0.02);
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.bg, 0.96);
  ctx.fill();
  ctx.lineWidth = Math.max(1.3, s * 0.024);
  ctx.strokeStyle = rgbStr(pal.ink);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-s * 0.41, -s * 0.045);
  ctx.quadraticCurveTo(s * 0.04, -s * 0.095, s * 0.46, -s * 0.14);
  ctx.strokeStyle = rgbStr(pal.ink, 0.65);
  ctx.lineWidth = Math.max(0.9, s * 0.014);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-s * 0.15, -s * 0.11);
  ctx.quadraticCurveTo(s * 0.02, -s * 0.155, s * 0.16, -s * 0.125);
  ctx.strokeStyle = rgbStr(pal.ink, 0.85);
  ctx.lineWidth = Math.max(1.0, s * 0.016);
  ctx.stroke();
  ctx.restore();
}

function drawBarquitoSail(ctx, cx, cy, size, tiltRad, timeSec, pal, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tiltRad);
  ctx.globalAlpha = alpha;

  const s = size;
  const flickerA = Math.sin(timeSec * 14.0) * 0.022;
  const flickerB = Math.cos(timeSec * 19.0) * 0.018;

  // Wake arc under hull
  ctx.strokeStyle = rgbStr(pal.ink, 0.58);
  ctx.lineWidth = Math.max(1.2, s * 0.022);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-s * 0.54, s * 0.04);
  ctx.quadraticCurveTo(-s * 0.04, -s * 0.015, s * 0.48, s * 0.055);
  ctx.stroke();

  // Burning flame main sail
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-s * 0.37, -s * 0.11);
  ctx.quadraticCurveTo(-s * 0.30, -s * 0.25, -s * (0.28 + flickerB), -s * 0.43);
  ctx.quadraticCurveTo(-s * 0.23, -s * 0.36, -s * 0.23, -s * 0.39);
  ctx.quadraticCurveTo(-s * 0.23, -s * 0.56, -s * (0.20 - flickerA), -s * 0.70);
  ctx.quadraticCurveTo(-s * 0.15, -s * 0.57, -s * 0.15, -s * 0.61);
  ctx.quadraticCurveTo(-s * 0.14, -s * 0.72, -s * (0.12 + flickerB), -s * 0.79);
  ctx.quadraticCurveTo(-s * 0.09, -s * 0.65, -s * 0.07, -s * 0.70);
  ctx.quadraticCurveTo(-s * 0.07, -s * 0.85, -s * (0.10 + flickerA), -s * (0.98 + flickerB));
  ctx.quadraticCurveTo(s * 0.11, -s * 0.68, s * 0.10, -s * 0.42);
  ctx.quadraticCurveTo(s * 0.06, -s * 0.24, -s * 0.37, -s * 0.11);
  ctx.closePath();

  ctx.fillStyle = rgbStr(pal.flame);
  ctx.fill();
  ctx.lineWidth = Math.max(1.1, s * 0.02);
  ctx.strokeStyle = rgbStr(pal.ink, 0.85);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-s * 0.24, -s * 0.17);
  ctx.quadraticCurveTo(-s * 0.04, -s * 0.40, -s * (0.06 + flickerA * 0.6), -s * 0.80);
  ctx.quadraticCurveTo(s * 0.03, -s * 0.48, -s * 0.04, -s * 0.26);
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.ink, 0.16);
  ctx.fill();
  ctx.restore();

  drawJibAndHull(ctx, s, pal);
  ctx.restore();
}

function drawBarquitoRocket(ctx, cx, cy, size, flightAngle, timeSec, thrustPower, pal, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(flightAngle);
  ctx.globalAlpha = alpha;

  const s = size;
  const jetFlicker = Math.sin(timeSec * 36.0) * 0.11 + Math.cos(timeSec * 52.0) * 0.07;
  const plumeLen = s * (0.85 + thrustPower * 0.95 + jetFlicker * 0.35);

  // 1. Rear jet thruster nozzle collar at stern (-0.45, -0.05)
  ctx.save();
  ctx.fillStyle = rgbStr(pal.ink);
  ctx.beginPath();
  ctx.moveTo(-s * 0.43, -s * 0.095);
  ctx.lineTo(-s * 0.51, -s * 0.125);
  ctx.lineTo(-s * 0.51, s * 0.01);
  ctx.lineTo(-s * 0.43, -s * 0.02);
  ctx.closePath();
  ctx.fill();

  // 2. Blazing horizontal/rear-swept thruster exhaust shooting straight back (-x)
  const nozzleX = -s * 0.50;
  const nozzleY = -s * 0.058;

  // Outer jet plume
  ctx.beginPath();
  ctx.moveTo(nozzleX, nozzleY - s * 0.085);
  ctx.quadraticCurveTo(
    nozzleX - plumeLen * 0.42,
    nozzleY - s * (0.16 + jetFlicker * 0.12),
    nozzleX - plumeLen,
    nozzleY + jetFlicker * s * 0.04
  );
  ctx.quadraticCurveTo(
    nozzleX - plumeLen * 0.42,
    nozzleY + s * (0.16 - jetFlicker * 0.12),
    nozzleX,
    nozzleY + s * 0.085
  );
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.thrusterOuter);
  ctx.fill();
  ctx.lineWidth = Math.max(1.0, s * 0.016);
  ctx.strokeStyle = rgbStr(pal.ink, 0.72);
  ctx.stroke();

  // Swept-back secondary flame tongues hugging the upper stern (momentum signifier)
  ctx.beginPath();
  ctx.moveTo(-s * 0.36, -s * 0.11);
  ctx.quadraticCurveTo(-s * 0.58, -s * (0.36 + jetFlicker * 0.08), -s * (0.95 + thrustPower * 0.42), -s * 0.24);
  ctx.quadraticCurveTo(-s * 0.62, -s * 0.16, -s * 0.46, -s * 0.08);
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.thrusterOuter, 0.92);
  ctx.fill();

  // Inner bright golden-orange jet
  const midLen = plumeLen * 0.66;
  ctx.beginPath();
  ctx.moveTo(nozzleX, nozzleY - s * 0.055);
  ctx.quadraticCurveTo(nozzleX - midLen * 0.5, nozzleY - s * 0.08, nozzleX - midLen, nozzleY);
  ctx.quadraticCurveTo(nozzleX - midLen * 0.5, nozzleY + s * 0.08, nozzleX, nozzleY + s * 0.055);
  ctx.closePath();
  ctx.fillStyle = "rgba(255, 142, 60, 0.95)";
  ctx.fill();

  // White-hot cream thruster core
  const coreLen = plumeLen * 0.36;
  ctx.beginPath();
  ctx.moveTo(nozzleX, nozzleY - s * 0.032);
  ctx.quadraticCurveTo(nozzleX - coreLen * 0.6, nozzleY - s * 0.04, nozzleX - coreLen, nozzleY);
  ctx.quadraticCurveTo(nozzleX - coreLen * 0.6, nozzleY + s * 0.04, nozzleX, nozzleY + s * 0.032);
  ctx.closePath();
  ctx.fillStyle = rgbStr(pal.thrusterCore);
  ctx.fill();

  // Deterministic velocity sparks streaking straight behind thruster
  for (let i = 0; i < 6; i++) {
    const phase = ((timeSec * 3.8 + i * 0.19) % 1);
    const sx = nozzleX - plumeLen * (0.38 + phase * 0.95);
    const sy = nozzleY + Math.sin(i * 4.7 + timeSec * 12) * s * 0.085;
    const len = s * (0.09 + (1 - phase) * 0.14);
    ctx.strokeStyle = rgbStr(pal.thrusterCore, (1 - phase) * 0.85);
    ctx.lineWidth = Math.max(1, s * 0.015);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - len, sy);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Sleek aerodynamic hull + jib sail aligned to straight rocket climb
  drawJibAndHull(ctx, s, pal);
  ctx.restore();
}

export function createHeroReel({
  canvas,
  stagesEl = null,
  playBtn = null,
  restartBtn = null,
  camBtn = null,
  speedBtn = null,
  hudEl = null,
  counterEl = null,
  timeEl = null,
  onLightChange = null,
  initialMode = "normal",
  initialLang = "es",
  headerOffsetPx = 86,
  bottomReservePx = 66
}) {
  const ctx = canvas.getContext("2d");
  const speeds = [1, 1.25, 0.75];

  let mode = initialMode === "unfiltered" ? "unfiltered" : "normal";
  let lang = initialLang === "en" ? "en" : "es";
  let speedIdx = 0;
  let dynamicCam = true;
  let playing = true;
  let visible = true;
  let elapsed = 0;
  let lastTs = null;
  let lastLightState = null;
  let pillButtons = [];

  function getActiveSeq() {
    return mode === "unfiltered" ? UNFILTERED_SEQ : EDITORIAL_SEQ;
  }

  function getActiveTotal() {
    return mode === "unfiltered" ? UNFILTERED_TOTAL : EDITORIAL_TOTAL;
  }

  function updateButtonLabels() {
    if (playBtn) {
      playBtn.textContent = playing
        ? (lang === "es" ? "Pausar" : "Pause")
        : (lang === "es" ? "Reproducir" : "Play");
    }
    if (restartBtn) {
      restartBtn.textContent = lang === "es" ? "Reiniciar" : "Restart";
    }
    if (camBtn) {
      camBtn.textContent = dynamicCam
        ? (lang === "es" ? "Cámara: Dinámica" : "Camera: Dynamic")
        : (lang === "es" ? "Cámara: Completa" : "Camera: Wide");
    }
    if (speedBtn) {
      speedBtn.textContent = `${speeds[speedIdx]}x`;
    }
  }

  function buildStagePills() {
    if (!stagesEl) return;
    stagesEl.innerHTML = "";
    const seq = getActiveSeq();
    pillButtons = seq.map((st) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "reel-stage-btn";
      const dot = document.createElement("span");
      dot.className = "reel-stage-dot";
      dot.style.backgroundColor = rgbStr(st.bg);
      dot.style.borderColor = rgbStr(st.accent);
      const label = document.createElement("span");
      label.textContent = st[lang].short;
      btn.appendChild(dot);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        if (playing) {
          elapsed = st.tStart + 0.001;
        } else {
          const isLast = st.id === seq.length - 1;
          elapsed = isLast
            ? st.tStart + Math.min(st.duration - 0.12, st.duration * 0.72)
            : Math.min(st.tEnd - 0.05, st.tStart + st.duration * 0.55);
        }
        lastTs = performance.now();
        renderFrame();
      });

      stagesEl.appendChild(btn);
      return btn;
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      playing = !playing;
      updateButtonLabels();
      if (playing) lastTs = performance.now();
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      elapsed = 0;
      playing = true;
      updateButtonLabels();
      lastTs = performance.now();
      renderFrame();
    });
  }

  if (camBtn) {
    camBtn.addEventListener("click", () => {
      dynamicCam = !dynamicCam;
      updateButtonLabels();
      renderFrame();
    });
  }

  if (speedBtn) {
    speedBtn.addEventListener("click", () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      updateButtonLabels();
    });
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width * dpr));
    const h = Math.max(180, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function getEditorialCamera(t) {
    if (!dynamicCam) {
      return { camX: 0.50, camY: 0.50, zoom: 1.0 };
    }

    const { idx, localElapsed } = getSeqState(EDITORIAL_SEQ, EDITORIAL_TOTAL, t);
    const offsets = [-0.42, -0.29, -0.17, -0.08, 0.0, 0.06];
    const weights = [0.08, 0.14, 0.20, 0.24, 0.22, 0.12];
    let sumX = 0;
    let sumY = 0;
    let wTot = 0;

    for (let i = 0; i < offsets.length; i++) {
      const sampleT = Math.max(0, Math.min(EDITORIAL_TOTAL - 0.001, t + offsets[i]));
      const pos = getEditorialBoatPos(sampleT);
      sumX += pos.wx * weights[i];
      sumY += pos.wy * weights[i];
      wTot += weights[i];
    }

    const closeX = sumX / wTot - 0.035;
    const closeY = sumY / wTot - 0.065;
    const closeZoom = 2.08;

    if (idx === 7) {
      const pullT = easeInOutCubic((localElapsed - 0.85) / 1.12);
      return {
        camX: lerp(closeX, 0.50, pullT),
        camY: lerp(closeY, 0.50, pullT),
        zoom: lerp(closeZoom, 1.00, pullT)
      };
    }
    return { camX: closeX, camY: closeY, zoom: closeZoom };
  }

  function getRocketCamera(t) {
    if (!dynamicCam) {
      return { camX: ROCKET_WIDE_CAM_X, camY: ROCKET_WIDE_CAM_Y, zoom: ROCKET_WIDE_ZOOM };
    }

    const offsets = [-0.28, -0.18, -0.09, 0.0, 0.05];
    const weights = [0.10, 0.18, 0.26, 0.28, 0.18];
    let sumX = 0;
    let sumY = 0;
    let wTot = 0;

    for (let i = 0; i < offsets.length; i++) {
      const sampleT = Math.max(0, Math.min(UNFILTERED_TOTAL - 0.001, t + offsets[i]));
      const pos = getRocketBoatPos(sampleT);
      sumX += pos.wx * weights[i];
      sumY += pos.wy * weights[i];
      wTot += weights[i];
    }

    const closeX = sumX / wTot - 0.06;
    const closeY = sumY / wTot - 0.035;
    const closeZoom = 1.92;

    // Pull back cleanly to show the entire unbroken straight line from EJE ORIGINAL to Galaxy
    const pullT = easeInOutCubic((t - UNFILTERED_TOTAL * 0.654) / 1.35);
    return {
      camX: lerp(closeX, ROCKET_WIDE_CAM_X, pullT),
      camY: lerp(closeY, ROCKET_WIDE_CAM_Y, pullT),
      zoom: lerp(closeZoom, ROCKET_WIDE_ZOOM, pullT)
    };
  }

  function getPalette(seq, idx, localElapsed, isUnfiltered) {
    const curr = seq[idx];
    if (idx === 0) {
      return isUnfiltered
        ? { bg: curr.bg, ink: curr.ink, muted: curr.muted, accent: curr.accent, thrusterCore: curr.thrusterCore, thrusterOuter: curr.thrusterOuter }
        : { bg: curr.bg, ink: curr.ink, muted: curr.muted, accent: curr.accent, flame: curr.flame };
    }
    const prev = seq[idx - 1];
    const cutWindow = isUnfiltered ? 0.65 : 0.20;
    if (localElapsed < cutWindow) {
      const t = isUnfiltered ? easeInOutCubic(localElapsed / cutWindow) : easeOutQuart(localElapsed / cutWindow);
      const base = {
        bg: lerpRGB(prev.bg, curr.bg, t),
        ink: lerpRGB(prev.ink, curr.ink, t),
        muted: lerpRGB(prev.muted, curr.muted, t),
        accent: lerpRGB(prev.accent, curr.accent, t)
      };
      if (isUnfiltered) {
        base.thrusterCore = lerpRGB(prev.thrusterCore, curr.thrusterCore, t);
        base.thrusterOuter = lerpRGB(prev.thrusterOuter, curr.thrusterOuter, t);
      } else {
        base.flame = lerpRGB(prev.flame, curr.flame, t);
      }
      return base;
    }
    return isUnfiltered
      ? { bg: curr.bg, ink: curr.ink, muted: curr.muted, accent: curr.accent, thrusterCore: curr.thrusterCore, thrusterOuter: curr.thrusterOuter }
      : { bg: curr.bg, ink: curr.ink, muted: curr.muted, accent: curr.accent, flame: curr.flame };
  }

  function syncHudContrast(pal, isLight) {
    if (hudEl) {
      hudEl.style.setProperty("--reel-ink", rgbStr(pal.ink));
      hudEl.style.setProperty("--reel-muted", rgbStr(pal.muted, 0.78));
      hudEl.style.setProperty("--reel-accent", rgbStr(pal.accent));
      hudEl.style.setProperty("--reel-border", rgbStr(pal.ink, 0.24));
    }
    if (onLightChange && isLight !== lastLightState) {
      lastLightState = isLight;
      onLightChange(isLight);
    }
  }

  function syncStepIndicators(idx, totalLen, loopTime, totalDur) {
    if (counterEl) {
      counterEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(totalLen).padStart(2, "0")}`;
    }
    if (timeEl) {
      timeEl.textContent = `${loopTime.toFixed(1)}s / ${totalDur.toFixed(1)}s`;
    }
    pillButtons.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
    });
  }

  function drawEditorialOverlay(w, h, dpr, uiScale, st, idx, totalLen, localElapsed, loopTime, totalDur, pal, loopAlpha, topRightText) {
    const leftPad = Math.max(16 * dpr, w * 0.042);
    const topPad = headerOffsetPx * dpr + Math.max(14 * dpr, h * 0.036);
    const titleReveal = easeOutExpo(Math.min(1, localElapsed / 0.29));
    const slideOffset = (1 - titleReveal) * (15 * dpr);
    const copy = st[lang];

    const scrim = ctx.createLinearGradient(0, 0, 0, topPad + 84 * uiScale * dpr);
    scrim.addColorStop(0, rgbStr(pal.bg, 0.88));
    scrim.addColorStop(0.75, rgbStr(pal.bg, 0.52));
    scrim.addColorStop(1, rgbStr(pal.bg, 0));
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, topPad + 86 * uiScale * dpr);

    ctx.save();
    ctx.globalAlpha = loopAlpha;
    const ruleW = 18 * uiScale * dpr;
    const kickerY = topPad + 6 * uiScale * dpr;
    ctx.fillStyle = rgbStr(pal.accent);
    ctx.fillRect(leftPad, kickerY - 1 * dpr, ruleW, 1.5 * dpr);

    ctx.fillStyle = rgbStr(pal.muted);
    ctx.font = `600 ${Math.round(11 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "0.12em";
    ctx.textAlign = "left";
    ctx.fillText(copy.tag, leftPad + ruleW + 8 * uiScale * dpr, kickerY + 3 * uiScale * dpr);

    const headlineSize = Math.round(24 * uiScale * dpr);
    const headlineY = topPad + 35 * uiScale * dpr;
    ctx.save();
    ctx.beginPath();
    ctx.rect(leftPad - 4 * dpr, headlineY - headlineSize * 1.15, w * 0.74, headlineSize * 1.55);
    ctx.clip();

    ctx.font = `700 ${headlineSize}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "-0.03em";
    ctx.fillStyle = rgbStr(pal.ink);
    const sansWidth = ctx.measureText(copy.sansTitle).width;
    ctx.fillText(copy.sansTitle, leftPad, headlineY + slideOffset);

    ctx.font = `italic 400 ${Math.round(headlineSize * 1.14)}px "Instrument Serif", Georgia, serif`;
    ctx.letterSpacing = "-0.01em";
    ctx.fillStyle = idx === totalLen - 1 ? rgbStr(pal.accent) : rgbStr(pal.ink);
    ctx.fillText(copy.serifTitle, leftPad + sansWidth + 7 * uiScale * dpr, headlineY + slideOffset);
    ctx.restore();

    ctx.fillStyle = rgbStr(pal.muted);
    ctx.font = `400 ${Math.round(12 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "0px";
    ctx.fillText(copy.sub, leftPad, topPad + 55 * uiScale * dpr);

    ctx.textAlign = "right";
    ctx.fillStyle = rgbStr(pal.muted, 0.80);
    ctx.font = `600 ${Math.round(11 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "0.12em";
    ctx.fillText(topRightText, w - leftPad, kickerY + 3 * uiScale * dpr);
    ctx.letterSpacing = "0px";
    ctx.restore();

    // Bottom 2px editorial hairline progress
    ctx.fillStyle = rgbStr(pal.ink, 0.14);
    ctx.fillRect(0, h - 2 * dpr, w, 2 * dpr);
    ctx.fillStyle = rgbStr(pal.accent);
    ctx.fillRect(0, h - 2 * dpr, w * (loopTime / totalDur), 2 * dpr);
  }

  function renderEditorialFrame(w, h, dpr, uiScale, safeCenterY, safeH) {
    const loopTime = elapsed % EDITORIAL_TOTAL;
    const { idx, item: st, localElapsed } = getSeqState(EDITORIAL_SEQ, EDITORIAL_TOTAL, loopTime);
    const pal = getPalette(EDITORIAL_SEQ, idx, localElapsed, false);
    const { wx: boatWX, wy: boatWY } = getEditorialBoatPos(loopTime);
    const cam = getEditorialCamera(loopTime);

    const toSX = (wx) => w * 0.5 + (wx - cam.camX) * w * cam.zoom;
    const toSY = (wy) => safeCenterY + (wy - cam.camY) * safeH * cam.zoom;

    const fadeOutWindow = 0.35;
    const loopAlpha = loopTime > EDITORIAL_TOTAL - fadeOutWindow
      ? Math.max(0, (EDITORIAL_TOTAL - loopTime) / fadeOutWindow)
      : 1;

    syncHudContrast(pal, Boolean(st.isLight));
    syncStepIndicators(idx, EDITORIAL_SEQ.length, loopTime, EDITORIAL_TOTAL);

    // 1. Background fill
    ctx.fillStyle = rgbStr(pal.bg);
    ctx.fillRect(0, 0, w, h);

    // 2. Stage vertical hairlines
    ctx.save();
    ctx.strokeStyle = rgbStr(pal.ink, 0.08 * loopAlpha);
    ctx.lineWidth = 1 * dpr;
    EDITORIAL_SEQ.forEach((s, i) => {
      if (i === 0) return;
      const sx = toSX(s.xStart);
      if (sx < -20 || sx > w + 20) return;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, h);
      ctx.stroke();
    });
    ctx.restore();

    // 3. Moving Reference Axis Logic (lifts up to NEW_AXIS_Y on Stage 08)
    let axisWorldY = BASE_AXIS_Y;
    let stage8T = 0;
    if (idx === 7) {
      stage8T = easeOutExpo(Math.min(1, localElapsed / 0.73));
      axisWorldY = lerp(BASE_AXIS_Y, NEW_AXIS_Y, stage8T);
    }

    const worldLeftX = EDITORIAL_SEQ[0].xStart - 0.12;
    const worldRightX = EDITORIAL_SEQ[EDITORIAL_SEQ.length - 1].xEnd + 0.12;

    if (idx === 7 && stage8T > 0.02) {
      const baseAxisSY = toSY(BASE_AXIS_Y);
      ctx.save();
      ctx.strokeStyle = rgbStr(pal.ink, 0.18 * loopAlpha);
      ctx.lineWidth = 1 * dpr;
      ctx.setLineDash([4 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.moveTo(toSX(worldLeftX), baseAxisSY);
      ctx.lineTo(toSX(worldRightX), baseAxisSY);
      ctx.stroke();
      ctx.setLineDash([]);
      if (baseAxisSY > 24 * dpr && baseAxisSY < h - 18 * dpr) {
        ctx.fillStyle = rgbStr(pal.muted, 0.62 * loopAlpha);
        ctx.font = `600 ${Math.round(10.5 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
        ctx.letterSpacing = "0.12em";
        ctx.textAlign = "right";
        ctx.fillText(
          lang === "es" ? "EJE ANTERIOR" : "PREVIOUS AXIS",
          Math.min(w - 16 * dpr, toSX(EDITORIAL_SEQ[7].xEnd) + 12 * dpr),
          baseAxisSY + 14 * dpr
        );
        ctx.letterSpacing = "0px";
      }
      ctx.restore();

      const s8X = EDITORIAL_SEQ[7].xStart;
      if (boatWX > s8X + 0.004) {
        ctx.save();
        ctx.fillStyle = rgbStr(pal.accent, 0.12 * loopAlpha);
        ctx.beginPath();
        ctx.moveTo(toSX(s8X), baseAxisSY);
        const steps = 48;
        for (let i = 0; i <= steps; i++) {
          const tx = lerp(s8X, boatWX, i / steps);
          ctx.lineTo(toSX(tx), toSY(getEditorialY(tx)));
        }
        ctx.lineTo(toSX(boatWX), baseAxisSY);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    const activeAxisSY = toSY(axisWorldY);
    ctx.save();
    ctx.strokeStyle = idx === 7
      ? rgbStr(pal.accent, 0.55 * loopAlpha)
      : rgbStr(pal.ink, 0.24 * loopAlpha);
    ctx.lineWidth = (idx === 7 ? 1.5 : 1.0) * dpr;
    ctx.setLineDash([5 * dpr * Math.sqrt(cam.zoom), 5 * dpr * Math.sqrt(cam.zoom)]);
    ctx.beginPath();
    ctx.moveTo(toSX(worldLeftX), activeAxisSY);
    ctx.lineTo(toSX(worldRightX), activeAxisSY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = rgbStr(pal.ink, 0.22 * loopAlpha);
    ctx.lineWidth = 1 * dpr;
    for (let tx = 0.04; tx <= 0.96; tx += 0.025) {
      const px = toSX(tx);
      if (px < -10 || px > w + 10) continue;
      ctx.beginPath();
      ctx.moveTo(px, activeAxisSY - 3 * dpr);
      ctx.lineTo(px, activeAxisSY + 3 * dpr);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.font = `600 ${Math.round(11 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "0.12em";
    ctx.textAlign = "right";
    const labelRightX = Math.min(w - 16 * dpr, toSX(EDITORIAL_SEQ[7].xEnd) + 12 * dpr);
    if (activeAxisSY > 22 * dpr && activeAxisSY < h - 18 * dpr) {
      if (idx === 7) {
        ctx.fillStyle = rgbStr(pal.accent, 0.95 * loopAlpha);
        ctx.fillText(lang === "es" ? "NUEVO EJE ↑" : "NEW AXIS ↑", labelRightX, activeAxisSY + 16 * dpr);
      } else {
        ctx.fillStyle = rgbStr(pal.muted, 0.72 * loopAlpha);
        ctx.fillText(lang === "es" ? "EJE ORIGINAL" : "ORIGINAL AXIS", labelRightX, activeAxisSY - 7 * dpr);
      }
    }
    ctx.letterSpacing = "0px";
    ctx.restore();

    // Stage 05 (below) & Stage 06 (above) gap callouts
    if (idx === 4 || idx === 5) {
      const sCurr = EDITORIAL_SEQ[idx];
      const midWX = lerp(sCurr.xStart, sCurr.xEnd, 0.58);
      const markerWX = Math.min(boatWX, midWX);
      if (boatWX > sCurr.xStart + 0.02) {
        const mx = toSX(markerWX);
        const ay = toSY(BASE_AXIS_Y);
        const sy = toSY(sCurr.yNorm);
        ctx.save();
        ctx.strokeStyle = rgbStr(pal.accent, 0.75 * loopAlpha);
        ctx.lineWidth = 1.2 * dpr;
        ctx.setLineDash([2.5 * dpr, 2.5 * dpr]);
        ctx.beginPath();
        ctx.moveTo(mx, ay);
        ctx.lineTo(mx, sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = rgbStr(pal.accent, 0.92 * loopAlpha);
        ctx.font = `600 ${Math.round(10.5 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
        ctx.letterSpacing = "0.12em";
        ctx.textAlign = "left";
        const gapText = idx === 4
          ? (lang === "es" ? "BAJO EL EJE" : "BELOW AXIS")
          : (lang === "es" ? "SOBRE EL EJE" : "ABOVE AXIS");
        ctx.fillText(gapText, mx + 6 * dpr, (ay + sy) * 0.5 + 3.5 * dpr);
        ctx.letterSpacing = "0px";
        ctx.restore();
      }
    }

    // 4. Ghost blueprint trajectory
    const samples = 300;
    const xMin = EDITORIAL_SEQ[0].xStart;
    const xMax = EDITORIAL_SEQ[7].xEnd;
    ctx.save();
    ctx.strokeStyle = rgbStr(pal.ink, 0.14 * loopAlpha);
    ctx.lineWidth = (1.3 * Math.pow(cam.zoom, 0.35)) * dpr;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const wx = lerp(xMin, xMax, i / samples);
      const sx = toSX(wx);
      const sy = toSY(getEditorialY(wx));
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();

    // 5. Active line + wake highlight
    ctx.save();
    ctx.strokeStyle = rgbStr(pal.accent, loopAlpha);
    ctx.lineWidth = (2.6 * Math.pow(cam.zoom, 0.42)) * dpr;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    const activeFrac = (boatWX - xMin) / (xMax - xMin);
    const activeSteps = Math.max(2, Math.floor(activeFrac * samples));
    for (let i = 0; i <= activeSteps; i++) {
      const wx = Math.min(boatWX, lerp(xMin, xMax, i / samples));
      const sx = toSX(wx);
      const sy = toSY(getEditorialY(wx));
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    const boatSX = toSX(boatWX);
    const boatSY = toSY(boatWY);
    ctx.lineTo(boatSX, boatSY);
    ctx.stroke();

    const wakeStartWX = Math.max(xMin, boatWX - 0.09);
    ctx.strokeStyle = rgbStr(pal.ink, 0.55 * loopAlpha);
    ctx.lineWidth = (1.4 * Math.pow(cam.zoom, 0.4)) * dpr;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const wx = lerp(wakeStartWX, boatWX, i / 24);
      const sx = toSX(wx);
      const sy = toSY(getEditorialY(wx));
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();

    // 6. Milestone dots
    EDITORIAL_SEQ.forEach((s, i) => {
      const transU = i === 0 ? 0.02 : (i === 7 ? 0.28 : 0.22);
      const nxWX = lerp(s.xStart, s.xEnd, transU);
      const sx = toSX(nxWX);
      const sy = toSY(s.yNorm);
      if (sx < -20 || sx > w + 20) return;
      const reached = boatWX >= nxWX;
      const isCurrent = i === idx;
      ctx.beginPath();
      ctx.arc(sx, sy, ((isCurrent ? 4 : reached ? 3 : 2.2) * Math.pow(cam.zoom, 0.35)) * dpr, 0, Math.PI * 2);
      ctx.fillStyle = reached
        ? rgbStr(pal.accent, loopAlpha)
        : rgbStr(pal.ink, 0.25 * loopAlpha);
      ctx.fill();
    });

    // 7. Barquito sail
    const eps = 0.004;
    const yPrev = getEditorialY(boatWX - eps);
    const yNext = getEditorialY(boatWX + eps);
    const slopeScreen = ((yNext - yPrev) * safeH) / (2 * eps * w);
    const slopeAngle = Math.max(-0.34, Math.min(0.28, Math.atan(slopeScreen) * 0.55));
    const wavePitch = Math.sin(loopTime * 7.8) * 0.032;
    const waveBobY = Math.sin(loopTime * 7.8) * 1.8 * Math.pow(cam.zoom, 0.4) * dpr;

    const boatSize = Math.round(48 * uiScale * Math.pow(cam.zoom, 0.68) * dpr);
    drawBarquitoSail(ctx, boatSX, boatSY + waveBobY, boatSize, slopeAngle + wavePitch, loopTime, pal, loopAlpha);

    // 8. Typography overlay
    drawEditorialOverlay(
      w,
      h,
      dpr,
      uiScale,
      st,
      idx,
      EDITORIAL_SEQ.length,
      localElapsed,
      loopTime,
      EDITORIAL_TOTAL,
      pal,
      loopAlpha,
      `GIANLUCA GALLERANI  ·  ${String(idx + 1).padStart(2, "0")}/08`
    );
  }

  function renderUnfilteredFrame(w, h, dpr, uiScale, safeCenterY, safeH) {
    const loopTime = elapsed % UNFILTERED_TOTAL;
    const { idx, item: st, localElapsed } = getSeqState(UNFILTERED_SEQ, UNFILTERED_TOTAL, loopTime);
    const pal = getPalette(UNFILTERED_SEQ, idx, localElapsed, true);
    const { s: prog, wx: boatWX, wy: boatWY } = getRocketBoatPos(loopTime);
    const cam = getRocketCamera(loopTime);

    const toSX = (wx) => w * 0.5 + (wx - cam.camX) * w * cam.zoom;
    const toSY = (wy) => safeCenterY + (wy - cam.camY) * safeH * cam.zoom;

    const fadeOutWindow = 0.38;
    const loopAlpha = loopTime > UNFILTERED_TOTAL - fadeOutWindow
      ? Math.max(0, (UNFILTERED_TOTAL - loopTime) / fadeOutWindow)
      : 1;

    syncHudContrast(pal, false);
    syncStepIndicators(idx, UNFILTERED_SEQ.length, loopTime, UNFILTERED_TOTAL);

    // 1. Background sky -> stratosphere -> deep galaxy void
    ctx.fillStyle = rgbStr(pal.bg);
    ctx.fillRect(0, 0, w, h);

    // 2. Cosmic violet & vermilion galaxy aura + spiral halo at destination
    const spaceVis = clamp01((loopTime - UNFILTERED_TOTAL * 0.30) / 1.69) * loopAlpha;
    if (spaceVis > 0.01) {
      const gx = toSX(ROCKET_X1 + 0.08);
      const gy = toSY(ROCKET_Y1 - 0.14);
      const rad = Math.max(w, h) * 0.55;

      const nebula = ctx.createRadialGradient(gx, gy, 4 * dpr, gx, gy, rad);
      nebula.addColorStop(0, `rgba(139, 92, 246, ${0.28 * spaceVis})`);
      nebula.addColorStop(0.38, `rgba(217, 56, 30, ${0.14 * spaceVis})`);
      nebula.addColorStop(1, "rgba(5, 5, 10, 0)");
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, w, h);

      // Clean tilted editorial galaxy ring in deep space
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.42);
      ctx.scale(1, 0.38);
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        ctx.arc(0, 0, (48 + ring * 26) * cam.zoom * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = ring === 0
          ? `rgba(246, 238, 223, ${0.28 * spaceVis})`
          : `rgba(159, 122, 234, ${(0.24 - ring * 0.06) * spaceVis})`;
        ctx.lineWidth = (1.4 - ring * 0.3) * dpr;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 12 * cam.zoom * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 238, 223, ${0.55 * spaceVis})`;
      ctx.fill();
      ctx.restore();

      // Seeded deep space starfield (streaks slightly at peak speed, crisp dots on pull-back)
      const streakAmount = loopTime < UNFILTERED_TOTAL * 0.67 && dynamicCam ? clamp01((loopTime - UNFILTERED_TOTAL * 0.32) / 1.69) : 0;
      const flightAngleScreen = Math.atan2((ROCKET_Y1 - ROCKET_Y0) * safeH, (ROCKET_X1 - ROCKET_X0) * w);
      const dirX = Math.cos(flightAngleScreen);
      const dirY = Math.sin(flightAngleScreen);

      ctx.save();
      STARS.forEach((star) => {
        const sx = toSX(star.wx);
        const sy = toSY(star.wy);
        if (sx < -30 || sx > w + 30 || sy < -30 || sy > h + 30) return;
        const twinkle = 0.55 + 0.45 * Math.sin(loopTime * 5.2 + star.twinkleOffset);
        const alpha = spaceVis * twinkle * (star.wy < -0.25 ? 0.95 : 0.45);
        const color = star.tint === "violet"
          ? `rgba(196, 181, 253, ${alpha})`
          : star.tint === "warm"
            ? `rgba(255, 196, 168, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;

        if (streakAmount > 0.1) {
          const streakLen = (6 + star.radius * 9) * streakAmount * dpr;
          ctx.strokeStyle = color;
          ctx.lineWidth = star.radius * 0.9 * dpr;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - dirX * streakLen, sy - dirY * streakLen);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(sx, sy, star.radius * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
    }

    // 3. Curved planetary stratosphere rim (around wy = -0.34)
    const rimCenterSY = toSY(2.20);
    const rimRadius = 2.62 * safeH * cam.zoom;
    const rimCenterSX = toSX(0.52);
    if (rimCenterSY - rimRadius < h + 40 && rimCenterSY - rimRadius > -h * 1.5) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(rimCenterSX, rimCenterSY, rimRadius, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = `rgba(255, 90, 47, ${0.32 * loopAlpha})`;
      ctx.lineWidth = 2.2 * dpr;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rimCenterSX, rimCenterSY, rimRadius + 5 * dpr, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = `rgba(159, 122, 234, ${0.18 * loopAlpha})`;
      ctx.lineWidth = 1.1 * dpr;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Shattered horizontal reference axes whipped downward as the barquito climbs past them
    const refAxes = [
      { wy: ROCKET_Y0, label: lang === "es" ? "EJE ORIGINAL" : "ORIGINAL AXIS" },
      { wy: 0.30, label: lang === "es" ? "TECHO DE AGENCIA" : "AGENCY CEILING" },
      { wy: -0.22, label: lang === "es" ? "ESTRATOSFERA" : "STRATOSPHERE" }
    ];

    const worldLeft = -0.80;
    const worldRight = 1.80;
    ctx.save();
    ctx.font = `600 ${Math.round(10.5 * uiScale * dpr)}px "Inter Tight", "Segoe UI", Arial, sans-serif`;
    ctx.letterSpacing = "0.12em";
    refAxes.forEach((ax, i) => {
      const sy = toSY(ax.wy);
      if (sy < -20 || sy > h + 20) return;
      const passed = boatWY < ax.wy;
      ctx.strokeStyle = passed ? rgbStr(pal.accent, 0.42 * loopAlpha) : rgbStr(pal.ink, 0.24 * loopAlpha);
      ctx.lineWidth = 1 * dpr;
      ctx.setLineDash([4 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.moveTo(toSX(worldLeft), sy);
      ctx.lineTo(toSX(worldRight), sy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = passed ? rgbStr(pal.accent, 0.85 * loopAlpha) : rgbStr(pal.muted, 0.72 * loopAlpha);
      ctx.textAlign = "right";
      ctx.fillText(ax.label, w - Math.max(16 * dpr, w * 0.042), sy - 7 * dpr);

      // Subtle shattering break tick where the straight beam pierced the axis
      if (passed) {
        const hitT = (ax.wy - ROCKET_Y0) / (ROCKET_Y1 - ROCKET_Y0);
        const hitWX = lerp(ROCKET_X0, ROCKET_X1, hitT);
        const hitSX = toSX(hitWX);
        ctx.beginPath();
        ctx.arc(hitSX, sy, 3.2 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = rgbStr(pal.ink, 0.9 * loopAlpha);
        ctx.fill();
      } else if (i === 0) {
        ctx.beginPath();
        ctx.arc(toSX(ROCKET_X0), sy, 3.5 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = rgbStr(pal.ink, 0.85 * loopAlpha);
        ctx.fill();
      }
    });
    ctx.letterSpacing = "0px";
    ctx.restore();

    // 5. Ghost unbroken straight target guideline + blazing rocket trajectory
    const startSX = toSX(ROCKET_X0);
    const startSY = toSY(ROCKET_Y0);
    const endSX = toSX(ROCKET_X1);
    const endSY = toSY(ROCKET_Y1);

    ctx.save();
    ctx.strokeStyle = rgbStr(pal.ink, 0.14 * loopAlpha);
    ctx.lineWidth = 1.2 * dpr;
    ctx.setLineDash([3 * dpr, 5 * dpr]);
    ctx.beginPath();
    ctx.moveTo(startSX, startSY);
    ctx.lineTo(endSX, endSY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Micro shake during ignition & early burn
    const shakeAmp = loopTime < 0.46
      ? 2.2 * dpr
      : loopTime < 1.69
        ? 1.1 * dpr
        : 0;
    const shakeX = Math.sin(loopTime * 75) * shakeAmp;
    const shakeY = Math.cos(loopTime * 91) * shakeAmp;

    const boatSX = toSX(boatWX) + shakeX;
    const boatSY = toSY(boatWY) + shakeY;

    // Active blazing straight beam from origin to boat
    ctx.save();
    const beamGrad = ctx.createLinearGradient(startSX, startSY, boatSX, boatSY);
    beamGrad.addColorStop(0, rgbStr(pal.ink, 0.35 * loopAlpha));
    beamGrad.addColorStop(0.75, rgbStr(pal.accent, 0.92 * loopAlpha));
    beamGrad.addColorStop(1, rgbStr(pal.thrusterCore, loopAlpha));

    ctx.strokeStyle = beamGrad;
    ctx.lineWidth = (3.0 * Math.pow(cam.zoom, 0.35)) * dpr;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(startSX, startSY);
    ctx.lineTo(boatSX, boatSY);
    ctx.stroke();

    // Inner bright wake filament behind thruster
    const wakeT = Math.max(0, prog - 0.14);
    const wakeSX = toSX(lerp(ROCKET_X0, ROCKET_X1, wakeT));
    const wakeSY = toSY(lerp(ROCKET_Y0, ROCKET_Y1, wakeT));
    ctx.strokeStyle = rgbStr(pal.thrusterCore, 0.85 * loopAlpha);
    ctx.lineWidth = (1.5 * Math.pow(cam.zoom, 0.35)) * dpr;
    ctx.beginPath();
    ctx.moveTo(wakeSX, wakeSY);
    ctx.lineTo(boatSX, boatSY);
    ctx.stroke();
    ctx.restore();

    // 6. Barquito Rocket oriented straight up the trajectory
    const flightAngle = Math.atan2((ROCKET_Y1 - ROCKET_Y0) * safeH, (ROCKET_X1 - ROCKET_X0) * w);
    const thrustPower = loopTime < 0.42 ? lerp(0.35, 1.0, loopTime / 0.42) : 1.0;
    const boatSize = Math.round(48 * uiScale * Math.pow(cam.zoom, 0.42) * dpr);

    drawBarquitoRocket(ctx, boatSX, boatSY, boatSize, flightAngle, loopTime, thrustPower, pal, loopAlpha);

    // 7. Live altitude telemetry in top-right editorial label
    const km = Math.round(Math.pow(prog, 1.8) * 320);
    const altLabel = prog > 0.78
      ? (lang === "es" ? "∞ GALAXIA" : "∞ GALAXY")
      : `${km} KM`;
    const topRightText = `SIN FILTRO  ·  ${altLabel}`;

    drawEditorialOverlay(
      w,
      h,
      dpr,
      uiScale,
      st,
      idx,
      UNFILTERED_SEQ.length,
      localElapsed,
      loopTime,
      UNFILTERED_TOTAL,
      pal,
      loopAlpha,
      topRightText
    );
  }

  function renderFrame() {
    resizeCanvas();
    const w = canvas.width;
    const h = canvas.height;
    const cssW = Math.max(300, canvas.getBoundingClientRect().width);
    const dpr = w / cssW;
    const uiScale = Math.min(1, Math.max(0.68, cssW / 620));

    const safeTop = headerOffsetPx * dpr;
    const safeBottom = bottomReservePx * dpr;
    const safeH = Math.max(120 * dpr, h - safeTop - safeBottom);
    const safeCenterY = safeTop + safeH * 0.5;

    if (mode === "unfiltered") {
      renderUnfilteredFrame(w, h, dpr, uiScale, safeCenterY, safeH);
    } else {
      renderEditorialFrame(w, h, dpr, uiScale, safeCenterY, safeH);
    }
  }

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    if (playing && visible) {
      elapsed = (elapsed + dt * speeds[speedIdx]) % getActiveTotal();
    }
    renderFrame();
    requestAnimationFrame(tick);
  }

  buildStagePills();
  updateButtonLabels();
  window.addEventListener("resize", renderFrame);

  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('700 24px "Inter Tight"'),
      document.fonts.load('600 11px "Inter Tight"'),
      document.fonts.load('400 12px "Inter Tight"'),
      document.fonts.load('italic 400 26px "Instrument Serif"')
    ]).then(() => renderFrame()).catch(() => {});
  }

  requestAnimationFrame(tick);

  return {
    setMode(nextMode, shouldRestart = true) {
      const normalized = nextMode === "unfiltered" ? "unfiltered" : "normal";
      if (normalized === mode && !shouldRestart) return;
      mode = normalized;
      if (shouldRestart) elapsed = 0;
      lastLightState = null;
      buildStagePills();
      updateButtonLabels();
      lastTs = performance.now();
      renderFrame();
    },
    setLanguage(nextLang) {
      lang = nextLang === "en" ? "en" : "es";
      buildStagePills();
      updateButtonLabels();
      renderFrame();
    },
    restart() {
      elapsed = 0;
      playing = true;
      updateButtonLabels();
      lastTs = performance.now();
      renderFrame();
    },
    setVisible(isVisible) {
      visible = Boolean(isVisible);
      if (visible) lastTs = performance.now();
    }
  };
}
