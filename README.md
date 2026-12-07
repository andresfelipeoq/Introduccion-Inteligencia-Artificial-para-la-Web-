<div align="center">

# Introducción a la Inteligencia Artificial para la Web

**Sitio web interactivo sobre conceptos de IA, servicios en la nube, chatbots y uso responsable, con ejemplos que se pueden manipular.**

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero

[Visita mis cursos completos en YouTube](https://www.youtube.com/@TecnicosUdeCaldas)

</div>

---

## Descripción

Página web dinámica y responsive, en azul claro y blanco, donde cada módulo es un botón desplegable. Cada tema incluye una explicación, cómo se aplica y por qué seguirá siendo importante hacia el futuro. Varios temas incorporan ejemplos interactivos.

## Módulos

| N.º | Módulo | Ejemplos interactivos |
|---|---|---|
| 1 | Conceptos básicos de la inteligencia artificial aplicada a la web | Clasificador IA, machine learning y deep learning; motor de recomendación; identificación de IA en la web |
| 2 | Servicios y herramientas de IA en la nube | Simulador de solicitud a una API, análisis de texto con voz sintética, analizador de sentimiento |
| 3 | Chatbots e interacción inteligente con usuarios | Chatbot de preguntas frecuentes con detección de intención |
| 4 | Buenas prácticas y uso responsable de la IA en la web | Anonimizador de datos personales, simulador de sesgo, lista de ética, casos de uso indebido |

## Tecnologías utilizadas

Proyecto construido con **HTML5**, **CSS3** y **JavaScript** puro, sin librerías ni frameworks.

### HTML

| Elemento | Uso |
|---|---|
| `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>` | Estructura base del documento |
| `<meta charset>` y `<meta name="viewport">` | Codificación y diseño responsive |
| `<title>`, `<link>`, `<script src>` | Título, hoja de estilos, fuentes y script |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetas semánticas |
| `<h1>`, `<h2>`, `<h3>`, `<p>`, `<span>`, `<b>`, `<pre>`, `<strong>` | Títulos, texto y código |
| `<a>`, `<button>`, `<input>`, `<select>`, `<textarea>`, `<label>`, `<output>` | Enlaces, botones y controles de formulario |
| `<canvas>` | Fondo animado de la cabecera |
| Atributos `aria-expanded`, `aria-controls`, `aria-label`, `aria-live`, `aria-hidden` | Accesibilidad |
| Atributos `data-*`, `id`, `class`, `type`, `min`, `max`, `step` | Datos personalizados, identificación y controles |

### CSS

- **Selectores:** de elemento, de clase, de id, de atributo (`[aria-expanded=true]`), descendiente, hijo y `:not()`, y pseudoclases como `:hover`, `:focus-visible` y `:first-child`.
- **Pseudoelementos:** `::before` y `::after` para fondos y efectos de foco.
- **Variables personalizadas** en `:root` (`--bg`, `--ink`, `--a`, `--b`, `--d`, `--soft`, `--line`) usadas con `var()`.
- **Diseño:** Flexbox, CSS Grid (`repeat`, `auto-fill`, `minmax`), `position` (`sticky`, `relative`, `absolute`) y `overflow`.
- **Responsive:** `@media (max-width)` y la función `clamp()` para tamaños de texto.
- **Efectos:** `transition`, `transform`, `linear-gradient`, `radial-gradient`, `color-mix()`, `backdrop-filter`, `box-shadow`, `border-radius`, texto con degradado (`background-clip: text`), animaciones con `@keyframes` y `grid-template-rows` animado para el despliegue.
- **Accesibilidad:** `@media (prefers-reduced-motion)` y `accent-color` en controles.
- **Fuentes:** Google Fonts con tipografías alternativas.

### JavaScript

- **Variables y constantes:** `const` y `let`.
- **Estructuras de datos:** objetos y arreglos anidados en la constante `C` y un objeto `DEMOS` con una función por cada ejemplo interactivo.
- **Funciones:** funciones flecha y funciones declaradas.
- **Cadenas:** plantillas literales (template literals) y expresiones regulares.
- **Arreglos:** `map`, `forEach`, `join`, `includes`, `Array.from`.
- **DOM:** `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `classList.toggle`, `dataset`, `setAttribute`, `innerHTML`, `textContent`, `style.setProperty`, `createElement`, `appendChild` y `scrollIntoView`.
- **Eventos:** `addEventListener` (`click`, `input`, `change`, `mousemove`, `resize`) con delegación de eventos.
- **Observadores:** `IntersectionObserver` para revelar elementos al aparecer en pantalla.
- **Canvas API:** `getContext("2d")`, `clearRect`, `arc`, `moveTo`, `lineTo` y `requestAnimationFrame`.
- **Cálculo y texto:** `Math.max`, `Math.min`, `Math.hypot`, `toFixed`, `reduce`, `sort`, expresiones regulares (`match`, `replace`), `normalize` y `JSON.stringify`, usados en la similitud del coseno, el análisis de sentimiento, la anonimización y las respuestas simuladas.
- **API del navegador:** `speechSynthesis` con `SpeechSynthesisUtterance` para la voz sintética y `setTimeout` para simular la respuesta del chatbot.
- **Otros:** `setInterval`, `clearInterval`, `matchMedia` y una función `esc` que escapa caracteres especiales antes de insertar texto.

## Estructura

```text
introduccion-ia-web/
├── index.html     Estructura de la página
├── styles.css     Estilos, variables y diseño responsive
├── script.js      Contenido de los módulos y ejemplos interactivos
└── README.md      Documentación
```

## Editar el contenido

El texto está en la constante `C` de `script.js`. Cada tema tiene esta forma, y el último valor, opcional, es el nombre de un ejemplo interactivo definido en `DEMOS`:

```js
L("Nombre del tema", "Qué es", "Cómo se aplica", "Por qué importa hacia el futuro", "nombreDelEjemplo")
```

---

<div align="center">

*La mejor IA para la web es la que ayuda sin dejar de rendir cuentas.*

</div>
