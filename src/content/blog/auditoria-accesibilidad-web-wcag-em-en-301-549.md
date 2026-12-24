---
titulo: "Auditoría de accesibilidad web: qué es, cómo se hace y qué exigir en el encargo"
tituloSeo: "Auditoría de accesibilidad web: qué es y qué exigir"
descripcion: "Cómo se hace una auditoría de accesibilidad con WCAG-EM y la EN 301 549, qué te tienen que entregar y cómo comprobar que sirve antes de aceptarla."
fecha: 2026-12-24
categorias: [auditoria-wcag]
imagen: ../../assets/blog/auditoria-accesibilidad-web-wcag-em-en-301-549.png
imagenAlt: "Tres personas diminutas trepan por las hojas de una planta enorme en una maceta, sobre fondo verde claro."
clave: auditoria-wcag-em-en-301-549
autor: johnny
cta:
  titulo: "Encargar una auditoría"
  texto: "Auditamos tu web con las WCAG 2.2 y la normativa vigente y te damos un plan para corregir cada barrera."
  enlace: "Ver la auditoría"
  destino: servicios
  ancla: "#auditoria"
preguntas:
  - pregunta: "Qué es una auditoría de accesibilidad web"
    respuesta: "Es una revisión que compara una web o una app con una norma de accesibilidad, con herramientas y con personas. Termina en un informe que dice qué se ha revisado, qué cumple, qué falla y cómo corregirlo."
  - pregunta: "Qué es WCAG-EM"
    respuesta: "Es la metodología del W3C para evaluar si un producto digital cumple las WCAG. Tiene cinco pasos: definir el alcance, explorar el producto, elegir una muestra, evaluarla e informar. La versión 2.0 se publicó el 23 de julio de 2026."
  - pregunta: "Es obligatorio usar WCAG-EM en una auditoría"
    respuesta: "No. Es una metodología recomendada, no una ley. Lo importante es que el informe explique qué método se ha seguido, para que otra persona pueda repetir la revisión."
  - pregunta: "Vale con pasar una herramienta automática"
    respuesta: "No. Las herramientas encuentran una parte de los problemas. El Real Decreto 1112/2018 pide a las webs públicas combinar comprobaciones automáticas con la revisión manual de una persona experta."
  - pregunta: "Cuánto dura la validez de una auditoría"
    respuesta: "Una auditoría describe la web en la fecha en que se revisó. Si cambian el diseño, los contenidos o la tecnología, hay que volver a revisar lo que ha cambiado."
  - pregunta: "Una auditoría garantiza que no habrá sanciones"
    respuesta: "No. Demuestra en qué estado estaba la web y qué trabajo se ha hecho. Quien responde del servicio sigue siendo la empresa o la entidad titular, y la decisión es de la autoridad que vigila."
---

Una auditoría de accesibilidad compara tu web con una norma y te dice qué impide usarla, a quién afecta y cómo corregirlo. Para que sirva ante un cliente, un concurso o una inspección, tiene que decir tres cosas: qué se ha revisado, con qué norma y con qué método. En Europa la norma es la EN 301 549. El método más reconocido es WCAG-EM, del W3C.

Este artículo es para quien encarga la auditoría. Explica cómo se hace, qué pedir antes de firmar y qué comprobar cuando llega el informe.

## Qué es una auditoría de accesibilidad y qué no es

Es una revisión hecha por personas, con ayuda de herramientas. Mira si alguien puede entender la web, moverse por ella y terminar lo que ha venido a hacer: comprar, reservar, pedir una cita o presentar una solicitud.

No es:

- El resultado de un programa. Una nota de 95 sobre 100 no dice si alguien puede pagar.
- Un plugin ni un widget. [No te libran de la ley](/blog/plugins-widgets-accesibilidad-ley-11-2023/).
- Una declaración de accesibilidad. La declaración se escribe después, con lo que dice la auditoría.
- Un certificado. Certificar es otro proceso, y lo hace otra entidad.

## Las tres piezas: WCAG, EN 301 549 y WCAG-EM

Se confunden a menudo porque las tres aparecen en los pliegos y en los presupuestos.

- Las WCAG son las pautas. Dicen qué tiene que cumplir una web. La versión actual es la 2.2 y el nivel habitual es el AA.
- La EN 301 549 es la norma europea. Para las webs incorpora las WCAG y añade otros requisitos.
- WCAG-EM es el método. Dice cómo se comprueba, paso a paso.

Lo que se mide está en las dos primeras. Cómo se mide está en la tercera. La propia EN 301 549 aclara que su anexo C permite determinar si se cumple cada requisito, pero no da una metodología de prueba. Por eso el método se tiene que acordar en el encargo.

## Qué versión de la norma pedir

Aquí hay un cambio en marcha, y conviene escribirlo bien en el contrato.

<figure class="esquema esquema--linea">
<ol>
<li><p>23 de julio de 2026</p><p>El W3C publica WCAG-EM 2.0. Ya no sirve solo para webs: también para apps y otros productos digitales.</p></li>
<li><p>2 de septiembre de 2026</p><p>Se publica la EN 301 549 V4.1.1, que pasa a las WCAG 2.2.</p></li>
<li><p>31 de mayo de 2027</p><p>Fecha límite para que cada país la publique como norma nacional.</p></li>
<li><p>31 de mayo de 2028</p><p>Fecha límite para retirar las normas nacionales que la contradigan.</p></li>
</ol>
<figcaption>Las fechas de la metodología y de la norma europea.</figcaption>
</figure>

La [EN 301 549 V4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) está publicada, pero eso no la convierte en la referencia legal. Para las webs públicas, el [Real Decreto 1112/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699) da por buena una web que sigue la norma citada en el Diario Oficial de la Unión Europea (artículo 6). A 24 de diciembre de 2026 no nos consta que la V4.1.1 esté citada. La referencia sigue siendo la V3.2.1, con las WCAG 2.1.

Lo práctico es pedir las dos cosas: que la auditoría evalúe con la V4.1.1 y las WCAG 2.2 nivel AA, y que el informe indique también si se cumple la V3.2.1. Las WCAG 2.2 añaden seis criterios de nivel A y AA, así que una misma revisión puede responder a casi todo.

## Cómo se hace: los cinco pasos de WCAG-EM

[WCAG-EM 2.0](https://www.w3.org/TR/WCAG-EM/) ordena la auditoría en cinco pasos. Si conoces los pasos, puedes leer cualquier informe y ver cuál falta.

<figure class="esquema esquema--pasos">
<ol>
<li><p>Alcance</p><p>Qué se revisa, con qué nivel y con qué navegadores y tecnologías de apoyo.</p></li>
<li><p>Exploración</p><p>Qué hay en la web: páginas comunes, funciones esenciales y tipos de contenido.</p></li>
<li><p>Muestra</p><p>Qué páginas representan al conjunto, más algunas al azar.</p></li>
<li><p>Evaluación</p><p>Cada página y cada proceso completo, criterio por criterio.</p></li>
<li><p>Informe</p><p>Resultados, ejemplos y todo lo que se decidió en los pasos anteriores.</p></li>
</ol>
<figcaption>Los cinco pasos de WCAG-EM 2.0, del alcance al informe.</figcaption>
</figure>

### 1. Definir el alcance

Se decide qué entra: la web entera, una app, el área privada, la tienda, los idiomas, la versión móvil. También los servicios de terceros, como la pasarela de pago o el sistema de reservas.

No se puede dejar fuera una parte que cambie el resultado. Si la tienda se audita sin el pago, la auditoría no responde a la pregunta importante.

En este paso se acuerda además con qué navegadores y lectores de pantalla tiene que funcionar la web.

### 2. Explorar la web

Quien audita recorre la web antes de medir nada. Busca las páginas comunes, las funciones esenciales, los distintos tipos de página y la tecnología con la que está hecha. De aquí sale la muestra.

### 3. Elegir la muestra

En una web grande no se revisan todas las páginas. Se elige una muestra que represente al conjunto, y tiene tres partes:

- Una parte estructurada: inicio, contacto, ayuda, acceso, buscador, formularios y un ejemplo de cada tipo de página.
- Una parte al azar, que equivale al 10 por ciento de la anterior. Con 30 páginas elegidas, son 3 más.
- Los procesos completos, de principio a fin. Si una página de la muestra es un paso de una compra, se revisan todos los pasos.

La parte al azar sirve de control. Si en ella aparecen problemas o contenidos nuevos, la muestra no era representativa y hay que ampliarla.

### 4. Evaluar

Cada página de la muestra se comprueba con herramientas y a mano. La revisión manual incluye usar la web solo con teclado, con lector de pantalla y con el texto ampliado, y probar qué pasa cuando alguien se equivoca en un formulario.

WCAG-EM recomienda además contar con personas con discapacidad. No es obligatorio, pero encuentra barreras que una revisión experta puede no ver.

### 5. Informar

El informe documenta el resultado de cada paso. No solo los errores: también qué se revisó, cómo se eligió y qué cumple. WCAG-EM pide al menos un ejemplo de cada criterio que no se cumple.

La metodología permite dar una nota global, pero no lo recomienda, porque no hay una forma fiable de calcularla.

## Por qué una auditoría de WCAG puede no bastar

Este es el punto que más se pasa por alto. WCAG-EM comprueba las WCAG. La EN 301 549 pide más cosas.

Para una web, la mayoría de los requisitos están en el capítulo 9, que recoge las WCAG. Pero también pueden aplicarse otros:

- El capítulo 10, si la web ofrece documentos para descargar, como un PDF.
- El capítulo 7, si hay vídeos: subtítulos y audiodescripción, y sus controles.
- El capítulo 6, si hay comunicación por voz o vídeo en tiempo real.
- El capítulo 11, si se audita una app.
- El capítulo 12, sobre la documentación y los servicios de soporte.
- Algunos requisitos generales del capítulo 5.

La norma funciona por condiciones: un requisito se aplica solo si la web tiene aquello de lo que habla. Por eso un buen informe no se salta esos capítulos. Dice cuáles no se aplican y por qué.

Si el informe solo habla de las WCAG, puede ser una buena auditoría de las WCAG. No demuestra que se cumple la EN 301 549.

## Qué te tienen que entregar

- Un resumen para quien decide, sin lenguaje técnico: en qué estado está la web y qué es lo urgente.
- El alcance: qué se ha revisado, qué ha quedado fuera y por qué.
- La norma, con su versión, y el método, con la suya.
- La lista completa de páginas y procesos de la muestra, y cómo se eligió la parte al azar.
- Las fechas de la revisión, los navegadores, los lectores de pantalla y las herramientas.
- El resultado de cada requisito: pasa, falla o no se aplica.
- Cada problema con su página, una captura o un fragmento, a quién afecta y cómo se corrige.
- Un orden de prioridades y un plan de trabajo.
- Un borrador de la declaración de accesibilidad, si está en el encargo.
- El propio informe en un formato accesible.

El último punto parece un detalle. Un informe de accesibilidad en un PDF que no se puede leer con un lector de pantalla dice bastante de quien lo firma.

### Si eres una administración pública

El artículo 17 del Real Decreto 1112/2018 pide revisar la web en el diseño, antes de publicarla y después de forma periódica. La revisión tiene que cubrir todos los requisitos y combinar pruebas automáticas y manuales. El resultado es el informe de revisión de la accesibilidad.

El Observatorio de Accesibilidad tiene un modelo para ese informe. Pídelo en el encargo, porque tiene su propia forma: requisito por requisito y página por página.

La muestra también está regulada para el seguimiento oficial. La [Decisión de Ejecución (UE) 2018/1524](https://www.boe.es/doue/2018/256/L00108-00116.pdf) incluye la página de inicio, el acceso, el mapa web, el contacto, la ayuda, la información legal, la declaración de accesibilidad, un ejemplo de cada tipo de servicio, documentos y al menos un 10 por ciento de páginas al azar.

### Si eres una empresa

La [Ley 11/2023](/blog/ley-11-2023-accesibilidad-plazos-obligados-multas/) no pide un formato de informe. Sí pide explicar cómo cumple el servicio los requisitos de accesibilidad (artículo 13.2). Una auditoría con el alcance, la muestra y los resultados bien documentados es la base para poder explicarlo.

## Cómo hacer el encargo

Un buen encargo cabe en una página. Estos son los datos que hacen falta para que dos presupuestos se puedan comparar:

1. La dirección de la web o la app, y qué partes tiene: tienda, área privada, idiomas, documentos.
2. Para qué necesitas la auditoría: una obligación legal, un concurso, un rediseño o una queja.
3. Los procesos que no pueden fallar. Tres o cuatro suelen bastar para empezar.
4. La norma y el nivel: EN 301 549, con la versión, y WCAG 2.2 nivel AA.
5. El método: WCAG-EM 2.0 u otro equivalente, explicado en el informe.
6. Los navegadores y los lectores de pantalla con los que se va a probar.
7. Los entregables, con la lista del apartado anterior.
8. Si incluye una segunda revisión después de corregir, o cuánto cuesta aparte.
9. Un acceso de prueba, si hay partes privadas. Con datos ficticios, nunca con datos reales de tu clientela.

Puedes copiar este párrafo en un pliego o en un correo:

> Auditoría de accesibilidad de [web o app] según la norma EN 301 549 V4.1.1 y las WCAG 2.2 nivel AA, con indicación del cumplimiento de la V3.2.1. Se seguirá la metodología WCAG-EM 2.0 o una equivalente que se describirá en el informe. La muestra incluirá páginas representativas, una parte elegida al azar y los procesos completos de [compra, reserva, solicitud]. La revisión combinará herramientas automáticas y pruebas manuales con teclado y lector de pantalla. El informe indicará el resultado de cada requisito aplicable, justificará los que no se aplican y se entregará en formato accesible. Se presupuestará aparte una segunda revisión de los problemas corregidos.

### Qué preguntar antes de contratar

- Quién va a hacer la revisión y qué experiencia tiene.
- Qué parte se hace a mano.
- Con qué lectores de pantalla se prueba.
- Si participan personas con discapacidad.
- Si puedes ver un informe de ejemplo.
- Qué pasa si no entiendes un resultado: si hay una reunión para explicarlo.
- Si quien audita también diseñó o programó la web. No lo invalida, pero tienes que saberlo.

## Cómo comprobar que la auditoría es válida

No hace falta saber de código. Con el informe delante, responde a estas preguntas:

- Dice qué versión de la norma y de las WCAG se ha usado.
- Dice qué método se ha seguido.
- Están las direcciones de todas las páginas revisadas.
- Hay una parte de la muestra elegida al azar, y explica cómo.
- Los procesos importantes están completos, hasta la última pantalla.
- Aparecen todos los requisitos, no solo los que fallan.
- Los que no se aplican tienen un motivo.
- Hay pruebas manuales, con el navegador y el lector de pantalla que se usaron.
- Cada problema se puede encontrar y repetir con lo que dice el informe.
- Están las fechas y el nombre de quien lo firma.

Haz también una prueba. Elige tres problemas del informe y pide a tu equipo que los localice solo con lo que está escrito. Si no puede, el informe no sirve para corregir.

### Señales de alarma

- El informe es la salida de un programa con un logotipo encima.
- Asegura que la web será 100 % accesible.
- Da una nota y no explica cómo la calcula.
- No hay lista de páginas.
- Todo está bien. En una web de cierto tamaño es muy raro.
- La solución que propone es instalar un widget.

## Qué garantías puedes pedir

Conviene separar lo que se puede garantizar de lo que no.

<figure class="esquema esquema--comparar">
<ul>
<li><p>Se puede pedir</p><ul><li>Un método descrito y repetible</li><li>Una muestra justificada</li><li>El precio de una segunda revisión después de corregir</li><li>Confidencialidad sobre los accesos y los datos</li><li>Que se corrija el informe si tiene un error</li></ul></li>
<li><p>Nadie lo puede asegurar</p><ul><li>Que no quede ninguna barrera</li><li>Que la web siga igual dentro de seis meses</li><li>Que no llegue una queja o una sanción</li><li>Que las páginas no revisadas cumplan</li></ul></li>
</ul>
<figcaption>Una auditoría responde de su método y de lo que ha revisado, no de todo lo que pueda pasar después.</figcaption>
</figure>

El W3C lo dice con claridad: evaluar una muestra no basta para afirmar que toda una web cumple las WCAG. Permite decir con confianza en qué estado está, si la muestra es buena.

### Auditoría y certificación

Son cosas distintas. La auditoría la puede hacer un estudio, una consultora o tu propio equipo. Para certificar, el artículo 17 del Real Decreto 1112/2018 habla de una entidad con la competencia técnica reconocida por ENAC o un organismo equivalente. Es una opción, no una obligación.

Si alguien te ofrece un certificado, pregunta quién lo emite, con qué acreditación y qué páginas cubre.

## Qué hacer cuando llega el informe

1. Pide una reunión para entenderlo, con quien decide y con quien va a corregir.
2. Empieza por lo que impide terminar un proceso. Después, lo que se repite en todas las páginas, porque se arregla una vez.
3. Pon responsable y fecha a cada problema.
4. Pide la segunda revisión cuando esté corregido.
5. Publica o actualiza la declaración de accesibilidad, con lo que queda pendiente.
6. Decide cuándo se vuelve a revisar. En las webs públicas, la declaración se actualiza al menos una vez al año o tras cada revisión (artículo 15).

Una auditoría que se queda en un cajón no mejora la web, aunque sea muy buena.

## Si haces auditorías o asesoras a quien las encarga

A veces un proyecto necesita una segunda mirada, más manos o a alguien que corrija lo que el informe señala. Si haces auditorías, llevas el cumplimiento legal de otras empresas o preparas pliegos, podemos trabajar en equipo. [Cuéntanos qué haces](/contacto/).

Este artículo explica las normas y no sustituye el consejo jurídico sobre tu caso.
