/**
 * Spanish localization metadata for the 12 highest-demand developer tools.
 * Each entry pairs bidirectionally via hreflang with its English counterpart
 * at /tools/<slug>/.
 */

export interface EsToolCopy {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  lede: string;
  steps: Array<{ title: string; body: string }>;
  faq: Array<{ q: string; a: string }>;
}

export const esTools: EsToolCopy[] = [
  {
    slug: 'json-formatter',
    name: 'Formateador y Validador JSON',
    title: 'Formatear y Validar JSON Online — 100% Local',
    h1: 'Formateador y validador JSON online sin subir tus datos',
    description:
      'Formatea, valida y minifica JSON gratis en tu navegador. Detecta errores de sintaxis con línea y columna exactas sin enviar nada a servidores.',
    lede: 'Pega cualquier JSON para embellecerlo, minificarlo o encontrar errores de sintaxis con la línea y columna exactas. Se ejecuta 100% en tu navegador.',
    steps: [
      { title: 'Pega tu JSON', body: 'Introduce el texto JSON en el editor; la validación se ejecuta en tiempo real con el motor nativo de tu navegador.' },
      { title: 'Elige formato o minificación', body: 'Indenta con 2 o 4 espacios para depurar respuestas de API, o minifica en una sola línea para producción.' },
      { title: 'Copia el resultado limpio', body: 'Pulsa copiar o genera un enlace privado en el #hash de la URL para compartirlo sin subir datos.' },
    ],
    faq: [
      { q: '¿Se envía mi JSON a algún servidor?', a: 'No. Todo el parseo y formateo ocurre localmente en tu navegador. Puedes comprobarlo en la pestaña Red de DevTools.' },
      { q: '¿Cómo detecta los errores de sintaxis?', a: 'Convierte la posición del error en línea y columna exactas para que encuentres comas sobrantes o comillas mal cerradas al instante.' },
      { q: '¿Funciona sin conexión a internet?', a: 'Sí. Una vez cargada la página, DevSnap funciona completamente offline gracias a su arquitectura estática.' },
    ],
  },
  {
    slug: 'json-repair',
    name: 'Reparar JSON Roto',
    title: 'Reparar JSON Roto Online — Arregla Errores',
    h1: 'Repara JSON inválido o truncado automáticamente en tu navegador',
    description:
      'Arregla JSON roto al instante: elimina comas finales, corrige comillas simples, claves sin comillas, comentarios y respuestas truncadas.',
    lede: 'Recupera JSON malformado procedente de logs, LLMs o archivos de configuración. Corrige comas sobrantes, comillas simples y llaves sin cerrar localmente.',
    steps: [
      { title: 'Pega el JSON dañado', body: 'Admite comas finales, comillas simples, comentarios // y bloques /* */, claves sin comillas y respuestas cortadas.' },
      { title: 'Revisa los arreglos aplicados', body: 'La herramienta repara la estructura automáticamente y te muestra el JSON válido listo para usar.' },
      { title: 'Copia el JSON reparado', body: 'Un clic copia el resultado válido al portapapeles sin haber subido un solo byte a internet.' },
    ],
    faq: [
      { q: '¿Qué errores de JSON puede arreglar?', a: 'Comas sobrantes, comillas simples en lugar de dobles, claves sin comillas, comentarios de JavaScript, comillas tipográficas y llaves/corchetes truncados.' },
      { q: '¿Es seguro pegar logs de producción?', a: 'Sí. La reparación se ejecuta al 100% en JavaScript local dentro de tu pestaña.' },
    ],
  },
  {
    slug: 'json-to-types',
    name: 'JSON a TypeScript, Zod, Go y Pydantic',
    title: 'Convertir JSON a TypeScript, Zod y Go Online',
    h1: 'Genera interfaces TypeScript, esquemas Zod, structs Go y Pydantic',
    description:
      'Convierte cualquier respuesta JSON en interfaces de TypeScript, esquemas Zod, structs de Go o modelos Python Pydantic v2 gratis y 100% en tu navegador.',
    lede: 'Pega una respuesta real de tu API y obtén tipado limpio en TypeScript, Zod, Go o Python Pydantic v2 al instante sin exponer datos privados.',
    steps: [
      { title: 'Pega un ejemplo JSON', body: 'Introduce una respuesta de API o webhook con objetos anidados y arrays.' },
      { title: 'Selecciona el lenguaje destino', body: 'Elige entre TypeScript, Zod, Go struct con etiquetas json o Python Pydantic v2.' },
      { title: 'Copia los tipos generados', body: 'Pégalos directamente en tu proyecto y ajusta campos opcionales si tu contrato los permite.' },
    ],
    faq: [
      { q: '¿Qué diferencia hay entre TypeScript y Zod?', a: 'TypeScript valida solo en compilación; Zod valida los datos en tiempo de ejecución y además exporta el tipo inferido con z.infer.' },
      { q: '¿Genera etiquetas json en Go y alias en Pydantic?', a: 'Sí. Añade automáticamente `json:"..."` en Go y `Field(alias=...)` en Pydantic v2 cuando las claves vienen en camelCase.' },
    ],
  },
  {
    slug: 'curl-converter',
    name: 'Conversor de cURL a Código',
    title: 'Convertir cURL a Fetch, Python, Go y Rust',
    h1: 'Convierte comandos cURL a JavaScript, Python, Go, PHP y Rust',
    description:
      'Transforma cualquier comando cURL en código listo para fetch, Python requests, Go, PHP, Ruby, Rust o HTTPie localmente sin exponer tus tokens.',
    lede: 'Los comandos cURL copiados desde DevTools casi siempre llevan cabeceras Authorization o cookies. Conviértelos a código sin que salgan de tu equipo.',
    steps: [
      { title: 'Pega tu comando cURL', body: 'Admite comandos multilínea con barras invertidas, cabeceras -H, cookies y cuerpos JSON.' },
      { title: 'Elige el lenguaje', body: 'Cambia al vuelo entre fetch, Python requests, Go, Rust, PHP, Ruby o HTTPie.' },
      { title: 'Copia el código generado', body: 'Pégalo directamente en tu cliente HTTP o script de pruebas.' },
    ],
    faq: [
      { q: '¿Es seguro pegar comandos con Bearer tokens?', a: 'Sí. El analizador de cURL corre íntegramente en tu navegador y no realiza ninguna petición de red.' },
      { q: '¿Soporta --data-raw y múltiples -H?', a: 'Sí, conserva todas las cabeceras, método HTTP, parámetros de consulta y cuerpo de la petición.' },
    ],
  },
  {
    slug: 'docker-to-compose',
    name: 'docker run a docker-compose.yml',
    title: 'Convertir docker run a docker-compose.yml',
    h1: 'Convierte comandos docker run en docker-compose.yml online',
    description:
      'Transforma comandos docker run con puertos, volúmenes y variables de entorno en un archivo docker-compose.yml limpio y sin subir contraseñas.',
    lede: 'Pega un comando `docker run` de documentación o de tu historial y obtén un `docker-compose.yml` listo para versionar en Git, 100% en tu navegador.',
    steps: [
      { title: 'Pega tu comando docker run', body: 'Soporta líneas divididas con `\\`, puertos `-p`, volúmenes `-v`, variables `-e`, `--restart` y `--network`.' },
      { title: 'Revisa el YAML generado', body: 'Genera sintaxis moderna de Docker Compose Spec sin la clave obsoleta `version`.' },
      { title: 'Guárdalo y ejecuta compose', body: 'Copia el bloque en `docker-compose.yml` y levántalo con `docker compose up -d`.' },
    ],
    faq: [
      { q: '¿Por qué no incluye `version: "3.8"`?', a: 'Docker Compose v2 y la Compose Spec actual consideran obsoleta la clave `version` y muestran una advertencia si se incluye.' },
      { q: '¿Se envían mis variables -e con contraseñas?', a: 'No. Toda la conversión ocurre localmente en tu navegador.' },
    ],
  },
  {
    slug: 'jwt-decoder',
    name: 'Decodificador JWT Online',
    title: 'Decodificar JWT Online — Inspecciona Tokens',
    h1: 'Decodificador de JSON Web Tokens (JWT) 100% local',
    description:
      'Decodifica e inspecciona tokens JWT en tu navegador sin enviar credenciales a terceros. Muestra cabecera, payload y fechas exp/iat legibles.',
    lede: 'Inspecciona la cabecera, los claims y la caducidad (`exp`, `iat`, `nbf`) de cualquier JWT sin riesgo de filtrar tokens de sesión a un servidor externo.',
    steps: [
      { title: 'Pega el token JWT', body: 'Introduce la cadena de tres segmentos separados por puntos.' },
      { title: 'Revisa cabecera y payload', body: 'Las marcas de tiempo Unix se convierten automáticamente a fecha legible y muestran si el token ha caducado.' },
      { title: 'Copia los claims en JSON', body: 'Copia el payload formateado para depurar permisos o roles en tu backend.' },
    ],
    faq: [
      { q: '¿Decodificar un JWT valida la firma?', a: 'No. Decodificar solo lee las partes Base64URL. Para verificar o generar firmas HMAC usa también nuestro Generador JWT.' },
      { q: '¿Se guarda mi token?', a: 'Jamás. Nada se almacena ni se transmite fuera de tu navegador.' },
    ],
  },
  {
    slug: 'jwt-generator',
    name: 'Generador y Firmador JWT',
    title: 'Generar y Firmar JWT Online — HS256 Local',
    h1: 'Genera y firma tokens JWT (HS256, HS384, HS512) en tu navegador',
    description:
      'Crea y firma JSON Web Tokens de prueba con HS256, HS384 o HS512 usando la Web Crypto API local. Tu clave secreta nunca sale de tu equipo.',
    lede: 'Genera tokens JWT firmados para probar endpoints protegidos en local o staging usando `crypto.subtle` directamente en tu navegador.',
    steps: [
      { title: 'Edita el payload JSON', body: 'Define claims como `sub`, `role`, `iat` y `exp` en segundos Unix.' },
      { title: 'Elige algoritmo y secreto HMAC', body: 'Selecciona HS256, HS384 o HS512 e introduce tu secreto de pruebas.' },
      { title: 'Copia el JWT firmado', body: 'Pégalo directamente en tu cabecera `Authorization: Bearer ...`.' },
    ],
    faq: [
      { q: '¿Mi clave secreta HMAC viaja por internet?', a: 'No. La firma se calcula en tu CPU mediante la API nativa Web Crypto del navegador.' },
      { q: '¿Son compatibles con jsonwebtoken o PyJWT?', a: 'Sí, cumplen al 100% el estándar RFC 7519 y RFC 7515.' },
    ],
  },
  {
    slug: 'cron-builder',
    name: 'Generador y Explicador Cron',
    title: 'Expresiones Cron Online — Explicar y Probar',
    h1: 'Generador y explicador de expresiones Cron con próximas ejecuciones',
    description:
      'Crea, traduce a lenguaje humano y verifica las próximas fechas de ejecución de cualquier expresión Cron de 5 campos directamente en tu navegador.',
    lede: 'Evita tareas programadas que se disparan cada minuto por error. Escribe tu expresión Cron y comprueba exactamente cuándo se ejecutará.',
    steps: [
      { title: 'Introduce o edita los 5 campos', body: 'Ajusta minuto, hora, día del mes, mes y día de la semana.' },
      { title: 'Lee la descripción y próximas fechas', body: 'Verifica en texto claro y con el calendario de próximas ejecuciones que coincide con lo que esperas.' },
      { title: 'Copia la expresión final', body: 'Lista para crontab, GitHub Actions, Kubernetes CronJob o Cloudflare Workers.' },
    ],
    faq: [
      { q: '¿Qué pasa si defino día del mes y día de la semana a la vez?', a: 'En el cron estándar de Unix esos dos campos se evalúan con OR (cualquiera de los dos), no con AND.' },
      { q: '¿En qué zona horaria se calculan las fechas?', a: 'Se muestran en tu hora local y en UTC para evitar confusiones con servidores en UTC.' },
    ],
  },
  {
    slug: 'regex-tester',
    name: 'Probador de Expresiones Regulares',
    title: 'Probar Expresiones Regulares (Regex) Online',
    h1: 'Probador y explicador de Regex online en tiempo real',
    description:
      'Prueba expresiones regulares con resaltado instantáneo de coincidencias, grupos de captura y banderas (g, i, m, s, u) 100% en tu navegador.',
    lede: 'Depura patrones Regex con texto de prueba real, visualiza cada grupo de captura y comprueba el rendimiento sin enviar logs a ningún servidor.',
    steps: [
      { title: 'Escribe tu patrón Regex', body: 'Activa o desactiva flags como global (`g`), insensible a mayúsculas (`i`) o multilínea (`m`).' },
      { title: 'Pega el texto de prueba', body: 'Las coincidencias y grupos capturados se resaltan al instante mientras escribes.' },
      { title: 'Comparte o copia el patrón', body: 'Puedes copiar un enlace privado con `#hash` para revisar el regex con tu equipo.' },
    ],
    faq: [
      { q: '¿Qué motor Regex utiliza?', a: 'Usa el motor nativo ECMAScript (JavaScript) de tu navegador, ideal para web, Node.js y TypeScript.' },
      { q: '¿Soporta grupos nombrados?', a: 'Sí, puedes usar sintaxis `(?<nombre>...)` y ver cada grupo listado aparte.' },
    ],
  },
  {
    slug: 'timestamp-converter',
    name: 'Conversor de Timestamp Unix',
    title: 'Convertir Timestamp Unix a Fecha Online',
    h1: 'Conversor de Timestamp Unix (Epoch) a fecha UTC y hora local',
    description:
      'Convierte marcas de tiempo Unix en segundos o milisegundos a fecha ISO-8601, UTC y hora local al instante en tu navegador.',
    lede: 'Pega un epoch de 10 o 13 dígitos desde un log o base de datos y léelo al instante en UTC, ISO-8601 y tu zona horaria local.',
    steps: [
      { title: 'Pega un timestamp o fecha', body: 'Detecta automáticamente si el número está en segundos (10 dígitos) o milisegundos (13 dígitos).' },
      { title: 'Compara UTC y hora local', body: 'Consulta el valor exacto en ambos husos horarios y el tiempo relativo.' },
      { title: 'Copia el formato que necesites', body: 'ISO-8601, Unix en segundos o Unix en milisegundos en un clic.' },
    ],
    faq: [
      { q: '¿Cómo sé si un timestamp está en segundos o milisegundos?', a: 'Los timestamps actuales en segundos tienen 10 dígitos (ej. 1764789600) y en milisegundos tienen 13 dígitos.' },
      { q: '¿Tiene límite de uso?', a: 'Ninguno, corre 100% en tu navegador incluso sin conexión.' },
    ],
  },
  {
    slug: 'diff-checker',
    name: 'Comparador de Textos (Diff)',
    title: 'Comparar Dos Textos Online — Diff Checker',
    h1: 'Comparador de textos y código (Diff) 100% privado en tu navegador',
    description:
      'Compara dos textos, archivos de configuración o fragmentos de código línea a línea y palabra a palabra sin subir archivos a ningún servidor.',
    lede: 'Detecta cambios exactos entre dos versiones de un archivo de configuración, respuesta JSON o código fuente directamente en local.',
    steps: [
      { title: 'Pega el texto original y el modificado', body: 'Introduce ambas versiones en los paneles izquierdo y derecho.' },
      { title: 'Inspecciona líneas añadidas y borradas', body: 'El algoritmo LCS resalta inserciones, eliminaciones y cambios dentro de la misma línea.' },
      { title: 'Copia el diff unificado', body: 'Ideal para adjuntar en pull requests, tickets o documentación.' },
    ],
    faq: [
      { q: '¿Es seguro comparar código propietario?', a: 'Sí. La comparación LCS se ejecuta íntegramente en tu navegador sin enviar datos por red.' },
      { q: '¿Puedo comparar JSON por estructura en vez de texto?', a: 'Sí, para comparar objetos JSON ignorando el orden de las claves usa nuestro Comparador JSON.' },
    ],
  },
  {
    slug: 'base64-encoder',
    name: 'Codificador y Decodificador Base64',
    title: 'Codificar y Decodificar Base64 Online UTF-8',
    h1: 'Codificador y decodificador Base64 (UTF-8 y URL-safe) local',
    description:
      'Codifica y decodifica texto en Base64 estándar o Base64URL con soporte completo de acentos, emojis y UTF-8 directamente en tu navegador.',
    lede: 'Convierte cadenas UTF-8 a Base64 o decodifica cabeceras Basic Auth y payloads Base64URL sin perder caracteres especiales ni subir secretos.',
    steps: [
      { title: 'Elige codificar o decodificar', body: 'Pega el texto plano o la cadena Base64 en el campo de entrada.' },
      { title: 'Activa Base64URL si lo necesitas', body: 'Compatible con el formato sin relleno (`=`) utilizado en JWTs y URLs.' },
      { title: 'Copia el resultado', body: 'Soporte nativo completo para acentos, ñ y emojis en UTF-8.' },
    ],
    faq: [
      { q: '¿Base64 cifra mis datos?', a: 'No. Base64 es solo una codificación reversible para transportar bytes como texto ASCII; cualquiera puede decodificarlo.' },
      { q: '¿Maneja bien tildes y caracteres UTF-8?', a: 'Sí, codifica y decodifica usando TextEncoder/TextDecoder en UTF-8 sin corromper tildes ni emojis.' },
    ],
  },
];

export const esToolMap = new Map(esTools.map((t) => [t.slug, t]));
