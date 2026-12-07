const L = (n, q, a, f, d) => [n, q, a, f, d];
const C = {
1:{n:"Introducción a la Inteligencia Artificial para la Web",yt:"https://www.youtube.com/@TecnicosUdeCaldas",code:'const r = await fetch("/api/sentimiento", {\n  method: "POST",\n  body: JSON.stringify({ texto })\n});',u:[
{id:"m1",m:"Módulo 1 · Conceptos básicos",t:"Módulo 1: Conceptos básicos de la inteligencia artificial aplicada a la web",i:"Qué es la IA, en qué se diferencia del machine learning y del deep learning, y dónde ya está presente en la web que usas todos los días.",s:[["Temas",[
L("Definición y alcance de la inteligencia artificial en entornos digitales","La inteligencia artificial es el conjunto de técnicas que permiten a un sistema realizar tareas que normalmente requieren inteligencia humana: entender lenguaje, reconocer imágenes, recomendar, decidir o generar contenido. En la web actúa en el servidor, en servicios en la nube y cada vez más dentro del propio navegador.","El alcance va de funciones pequeñas (autocompletar una búsqueda) a sistemas completos (asistentes que conversan, buscan información y ejecutan acciones por ti). Un desarrollador web no necesita crear modelos desde cero: aprende a elegirlos, conectarlos y supervisarlos.","Los agentes de IA y los modelos multimodales (texto, voz, imagen y video) harán que muchas interfaces sean conversacionales y personalizadas; entender sus capacidades y límites será una competencia básica de todo equipo web."),
L("Diferencias entre IA, machine learning y deep learning","La IA es el campo más amplio. El machine learning es una parte donde el sistema aprende patrones a partir de ejemplos en lugar de seguir reglas escritas a mano. El deep learning es una parte del machine learning que usa redes neuronales de muchas capas y logra resultados muy buenos en imágenes, voz y lenguaje.","Piensa en tres círculos: el mayor es la IA, dentro está el machine learning y dentro de este el deep learning. Un filtro por palabras prohibidas es IA por reglas; un detector de fraude entrenado con datos es machine learning; un modelo que genera texto es deep learning. Clasifica los ejemplos abajo.","Los modelos de lenguaje y de imágenes se han vuelto la base de muchas aplicaciones; saber distinguir cuándo basta una regla simple y cuándo se necesita un modelo evita sobrecostos y errores.","clasif"),
L("Principales aplicaciones actuales de IA en la web","Motores de recomendación (qué ver, leer o comprar), asistentes virtuales y chatbots, sistemas de búsqueda que entienden la intención y no solo las palabras, y análisis de datos que detectan patrones, fraudes o tendencias en tiempo real.","Un recomendador convierte tus gustos en un vector y lo compara con el catálogo para ordenar sugerencias. Mueve los controles y mira cómo cambia el ranking de cursos.","La búsqueda conversacional con respuestas generadas, apoyada en tus propios documentos (RAG), y la personalización en tiempo real serán el estándar; también aumentará la responsabilidad por explicar por qué se recomienda algo.","recom"),
L("Actividad práctica: aplicaciones web con IA y su impacto en la experiencia","Consiste en revisar sitios y aplicaciones que usas, identificar qué funciones incorporan IA y analizar cómo cambian la experiencia del usuario: tiempo ahorrado, personalización, errores y confianza.","Para cada función pregúntate: qué dato usa, qué decide, qué pasa si se equivoca y si la persona puede corregirla. Marca en el ejemplo cuáles funciones usan IA.","La IA invisible dentro de cada interfaz exigirá diseñar la confianza: avisar cuando algo es automático, permitir corregirlo y medir el impacto real en las personas.","ident")]]]},
{id:"m2",m:"Módulo 2 · Servicios en la nube",t:"Módulo 2: Servicios y herramientas de IA en la nube",i:"Cómo usar la inteligencia artificial de otros mediante APIs, sin entrenar modelos propios.",s:[["Temas",[
L("Introducción a APIs y servicios accesibles de IA","Una API es un contrato por el cual tu aplicación envía una solicitud a un servicio y recibe una respuesta, normalmente en formato JSON. Los grandes proveedores ofrecen IA lista para usar: Google Cloud AI, los servicios de IA de Microsoft Azure (antes Cognitive Services), OpenAI e IBM Watson (hoy parte de watsonx).","El flujo es siempre igual: obtener una clave, enviar la solicitud con fetch, leer la respuesta y mostrarla. La clave secreta nunca va en el código del navegador: se guarda en un servidor propio que hace de intermediario. Prueba una solicitud simulada.","Los proveedores y los nombres cambian rápido; lo estable es el patrón. Los estándares abiertos para conectar modelos con herramientas y datos (como MCP) y los modelos de menor costo hacen más fácil cambiar de proveedor.","api"),
L("Servicios básicos de procesamiento de texto, voz e imagen","Texto: clasificar, resumir, traducir y extraer entidades. Voz: convertir voz en texto y texto en voz. Imagen: reconocer objetos, leer texto (OCR) y describir imágenes. Todos se consumen como APIs, y varios ya existen dentro del navegador.","El navegador incluye la API Web Speech para voz sintética. Escribe un texto, mira las palabras clave que se extraen y pulsa para escucharlo con la voz de tu dispositivo.","La entrada y salida por voz e imagen hará las páginas más accesibles; también obliga a cuidar la privacidad de lo que se graba y se sube a un servicio externo.","texto"),
L("Actividad práctica: detección de sentimientos en texto desde una aplicación web","Es una tarea de clasificación: dado un comentario, el servicio responde si el sentimiento es positivo, negativo o neutro, a veces con un puntaje de confianza. Sirve para analizar opiniones, reseñas y mensajes de soporte.","En una app real, un formulario envía el texto con fetch a tu servidor, que consulta la API de IA y devuelve el resultado. Aquí verás la idea con un analizador sencillo basado en un diccionario de palabras.","Los modelos actuales entienden contexto, ironía y varios idiomas, y devuelven también la razón de su decisión; aun así, conviene revisar muestras con personas antes de automatizar decisiones.","sent")]]]},
{id:"m3",m:"Módulo 3 · Chatbots",t:"Módulo 3: Chatbots e interacción inteligente con usuarios",i:"Cómo se diseña, se construye y se integra un asistente conversacional en una página web.",s:[["Temas",[
L("Principios y arquitectura básica de un chatbot","Un chatbot recibe un mensaje, lo interpreta y responde. Sus piezas son el flujo conversacional (el recorrido de la charla), el procesamiento del lenguaje natural (detectar la intención y las entidades, como una fecha o un producto) y la gestión de respuestas (elegir, redactar y, si hace falta, consultar un sistema externo).","Primero se listan las intenciones más frecuentes, se escriben frases de ejemplo para cada una y se define una respuesta de respaldo cuando el bot no entiende. Siempre debe existir una salida hacia una persona.","Los chatbots basados en modelos de lenguaje combinan conversación abierta con datos propios y ejecutan acciones (agendar, consultar un pedido); por eso necesitan límites claros, permisos mínimos y supervisión."),
L("Plataformas y lenguajes recomendados","Dialogflow (Google) permite definir intenciones y entidades con una interfaz visual; Rasa es de código abierto y se instala en tus propios servidores; Bot Framework de Microsoft y sus servicios relacionados evolucionan con frecuencia, por lo que conviene revisar la documentación vigente. La integración se hace con JavaScript, Python o Node.js mediante APIs y widgets.","Para aprender, empieza con una plataforma gratuita o de código abierto y un servidor sencillo en Node.js o Python; para producción evalúa costos, idiomas, privacidad de los datos y facilidad de mantenimiento.","Las plataformas se orientan a agentes que usan modelos de lenguaje y herramientas; saber comparar opciones y evitar quedar atado a un solo proveedor será parte del criterio profesional."),
L("Proceso de implementación","Tres pasos: 1) diseñar el flujo conversacional (objetivos, intenciones, mensajes de bienvenida y de error); 2) configurar la plataforma elegida (intenciones, entidades, respuestas y pruebas); 3) integrar el bot en una página web con un widget o con tu propio código que llame a la API.","Se prueba con personas reales, se revisan las conversaciones donde el bot falló y se mejora en ciclos cortos. Se mide la tasa de resolución, la satisfacción y cuántas veces se pasa a una persona.","La evaluación continua con conjuntos de pruebas de conversaciones y la observabilidad de los agentes serán tan importantes como el código."),
L("Actividad práctica: chatbot básico de preguntas frecuentes","Construir un asistente que responda preguntas frecuentes y muestre la información dentro de una página web, con respuestas rápidas y un mensaje de respaldo.","El ejemplo funciona sin conexión: detecta la intención por palabras clave, responde y muestra qué intención eligió. Prueba con saludos, horarios, costo, certificado o contenido; también escribe algo que no entienda.","Pasar de reglas a modelos de lenguaje mejora la comprensión, pero las reglas siguen siendo útiles para respuestas críticas, legales o de precisión exacta.","chat")]]]},
{id:"m4",m:"Módulo 4 · Uso responsable",t:"Módulo 4: Buenas prácticas y uso responsable de la IA en la web",i:"Cómo proteger a las personas y construir sistemas inteligentes en los que se pueda confiar.",s:[["Temas",[
L("Privacidad y protección de datos en aplicaciones que usan IA","Cuando una aplicación envía texto, voz o imágenes a un servicio de IA, esos datos pueden contener información personal. La protección se basa en minimizar lo que se recoge, pedir consentimiento, cifrar, limitar el acceso y definir cuánto tiempo se conservan.","Antes de enviar un texto a una API se pueden enmascarar correos, teléfonos y documentos. Prueba el detector. En Colombia aplica la Ley 1581 de 2012 de protección de datos personales, y otras regiones tienen normas como el RGPD.","Las normas sobre IA, como la Ley de IA de la Unión Europea con aplicación escalonada entre 2025 y 2027, y la tendencia a procesar datos en el propio dispositivo harán de la privacidad un requisito de diseño.","priv"),
L("Identificación de riesgos de sesgos algorítmicos y malas prácticas","Un sesgo algorítmico aparece cuando un sistema trata peor a ciertos grupos, casi siempre porque los datos de entrenamiento los representan poco o reflejan prejuicios del pasado. Otras malas prácticas son usar datos sin permiso, ocultar que hay IA y confiar ciegamente en sus resultados.","Se detecta midiendo el rendimiento por grupos y no solo el promedio general. Mueve el control y observa cómo cambia la precisión para cada grupo en esta simulación ilustrativa.","Las auditorías de sesgo, los conjuntos de datos más diversos y la evaluación continua serán obligatorios en aplicaciones que afectan empleo, crédito, salud o educación.","sesgo"),
L("Principios de transparencia y ética en la integración de soluciones inteligentes","Transparencia: decir cuándo se usa IA, qué datos se emplean y cuáles son sus límites. Ética: justicia, responsabilidad, seguridad, privacidad y supervisión humana. La persona debe poder entender, corregir y reclamar.","Evalúa tu proyecto con una lista corta de prácticas esenciales: aviso de IA, explicación de datos, consentimiento, revisión por grupos, supervisión humana y canal de reclamos.","Las etiquetas para contenido generado por IA, la explicabilidad y los marcos de gobernanza de IA serán parte de cualquier entrega profesional.","etica"),
L("Actividad práctica: caso de uso indebido de IA y medidas correctivas","Consiste en analizar un caso de uso indebido, identificar qué falló (datos, diseño, supervisión o intención) y proponer medidas para corregirlo y evitar que se repita.","Revisa tres escenarios inspirados en situaciones reales y compara sus medidas correctivas. Luego elige un caso y redacta tu propuesta con responsables, plazos e indicadores.","Saber analizar incidentes y proponer salidas concretas es una habilidad que las organizaciones buscan para gobernar la IA de forma segura.","caso")]]]}
]}
};
const $ = id => document.getElementById(id), menu = $("menu"), cont = $("contenido"), q = $("buscar");
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const card = t => `<div class="item${t[4]?" dm":""}" data-t="${esc((t[0]+" "+t[1]+" "+t[2]+" "+t[3]).toLowerCase())}"><b>${esc(t[0])}</b>${esc(t[1])}<span class="apl"><i>Cómo se aplica</i>${esc(t[2])}</span><span class="fut"><i>Hacia el futuro</i>${esc(t[3])}</span>${t[4]?`<div class="demo" data-demo="${t[4]}"></div>`:""}</div>`;
let cur = 1;
function set(id, open, scroll){
  document.getElementById("p-"+id).classList.toggle("abierto", open);
  menu.querySelector(`[data-id="${id}"]`).setAttribute("aria-expanded", open);
  if(open && scroll) document.getElementById("p-"+id).scrollIntoView({block:"start"});
}
const todas = f => C[cur].u.forEach(u => f(u.id));
function toggle(id){const open=!$("p-"+id).classList.contains("abierto");todas(i=>set(i,false));set(id,open,true)}
function mostrar(c){
  cur = c; const D = C[c]; document.body.dataset.c = c; q.value = "";
  document.querySelectorAll(".curso").forEach(b => b.setAttribute("aria-pressed", b.dataset.c == c));
  $("yt").href = D.yt; tipear(D.code);
  menu.innerHTML = D.u.map(u => `<button class="tab" type="button" data-id="${u.id}" aria-expanded="false" aria-controls="p-${u.id}">${u.m}</button>`).join("");
  cont.innerHTML = D.u.map(u => `<article class="panel" id="p-${u.id}"><header data-id="${u.id}"><h2>${u.t}</h2><span class="mas" aria-hidden="true">+</span></header><div class="cuerpo"><div><div class="inner"><p class="intro">${u.i}</p>${u.s.map(g=>`<h3>${g[0]}</h3><div class="grid">${g[1].map(card).join("")}</div>`).join("")}</div></div></div></article>`).join("");
  set(D.u[0].id, true); fxColor(); document.querySelectorAll(".demo").forEach(d => DEMOS[d.dataset.demo](d)); document.querySelectorAll(".item").forEach((i,k)=>{i.style.transitionDelay=(k%4)*70+"ms";io.observe(i)});
}
menu.addEventListener("click", e => {const b=e.target.closest(".tab");if(b)toggle(b.dataset.id)});
cont.addEventListener("click", e => {const h=e.target.closest("header[data-id]");if(h)toggle(h.dataset.id)});
document.querySelectorAll(".curso").forEach(b => b.onclick = () => mostrar(+b.dataset.c));
$("abrirTodo").onclick = () => todas(i => set(i, true));
$("cerrarTodo").onclick = () => todas(i => set(i, false));
q.addEventListener("input", () => {
  const v = q.value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(i => i.classList.toggle("hide", !!v && !i.dataset.t.includes(v)));
  if(v) todas(i => set(i, document.querySelectorAll(`#p-${i} .item:not(.hide)`).length > 0));
});
// Ejemplos interactivos
const DEMOS = {
clasif(el){
  const E = [["Un filtro que bloquea correos según una lista fija de palabras prohibidas","ia","Es IA por reglas: no aprende de datos, sigue instrucciones escritas por una persona."],["Un sistema que aprende a detectar fraude revisando miles de transacciones etiquetadas","ml","Es machine learning: aprende patrones a partir de ejemplos."],["Un modelo que reconoce rostros en fotos con una red neuronal de muchas capas","dl","Es deep learning: redes neuronales profundas que aprenden representaciones complejas."],["Un recomendador que ajusta sugerencias según lo que compraron usuarios parecidos","ml","Es machine learning: filtrado colaborativo aprendido de datos de uso."],["Un asistente que genera texto con un modelo de lenguaje enorme","dl","Es deep learning: los modelos de lenguaje son redes neuronales profundas."],["Un chatbot que responde con un árbol de decisión escrito a mano","ia","Es IA por reglas: sigue un guion definido, sin aprender."]];
  let i = 0, s = 0;
  const d = () => {el.innerHTML = `<p class="nt">Ejemplo ${i+1} de ${E.length} · aciertos: ${s}</p><p class="pv">${E[i][0]}</p><div class="ctl"><button type="button" class="chip" data-r="ia">IA por reglas</button><button type="button" class="chip" data-r="ml">Machine learning</button><button type="button" class="chip" data-r="dl">Deep learning</button></div><p class="rs"></p>`;
    el.querySelectorAll(".chip").forEach(b => b.onclick = () => {const ok = b.dataset.r === E[i][1]; if(ok) s++;
      el.querySelector(".rs").innerHTML = `${ok ? "Correcto." : "No exactamente."} ${E[i][2]} <button type="button" class="chip on nx">${i < E.length-1 ? "Siguiente" : "Reiniciar"}</button>`;
      el.querySelectorAll(".chip[data-r]").forEach(x => x.disabled = true);
      el.querySelector(".nx").onclick = () => {i = (i+1) % E.length; if(!i) s = 0; d()}})};
  d();
},
recom(el){
  const T = ["Programación","Diseño","Datos","Negocios"], K = [["Curso de Python para la web",[9,2,5,1]],["Curso de diseño de interfaces",[2,9,1,2]],["Curso de análisis de datos",[5,1,9,3]],["Curso de marketing digital",[1,4,3,9]],["Curso de desarrollo web con JavaScript",[9,5,2,1]],["Curso de analítica para negocios",[2,1,7,8]]];
  el.innerHTML = `<div class="ctl">${T.map((t,i) => `<label>${t} <input type="range" min="0" max="10" value="${[8,2,6,1][i]}"></label>`).join("")}</div><div class="rk"></div><p class="nt">Cada curso y tu perfil son vectores; el motor ordena por similitud del coseno, la idea base de muchos recomendadores reales.</p>`;
  const up = () => {const u = [...el.querySelectorAll("input")].map(x => +x.value), n = v => Math.hypot(...v) || 1;
    const r = K.map(([t,v]) => [t, v.reduce((s,x,i) => s + x*u[i], 0) / (n(v)*n(u))]).sort((a,b) => b[1] - a[1]);
    el.querySelector(".rk").innerHTML = r.map(([t,s]) => `<div class="bar"><span>${t}</span><div class="tr"><i style="width:${Math.round(s*100)}%"></i></div><em>${Math.round(s*100)} %</em></div>`).join("")};
  el.addEventListener("input", up); up();
},
ident(el){
  const F = [["Autocompletado del buscador que predice lo que vas a escribir",1],["Contador de visitas en el pie de la página",0],["Sugerencias de videos según lo que viste antes",1],["Menú desplegable de navegación",0],["Traducción automática de una página completa",1],["Filtro que separa correos legítimos de spam",1]];
  el.innerHTML = `<p class="nt">Marca las funciones que crees que usan IA y pulsa Comprobar.</p>` + F.map(f => `<label class="sq"><span>${f[0]}</span><input type="checkbox"></label>`).join("") + `<div class="ctl"><button type="button" class="chip on">Comprobar</button></div><p class="rs"></p>`;
  el.querySelector(".chip").onclick = () => {let ok = 0; el.querySelectorAll("input").forEach((c,i) => {if(c.checked === !!F[i][1]) ok++});
    el.querySelector(".rs").innerHTML = `Aciertos: <b>${ok}</b> de ${F.length}. Usan IA: el autocompletado, las sugerencias, la traducción y el filtro de spam. El contador y el menú son lógica fija, sin aprendizaje. Piensa cómo cada función cambia la experiencia: ahorra tiempo y personaliza, pero también puede equivocarse o encerrarte en una burbuja.`};
},
api(el){
  el.innerHTML = `<div class="ctl col"><select data-k="s" aria-label="Servicio"><option value="sentimiento">POST /v1/sentimiento</option><option value="traduccion">POST /v1/traduccion</option><option value="resumen">POST /v1/resumen</option></select><input type="text" value="Me encantó la atención del curso" data-k="t" aria-label="Texto de entrada"></div><div class="ctl"><button type="button" class="chip on">Enviar solicitud simulada</button></div><pre class="cd"></pre><p class="nt">Respuesta simulada con fines didácticos: no se contacta ningún servicio real.</p>`;
  const g = k => el.querySelector(`[data-k=${k}]`).value, pre = el.querySelector("pre");
  const run = () => {const s = g("s"), t = g("t"), R = {sentimiento:{etiqueta:"positivo",confianza:.93}, traduccion:{texto:"I loved the course's service (traducción simulada)"}, resumen:{resumen:t.split(" ").slice(0,6).join(" ") + "..."}}[s];
    pre.textContent = `const respuesta = await fetch("https://api.ejemplo.com/v1/${s}", {\n  method: "POST",\n  headers: { "Authorization": "Bearer TU_CLAVE", "Content-Type": "application/json" },\n  body: JSON.stringify({ texto: ${JSON.stringify(t)} })\n});\n\n// Estado 200 OK\n${JSON.stringify(R, null, 2)}`};
  el.querySelector(".chip").onclick = run; run();
},
texto(el){
  el.innerHTML = `<textarea data-k="t" aria-label="Texto">La inteligencia artificial permite analizar texto, voz e imagen. La voz sintética convierte el texto en audio y el análisis de texto extrae palabras clave.</textarea><div class="ctl"><button type="button" class="chip on" data-a="v">Leer en voz alta</button><button type="button" class="chip" data-a="p">Detener</button></div><p class="rs"></p>`;
  const t = el.querySelector("textarea"), rs = el.querySelector(".rs"), SW = ["para","como","entre","sobre","esta","este","pero","también"];
  const up = () => {const w = (t.value.toLowerCase().match(/[a-záéíóúñü]{4,}/g) || []).filter(x => !SW.includes(x)), f = {}; w.forEach(x => f[x] = (f[x] || 0) + 1);
    const top = Object.entries(f).sort((a,b) => b[1] - a[1]).slice(0,5).map(x => x[0] + " (" + x[1] + ")").join(", ");
    rs.innerHTML = `Palabras: <b>${t.value.trim() ? t.value.trim().split(/\s+/).length : 0}</b> · Caracteres: <b>${t.value.length}</b> · Palabras clave: ${top || "ninguna"}`};
  t.addEventListener("input", up); up();
  el.querySelector("[data-a=v]").onclick = () => {if(!("speechSynthesis" in window)){rs.textContent = "Tu navegador no ofrece síntesis de voz."; return} speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.value); u.lang = "es-ES"; speechSynthesis.speak(u)};
  el.querySelector("[data-a=p]").onclick = () => {if("speechSynthesis" in window) speechSynthesis.cancel()};
},
sent(el){
  const P = "excelente bueno buena genial encantó encanta feliz rápido útil claro claras fácil perfecto gracias recomiendo increíble mejor amable".split(" "), N = "malo mala terrible lento lenta confuso difícil horrible odio pésimo problema error decepcionó peor caro roto".split(" ");
  el.innerHTML = `<textarea data-k="t" aria-label="Texto a analizar">El curso fue excelente, el docente muy amable y las clases claras, pero la plataforma a veces es lenta.</textarea><div class="meter"><i></i></div><p class="rs"></p><p class="nt">Este analizador usa un diccionario simple para enseñar la idea. Los servicios reales usan modelos entrenados que entienden contexto, ironía y varios idiomas.</p>`;
  const t = el.querySelector("textarea"), m = el.querySelector(".meter i"), rs = el.querySelector(".rs");
  const up = () => {const w = t.value.toLowerCase().match(/[a-záéíóúñü]+/g) || []; let s = 0;
    w.forEach((x,i) => {const neg = ["no","nunca","tampoco"].includes(w[i-1]); if(P.includes(x)) s += neg ? -1 : 1; if(N.includes(x)) s += neg ? 1 : -1});
    m.style.width = (50 + Math.max(-1, Math.min(1, s/3))*50) + "%";
    rs.innerHTML = `Puntaje: <b>${s}</b> · Resultado: <b>${s > 0 ? "positivo" : s < 0 ? "negativo" : "neutro"}</b>`};
  t.addEventListener("input", up); up();
},
chat(el){
  const I = [["saludo",["hola","buenas","buenos","saludos"],"Hola, soy el asistente del curso. Puedes preguntarme por horarios, costo, certificado, contenido o contacto."],["horarios",["horario","hora","cuando","clase"],"Las clases son virtuales y quedan grabadas, así que puedes verlas a tu ritmo."],["costo",["precio","costo","cuesta","pagar","gratis"],"Los videos del canal son gratuitos. Para programas con certificación consulta la información oficial de la institución."],["certificado",["certificado","certificacion","diploma","titulo"],"El certificado se entrega al cumplir las actividades prácticas y el proyecto final."],["contenido",["contenido","temas","modulos","aprender","incluye"],"El curso cubre conceptos de IA, servicios en la nube, chatbots y uso responsable."],["contacto",["contacto","correo","escribir","docente","profesor"],"Puedes escribir al docente por el canal de YouTube o por el correo institucional."]];
  el.innerHTML = `<div class="chat" aria-live="polite"></div><div class="ctl">${["Horarios","Costo","Certificado","Contenido"].map(x => `<button type="button" class="chip">${x}</button>`).join("")}</div><div class="cin"><input type="text" placeholder="Escribe tu pregunta" aria-label="Pregunta"><button type="button" class="go">Enviar</button></div><pre class="cd"></pre>`;
  const box = el.querySelector(".chat"), inp = el.querySelector("input"), cd = el.querySelector(".cd");
  const add = (c, t) => {const m = document.createElement("div"); m.className = "msg " + c; m.textContent = t; box.appendChild(m); box.scrollTop = box.scrollHeight};
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const send = t => {t = t.trim(); if(!t) return; add("u", t); const w = norm(t); let best = null, n = 0;
    I.forEach(x => {const c = x[1].filter(k => w.includes(k)).length; if(c > n){n = c; best = x}});
    setTimeout(() => add("b", best ? best[2] : "No estoy seguro de haber entendido. Prueba preguntando por horarios, costo, certificado o contenido."), 350);
    cd.textContent = `Intención detectada: ${best ? best[0] : "ninguna (respuesta de respaldo)"}\nCoincidencias de palabras clave: ${n}`};
  el.querySelector(".go").onclick = () => {send(inp.value); inp.value = ""};
  inp.addEventListener("keydown", e => {if(e.key === "Enter"){send(inp.value); inp.value = ""}});
  el.querySelectorAll(".chip").forEach(b => b.onclick = () => send(b.textContent));
  add("b", I[0][2]);
},
priv(el){
  el.innerHTML = `<textarea data-k="t" aria-label="Texto con datos personales">Hola, soy Camila Ruiz, mi correo es camila.ruiz@correo.com, mi celular es 3001234567 y mi cédula 1053123456. Quiero actualizar mi dirección: Calle 10 # 5-20.</textarea><p class="rs"></p><pre class="cd"></pre>`;
  const t = el.querySelector("textarea"), rs = el.querySelector(".rs"), cd = el.querySelector(".cd");
  const R = [["correos",/[\w.+-]+@[\w-]+\.[\w.]+/g,"[CORREO]"],["teléfonos",/\b3\d{9}\b/g,"[TELÉFONO]"],["documentos",/\b\d{7,10}\b/g,"[DOCUMENTO]"]];
  const up = () => {let x = t.value, h = []; R.forEach(([n,r,m]) => {const c = (x.match(r) || []).length; if(c) h.push(c + " " + n); x = x.replace(r, m)});
    rs.innerHTML = h.length ? `Datos personales detectados: <b>${h.join(", ")}</b>. Se enmascararon antes de enviar el texto a un servicio de IA.` : "No se detectaron datos personales evidentes."; cd.textContent = x};
  t.addEventListener("input", up); up();
},
sesgo(el){
  el.innerHTML = `<div class="ctl"><label>Porcentaje del grupo A en los datos de entrenamiento <input type="range" min="10" max="90" value="85"><output>85 %</output></label></div><div class="rk"></div><p class="nt"></p>`;
  const r = el.querySelector("input"), o = el.querySelector("output"), rk = el.querySelector(".rk"), nt = el.querySelector(".nt");
  const up = () => {const p = +r.value/100, a = 60 + 36*Math.min(1, p*1.2), b = 60 + 36*Math.min(1, (1-p)*1.2); o.textContent = r.value + " %";
    rk.innerHTML = [["Grupo A",a],["Grupo B",b]].map(([n,v]) => `<div class="bar"><span>${n}: precisión</span><div class="tr"><i style="width:${v}%"></i></div><em>${v.toFixed(0)} %</em></div>`).join("");
    nt.textContent = (Math.abs(a-b) > 8 ? `Brecha de ${Math.abs(a-b).toFixed(0)} puntos: el modelo funciona peor para el grupo con menos datos. Hay que equilibrar o ampliar los datos y medir el rendimiento por grupo.` : "Brecha pequeña: los grupos están representados de forma más equilibrada. Aun así, hay que medir por grupo.") + " (Simulación ilustrativa.)"};
  r.addEventListener("input", up); up();
},
etica(el){
  const Q = ["Informo con claridad que la persona interactúa con una IA","Explico de forma sencilla qué datos usa el sistema y para qué","Pido consentimiento y permito borrar los datos","Evalúo el rendimiento por grupos para detectar sesgos","Existe una persona que revise las decisiones importantes","Tengo un canal para reclamos y corrección de errores"];
  el.innerHTML = `<p class="nt">Marca lo que tu proyecto ya cumple.</p>` + Q.map(q => `<label class="sq"><span>${q}</span><input type="checkbox"></label>`).join("") + `<div class="tr"><i></i></div><p class="rs"></p>`;
  const up = () => {const n = el.querySelectorAll("input:checked").length; el.querySelector(".tr i").style.width = (n/Q.length*100) + "%";
    el.querySelector(".rs").innerHTML = `Cumples <b>${n}</b> de ${Q.length} prácticas. ${n === Q.length ? "Buen punto de partida: documenta y revisa de forma periódica." : n >= 4 ? "Vas bien; cierra las brechas pendientes antes de publicar." : "Riesgo alto: no publiques hasta cubrir al menos lo esencial de transparencia, consentimiento y supervisión."}`};
  el.addEventListener("change", up); up();
},
caso(el){
  const K = {"Clonación de voz para estafas":["Alguien imita con IA la voz de un familiar para pedir dinero con urgencia.","Verificar por un segundo canal, acordar palabras clave familiares, etiquetar el contenido sintético, exigir consentimiento para usar voces y denunciar de inmediato."],"Chatbot que expone datos de clientes":["Un asistente responde con información personal de otros usuarios porque se conectó sin controles de acceso.","Minimizar datos, controlar permisos por usuario, enmascarar información sensible, hacer pruebas de seguridad antes de publicar y guardar un registro de auditoría."],"Filtro de hojas de vida con sesgo":["Un sistema de selección descarta perfiles de un grupo porque aprendió de decisiones históricas discriminatorias.","Auditar datos y resultados por grupo, retirar variables que actúan como proxy, mantener revisión humana, explicar los criterios y ofrecer una vía de apelación."]};
  el.innerHTML = `<div class="ctl">${Object.keys(K).map(k => `<button type="button" class="chip">${k}</button>`).join("")}</div><div class="pcard"><strong></strong><p></p><p></p></div><p class="nt">Escenarios inspirados en situaciones reales, resumidos con fines educativos.</p>`;
  const show = k => {const c = el.querySelector(".pcard"), p = c.querySelectorAll("p"); c.querySelector("strong").textContent = k; p[0].textContent = "Qué ocurrió: " + K[k][0]; p[1].textContent = "Medidas correctivas: " + K[k][1]; el.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b.textContent === k))};
  el.querySelectorAll(".chip").forEach(b => b.onclick = () => show(b.textContent)); show(Object.keys(K)[0]);
}
};
// Revelado al aparecer, efecto de foco con el mouse y escritura del código
const io = new IntersectionObserver(es => es.forEach(x => {if(x.isIntersecting){x.target.classList.add("vis");io.unobserve(x.target)}}), {threshold:0});
cont.addEventListener("mousemove", e => {const i=e.target.closest(".item");if(i){const r=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-r.left+"px");i.style.setProperty("--my",e.clientY-r.top+"px")}});
let reloj; const sinMov = matchMedia("(prefers-reduced-motion:reduce)").matches;
function tipear(t){clearInterval(reloj);const pre=$("code");if(sinMov){pre.textContent=t;return}let k=0;reloj=setInterval(()=>{pre.textContent=t.slice(0,++k)+"|";if(k>=t.length){clearInterval(reloj);pre.textContent=t}},35)}
// Fondo generativo: nodos que se conectan y huyen del cursor
const cv = $("fx"), cx = cv.getContext("2d"); let W, H, P = [], mx = -999, my = -999, color = "#1766e0";
function fxColor(){color = getComputedStyle(document.body).getPropertyValue("--a").trim()}
function ajustar(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(70,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()-.5,vy:Math.random()-.5}))}
function dibujar(){
  cx.clearRect(0,0,W,H); cx.fillStyle = cx.strokeStyle = color;
  P.forEach(p => {p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<90){p.x+=dx/d*2;p.y+=dy/d*2}
    cx.beginPath();cx.arc(p.x,p.y,2.2,0,6.3);cx.fill()});
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
    if(d<110){cx.globalAlpha=1-d/110;cx.beginPath();cx.moveTo(P[i].x,P[i].y);cx.lineTo(P[j].x,P[j].y);cx.stroke();cx.globalAlpha=1}}
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(dibujar);
}
cv.parentElement.addEventListener("mousemove", e => {const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
addEventListener("resize", ajustar);
ajustar(); mostrar(1); dibujar();
