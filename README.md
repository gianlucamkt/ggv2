# Gianluca Gallerani — Dirección Creativa (v2)

Sitio portfolio de **Gianluca Gallerani** — Dirección Creativa, Estrategia, Universos de Marca, Campañas y Proyectos Audiovisuales (*Sprezzatura & peso espeso* desde Mendoza para el mundo).

## Características principales

- **Hero Reel interactivo en Canvas** (`hero-reel.js`): recorrido visual animado con selector de etapas, control de cámara y sincronización con el header.
- **Modo Editorial / Modo Sin Filtro** (`app.js` + `data/i18n.js`): transformación completa de la web (paleta, tono de voz, notas del director y retrato) en **ES / EN**.
- **10 Casos Vivos interactivos** (`cases/<proyecto>/`): presentaciones vivas integradas en full-viewport takeover con comunicación `postMessage`, ficha de dirección creativa y sincronización bilingüe / *Sin Filtro*:
  - **Estancia Vigil** · **ARDA** · **Chipirón** · **Parley** *(con stage WebGL + trazado animado del isotipo en `parley-iso-stage.js`)*
  - **Chapas** · **Sócrates** · **CHAMA** · **El Vaqueano** · **BOX Arquitectura** · **Mr. Pedro**
- **Archivo completo & Grilla de Clientes** (`data/projects.js`): 25 proyectos y 23 marcas con filtros por disciplina, preview flotante y lightbox.

## Estructura del proyecto

```text
├── index.html             # Estructura principal y secciones editoriales
├── styles.css             # Sistema visual (Cinema Black / Editorial White / Sin Filtro)
├── app.js                 # Estado, i18n, renderizado, modales, lightbox y bridge de casos vivos
├── hero-reel.js           # Reel animado en Canvas del encabezado
├── parley-iso-stage.js    # Stage WebGL + trazado SVG animado para Parley
├── data/
│   ├── projects.js        # Catálogo de proyectos, capítulos, media y clientes
│   └── i18n.js            # Diccionario bilingüe ES/EN (Editorial & Sin Filtro)
├── assets/                # Imágenes y SVGs de portada/galerías
└── cases/                 # 10 casos vivos autocontenidos (HTML + fuentes + assets)
```

## Desarrollo local

Proyecto 100% estático (HTML, CSS y ES Modules nativos, sin build step). Podés levantarlo con cualquier servidor HTTP local:

```bash
python -m http.server 8080
```

Luego abrí `http://localhost:8080` en el navegador.
