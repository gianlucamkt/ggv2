// Live Parley Double-P Isotipo Stage: WebGL Crimson Fluid + Animated Trazado Blueprint

const ISO_TRANSFORM = "matrix(1,0,0,-1,1483.4957,856.8403)";
const ISO_PATH_D =
  "M0 0C-30.938-23.503-65.992-40.898-105.03-52.186-134.376-60.284-162.923-64.268-190.542-64.268H-364.089V534.448C-360.769 534.448-358.777 534.847-357.98 535.641-357.184 536.439-355.856 536.838-354.263 536.838H-183.239C-116.449 535.246-56.167 513.734-2.39 472.57 51.387 431.409 87.105 376.834 105.031 308.984 114.857 268.618 116.848 229.315 111.139 191.471 105.429 153.497 93.213 117.909 74.491 84.846 55.769 51.651 30.938 23.37 0 0M-685.023-64.268H-858.569C-886.188-64.268-914.736-60.284-944.081-52.186-983.119-40.898-1018.174-23.503-1049.112 0-1080.05 23.37-1104.88 51.651-1123.603 84.846-1142.325 117.909-1154.541 153.497-1160.251 191.471-1165.96 229.315-1163.968 268.618-1154.143 308.984-1136.217 376.834-1100.366 431.409-1046.589 472.57-992.945 513.734-932.662 535.246-865.872 536.838H-694.849C-693.123 536.838-691.928 536.439-691.131 535.641-690.335 534.847-688.342 534.448-685.023 534.448ZM430.082 297.298C428.488 328.237 423.575 358.512 415.476 387.723 392.637 480.671 352.669 560.872 295.706 628.459 238.61 696.043 174.343 748.491 102.641 786.07 13.013 833.208-81.396 856.844-180.716 856.844H-868.262C-967.584 856.844-1062.125 833.208-1151.753 786.07-1223.323 748.491-1287.721 696.043-1344.685 628.459-1401.782 560.872-1441.616 480.671-1464.455 387.723-1472.554 358.512-1477.467 328.237-1479.193 297.298-1483.974 264.767-1484.771 228.119-1481.583 187.354-1475.077 127.07-1462.065 69.711-1442.545 15.136-1422.894-39.436-1394.346-90.293-1357.034-137.564-1273.912-248.305-1164.765-323.326-1029.593-362.363-1010.074-367.278-990.821-371.391-972.098-374.578-953.376-377.898-933.459-380.29-912.214-381.882-904.114-383.61-895.217-384.407-885.392-384.407H-685.023V-394.1C-685.023-431.675-684.625-469.519-683.828-507.759-682.899-546.002-683.43-584.773-685.023-623.811-685.023-661.256-687.413-699.499-692.326-738.669-695.645-756.593-699.231-774.121-703.347-791.25-707.33-808.247-713.438-825.772-721.671-843.699-721.671-847.018-722.468-848.613-724.061-848.613-733.887-874.638-747.697-895.087-765.622-909.691-778.634-926.555-777.705-947.801-766.684-958.424-757.522-967.32-744.111-966.256-741.19-965.858H-320.005C-308.586-966.788-299.158-965.858-292.652-964.797-280.834-962.937-276.851-960.415-274.328-957.228-271.938-954.307-270.875-950.589-270.344-948.861-270.344-948.861-268.751-943.285-269.149-936.912-270.079-926.422-276.585-915.536-283.357-909.691-290.395-903.716-299.291-895.217-307.257-883.4-314.162-873.309-320.005-861.625-324.918-848.613-326.644-848.613-327.441-847.018-327.441-843.699-335.54-825.772-341.648-808.247-345.765-791.25-349.748-774.121-353.466-756.593-356.653-738.669-361.566-699.499-364.089-661.256-364.089-623.811-365.682-584.773-366.081-546.002-365.284-507.759-364.487-469.519-364.089-431.675-364.089-394.1V-384.407H-163.72C-153.894-384.407-144.998-383.61-136.766-381.882-115.653-380.29-95.735-377.898-76.881-374.578-58.291-371.391-39.038-367.278-19.519-362.363 115.654-323.326 224.8-248.305 307.922-137.564 345.367-90.293 373.915-39.436 393.434 15.136 412.953 69.711 425.965 127.07 432.472 187.354 435.791 228.119 434.995 264.767 430.082 297.298";

const ANCHOR_POINTS = [
  [959, 320], [615, 0], [1303, 0], [4, 620], [1914, 620],
  [448, 1218], [1470, 1218], [798, 1241], [1120, 1241],
  [798, 1790], [1120, 1790], [662, 326], [1256, 326],
  [662, 921], [1256, 921], [959, 911]
];

const FALLBACK_GRADIENT =
  "radial-gradient(circle at 45% 42%, #cf3b3d 0%, #a52d2e 42%, #4a0f10 78%, #0b0505 100%)";

const FRAG_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;
uniform float t;
uniform vec2 m;
void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * r) / r.y * 1.45;
  p += (m - 0.5) * 0.22;
  float T = t * 0.08;
  float n1 = sin(p.x * 2.4 + T) * cos(p.y * 2.1 - T * 0.8);
  float n2 = sin((p.x + p.y) * 3.1 - T * 1.2) * cos((p.x - p.y) * 2.7 + T * 0.7);
  float n3 = sin(length(p * 2.8) - T * 1.1) * 0.5 + 0.5;
  float f = clamp(0.5 + 0.28 * n1 + 0.22 * n2 + 0.16 * (n3 - 0.5), 0.0, 1.0);
  vec3 c0 = vec3(0.043, 0.020, 0.020);
  vec3 c1 = vec3(0.369, 0.082, 0.090);
  vec3 c2 = vec3(0.647, 0.176, 0.180);
  vec3 c3 = vec3(0.840, 0.245, 0.250);
  vec3 col = mix(c0, c1, smoothstep(0.18, 0.52, f));
  col = mix(col, c2, smoothstep(0.45, 0.78, f));
  col = mix(col, c3, smoothstep(0.72, 0.98, f) * 0.85);
  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT_SHADER = "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}";

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function span(v, a, b) {
  return clamp01((v - a) / (b - a));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("Parley shader compile failed:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createWebGLFluid(canvas, getPointer) {
  let gl = null;
  let prog = null;
  let buf = null;
  let uR = null;
  let uT = null;
  let uM = null;
  let contextLost = false;
  let ready = false;

  let cachedWidth = 0;
  let cachedHeight = 0;
  let mx = 0.5;
  let my = 0.5;

  const setFallback = () => {
    canvas.style.background = FALLBACK_GRADIENT;
  };

  const clearFallback = () => {
    canvas.style.background = "";
  };

  const destroyGL = () => {
    ready = false;
    if (!gl || gl.isContextLost()) {
      prog = null;
      buf = null;
      uR = null;
      uT = null;
      uM = null;
      return;
    }
    if (buf) {
      gl.deleteBuffer(buf);
      buf = null;
    }
    if (prog) {
      gl.deleteProgram(prog);
      prog = null;
    }
    uR = null;
    uT = null;
    uM = null;
  };

  const initGL = () => {
    try {
      if (!gl) {
        gl = canvas.getContext("webgl", {
          antialias: false,
          alpha: false,
          depth: false,
          stencil: false
        });
      }
    } catch (e) {
      gl = null;
    }

    if (!gl || gl.isContextLost()) {
      setFallback();
      return false;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setFallback();
      return false;
    }

    prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setFallback();
      return false;
    }

    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);

    gl.detachShader(prog, vert);
    gl.detachShader(prog, frag);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Parley program link failed:", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      prog = null;
      setFallback();
      return false;
    }

    gl.useProgram(prog);
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    uR = gl.getUniformLocation(prog, "r");
    uT = gl.getUniformLocation(prog, "t");
    uM = gl.getUniformLocation(prog, "m");

    clearFallback();
    ready = true;
    applySize(cachedWidth, cachedHeight);
    return true;
  };

  const applySize = (cssWidth, cssHeight) => {
    cachedWidth = cssWidth;
    cachedHeight = cssHeight;
    if (!ready || contextLost || !gl || gl.isContextLost()) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1) * 0.65;
    const w = Math.max(2, Math.round(cssWidth * dpr));
    const h = Math.max(2, Math.round(cssHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uR, w, h);
  };

  const draw = (timeSec, staticFrame = false) => {
    if (!ready || contextLost || !gl || gl.isContextLost()) return;
    const ptr = getPointer();
    if (staticFrame) {
      mx = 0.5;
      my = 0.5;
    } else {
      mx += (ptr.x - mx) * 0.06;
      my += (ptr.y - my) * 0.06;
    }
    gl.uniform1f(uT, staticFrame ? 12 : timeSec);
    gl.uniform2f(uM, mx, my);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    ready = false;
    setFallback();
  };

  const onContextRestored = () => {
    contextLost = false;
    if (initGL()) {
      draw(12, true);
    }
  };

  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  initGL();

  const dispose = () => {
    canvas.removeEventListener("webglcontextlost", onContextLost);
    canvas.removeEventListener("webglcontextrestored", onContextRestored);
    destroyGL();
  };

  return { applySize, draw, dispose };
}

function mountStage(stage) {
  if (stage.dataset.mounted === "1") {
    return typeof stage._parleyDispose === "function" ? stage._parleyDispose : () => {};
  }
  stage.dataset.mounted = "1";

  stage.innerHTML = `
    <div class="parley-iso-grid"></div>
    <div class="parley-iso-glow"></div>
    <div class="parley-iso-fluid-mask">
      <canvas class="parley-iso-canvas"></canvas>
    </div>
    <svg class="parley-iso-svg" viewBox="-560 -260 3038 2343" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g class="parley-iso-guides">
        <line pathLength="1000" x1="-560" y1="0" x2="2478" y2="0" />
        <line pathLength="1000" x1="-560" y1="1823.08" x2="2478" y2="1823.08" />
        <line pathLength="1000" x1="0" y1="-260" x2="0" y2="2083" />
        <line pathLength="1000" x1="1917.98" y1="-260" x2="1917.98" y2="2083" />
        <line pathLength="1000" x1="958.99" y1="-260" x2="958.99" y2="2083" />
        <line pathLength="1000" x1="-560" y1="911.54" x2="2478" y2="911.54" />
        <line pathLength="1000" x1="-320" y1="1241" x2="2238" y2="1241" />
        <line pathLength="1000" x1="-220" y1="320" x2="2138" y2="320" />
        <line pathLength="1000" x1="-220" y1="921" x2="2138" y2="921" />
        <circle class="guide-circ" pathLength="1000" cx="615" cy="620" r="615" />
        <circle class="guide-circ" pathLength="1000" cx="1303" cy="620" r="615" />
        <circle class="guide-circ" pathLength="1000" cx="662" cy="628" r="302" />
        <circle class="guide-circ" pathLength="1000" cx="1256" cy="628" r="302" />
      </g>
      <path class="parley-iso-stroke" pathLength="1000" transform="${ISO_TRANSFORM}" d="${ISO_PATH_D}" />
      <g class="parley-iso-anchors">
        ${ANCHOR_POINTS.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="14" />`).join("")}
      </g>
    </svg>
  `;

  const reducedMql = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedMql.matches;

  const maskWrap = stage.querySelector(".parley-iso-fluid-mask");
  const canvas = stage.querySelector(".parley-iso-canvas");
  const guidesGroup = stage.querySelector(".parley-iso-guides");
  const guideEls = Array.from(stage.querySelectorAll(".parley-iso-guides line, .parley-iso-guides circle"));
  const strokePath = stage.querySelector(".parley-iso-stroke");
  const anchors = Array.from(stage.querySelectorAll(".parley-iso-anchors circle"));

  let disposed = false;
  let inView = true;
  let pageVisible = !document.hidden;
  let rafId = 0;
  let pointerRaf = 0;
  let elapsedOffset = 0;
  let runStart = performance.now();

  const pointer = { x: 0.5, y: 0.5 };
  let stageRect = null;
  let rectDirty = true;

  const prevGuides = new Array(guideEls.length).fill("");
  let prevStrokeOffset = "";
  let prevStrokeOpacity = "";
  let prevFillOpacity = "";
  let prevGuidesOpacity = "";
  let prevAnchorOpacity = "";

  const measureRect = () => {
    stageRect = stage.getBoundingClientRect();
    rectDirty = false;
    return stageRect;
  };

  const invalidateRect = () => {
    rectDirty = true;
  };

  const flushPointerVars = () => {
    pointerRaf = 0;
    if (disposed) return;
    if (pointer.x === 0.5 && pointer.y === 0.5) {
      stage.style.setProperty("--mx", "0");
      stage.style.setProperty("--my", "0");
      return;
    }
    stage.style.setProperty("--mx", ((pointer.x - 0.5) * 2).toFixed(3));
    stage.style.setProperty("--my", ((0.5 - pointer.y) * 2).toFixed(3));
  };

  const schedulePointerVars = () => {
    if (!pointerRaf && !disposed) {
      pointerRaf = requestAnimationFrame(flushPointerVars);
    }
  };

  const onPointerEnter = () => {
    measureRect();
  };

  const onPointerMove = (e) => {
    const r = rectDirty || !stageRect ? measureRect() : stageRect;
    if (!r.width || !r.height) return;
    pointer.x = clamp01((e.clientX - r.left) / r.width);
    pointer.y = clamp01(1 - (e.clientY - r.top) / r.height);
    if (!reduced) {
      schedulePointerVars();
    }
  };

  const onPointerLeave = () => {
    pointer.x = 0.5;
    pointer.y = 0.5;
    if (!reduced) {
      schedulePointerVars();
    }
  };

  stage.addEventListener("pointerenter", onPointerEnter, { passive: true });
  stage.addEventListener("pointermove", onPointerMove, { passive: true });
  stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
  window.addEventListener("scroll", invalidateRect, { passive: true });

  const fluid = createWebGLFluid(canvas, () => pointer);

  const syncCanvasSize = (width, height) => {
    const w = width || canvas.clientWidth || stage.clientWidth || 320;
    const h = height || canvas.clientHeight || stage.clientHeight || 200;
    fluid.applySize(w, h);
    if (reduced) {
      fluid.draw(0, true);
    }
  };

  let ro = null;
  if ("ResizeObserver" in window) {
    ro = new ResizeObserver((entries) => {
      rectDirty = true;
      const entry = entries[entries.length - 1];
      if (!entry) return;
      const cr = entry.contentRect;
      if (cr && cr.width > 0 && cr.height > 0) {
        syncCanvasSize(cr.width, cr.height);
      }
    });
    ro.observe(stage);
  }
  syncCanvasSize();

  const CYCLE_MS = 7600;

  const paintTimeline = (k) => {
    const gIn = easeOutCubic(span(k, 0.0, 0.22));
    const gOut = span(k, 0.86, 0.98);
    const guideDraw = gIn * (1 - gOut);

    for (let i = 0; i < guideEls.length; i++) {
      const stagger = easeOutCubic(span(k, i * 0.012, 0.22 + i * 0.012));
      const dash = String((1000 * (1 - stagger)).toFixed(1));
      if (prevGuides[i] !== dash) {
        prevGuides[i] = dash;
        guideEls[i].style.strokeDashoffset = dash;
      }
    }

    const mIn = easeOutCubic(span(k, 0.14, 0.48));
    const mOut = span(k, 0.88, 0.99);
    const strokeOffset = String((1000 * (1 - mIn)).toFixed(1));
    if (prevStrokeOffset !== strokeOffset) {
      prevStrokeOffset = strokeOffset;
      strokePath.style.strokeDashoffset = strokeOffset;
    }
    const strokeOpacity = String((0.92 * (1 - mOut)).toFixed(3));
    if (prevStrokeOpacity !== strokeOpacity) {
      prevStrokeOpacity = strokeOpacity;
      strokePath.style.opacity = strokeOpacity;
    }

    const fillIn = easeOutCubic(span(k, 0.42, 0.62));
    const fillOut = easeOutCubic(span(k, 0.84, 0.96));
    const fillOpacityVal = fillIn * (1 - fillOut);
    const fillOpacity = String(fillOpacityVal.toFixed(3));
    if (prevFillOpacity !== fillOpacity) {
      prevFillOpacity = fillOpacity;
      maskWrap.style.opacity = fillOpacity;
    }

    const guidesOpacity = String((guideDraw * (1 - fillOpacityVal * 0.58)).toFixed(3));
    if (prevGuidesOpacity !== guidesOpacity) {
      prevGuidesOpacity = guidesOpacity;
      guidesGroup.style.opacity = guidesOpacity;
    }

    const anchorIn = easeOutCubic(span(k, 0.28, 0.5));
    const anchorOut = easeOutCubic(span(k, 0.62, 0.82));
    const anchorOpacity = String((anchorIn * (1 - anchorOut * 0.72) * (1 - mOut)).toFixed(3));
    if (prevAnchorOpacity !== anchorOpacity) {
      prevAnchorOpacity = anchorOpacity;
      for (let i = 0; i < anchors.length; i++) {
        anchors[i].style.opacity = anchorOpacity;
      }
    }
  };

  const renderStaticSettled = () => {
    stage.style.setProperty("--mx", "0");
    stage.style.setProperty("--my", "0");
    fluid.draw(0, true);
    paintTimeline(0.68);
  };

  const stopLoop = () => {
    if (rafId) {
      elapsedOffset += performance.now() - runStart;
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (now) => {
    if (disposed || reduced || !inView || !pageVisible) {
      if (rafId) {
        elapsedOffset += now - runStart;
        rafId = 0;
      }
      return;
    }
    const elapsed = elapsedOffset + (now - runStart);
    fluid.draw(elapsed / 1000 + 10, false);
    paintTimeline((elapsed % CYCLE_MS) / CYCLE_MS);
    rafId = requestAnimationFrame(tick);
  };

  const syncLoop = () => {
    if (disposed) return;
    if (reduced) {
      stopLoop();
      renderStaticSettled();
      return;
    }
    if (inView && pageVisible) {
      if (!rafId) {
        runStart = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    } else {
      stopLoop();
    }
  };

  const onVisibilityChange = () => {
    pageVisible = !document.hidden;
    syncLoop();
  };

  const onReducedChange = (e) => {
    reduced = e.matches;
    syncLoop();
  };

  document.addEventListener("visibilitychange", onVisibilityChange);
  if (typeof reducedMql.addEventListener === "function") {
    reducedMql.addEventListener("change", onReducedChange);
  } else if (typeof reducedMql.addListener === "function") {
    reducedMql.addListener(onReducedChange);
  }

  let io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(stage);
  }

  if (reduced) {
    renderStaticSettled();
  } else {
    syncLoop();
  }

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stopLoop();
    if (pointerRaf) {
      cancelAnimationFrame(pointerRaf);
      pointerRaf = 0;
    }
    if (io) {
      io.disconnect();
      io = null;
    }
    if (ro) {
      ro.disconnect();
      ro = null;
    }
    stage.removeEventListener("pointerenter", onPointerEnter);
    stage.removeEventListener("pointermove", onPointerMove);
    stage.removeEventListener("pointerleave", onPointerLeave);
    window.removeEventListener("scroll", invalidateRect);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    if (typeof reducedMql.removeEventListener === "function") {
      reducedMql.removeEventListener("change", onReducedChange);
    } else if (typeof reducedMql.removeListener === "function") {
      reducedMql.removeListener(onReducedChange);
    }
    fluid.dispose();
    delete stage.dataset.mounted;
    delete stage._parleyDispose;
  };

  stage._parleyDispose = dispose;
  return dispose;
}

export function disposeParleyIsoStages(root = document) {
  root.querySelectorAll(".parley-iso-stage").forEach((stage) => {
    if (typeof stage._parleyDispose === "function") {
      stage._parleyDispose();
    }
  });
}

export function mountParleyIsoStages(root = document) {
  const disposers = [];
  root.querySelectorAll(".parley-iso-stage").forEach((stage) => {
    const d = mountStage(stage);
    if (typeof d === "function") disposers.push(d);
  });
  return () => {
    disposers.forEach((d) => d());
  };
}
