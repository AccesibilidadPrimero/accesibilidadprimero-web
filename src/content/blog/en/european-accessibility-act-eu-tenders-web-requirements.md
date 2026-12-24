---
titulo: "European Accessibility Act and EU tenders: what a website needs"
tituloSeo: "European Accessibility Act (EAA) web requirements for EU tenders"
descripcion: "How the European Accessibility Act, the public procurement directive and the EN 301 549 standard fit together, and what a website needs for a European tender."
fecha: 2026-11-07
categorias: [accesibilidad-digital]
imagen: ../../../assets/blog/european-accessibility-act-licitaciones-europeas.png
imagenAlt: "Two tiny people on the ring of a planet drawn in ink, one waving and the other sitting on the edge, on a mint green background."
clave: eaa-licitaciones-europeas
autor: johnny
cta:
  titulo: "A technical partner for a European tender"
  texto: "We design and build the website with EN 301 549 as the reference, and hand over the review and the accessibility statement."
  enlace: "Ask for a quote"
  destino: contacto
preguntas:
  - pregunta: "Whether EN 301 549 is the same as WCAG"
    respuesta: "No. For the web and for documents it includes WCAG at level AA, but it also has requirements for software, hardware, voice communication, documentation and support services."
  - pregunta: "When the European Accessibility Act applies from"
    respuesta: "From 28 June 2025, with transition periods until 28 June 2030 for products already in use and for some earlier service contracts."
  - pregunta: "Which version of WCAG a European tender asks for"
    respuesta: "Today, EN 301 549 V3.2.1 refers to WCAG 2.1 level AA. V4.1.1, published in September 2026, moves to WCAG 2.2 and will take effect once it’s cited in the Official Journal of the European Union. Read the tender specifications: some already ask for WCAG 2.2."
---

In a European public tender, two directives ask for website accessibility. The public procurement [Directive 2014/24/EU](https://eur-lex.europa.eu/eli/dir/2014/24/oj) requires accessibility to be taken into account in the technical specifications (article 42). The [European Accessibility Act](https://eur-lex.europa.eu/eli/dir/2019/882/oj), Directive (EU) 2019/882, makes its requirements mandatory when what’s being bought falls within its scope (article 24). The standard a website is measured against is EN 301 549.

## How the European Accessibility Act relates to public procurement

The European Accessibility Act, known as the EAA, regulates products and services sold to consumers, such as e-commerce or banking. It isn’t a procurement law. But its article 24 links the two: when a public body buys a product or service it covers, its accessibility requirements become mandatory in the tender specifications.

In Spain, the public contracts law includes this in its article 126.3: if the European Union has set mandatory accessibility requirements, the technical specifications must refer to them.

<figure class="esquema esquema--pasos">
<ol>
<li><p>Directive 2014/24/EU</p><p>Article 42 asks for accessibility in the technical specifications.</p></li>
<li><p>European Accessibility Act</p><p>Article 24 makes its requirements mandatory in public procurement.</p></li>
<li><p>EN 301 549</p><p>The standard that measures whether a website, a document or a program complies.</p></li>
<li><p>Tender specifications</p><p>They say which version of the standard is required and how you show it.</p></li>
</ol>
<figcaption>How accessibility travels from the European directives to the specifications of a tender.</figcaption>
</figure>

## Which version of EN 301 549 applies

EN 301 549 was created for the public procurement of technology, and today it’s the reference harmonised standard. For the web, it refers to WCAG.

<figure class="esquema esquema--linea">
<ol>
<li><p>2021</p><p>EN 301 549 V3.2.1, with WCAG 2.1 level AA. It’s the version cited in the Official Journal today.</p></li>
<li><p>2 September 2026</p><p>V4.1.1 is published. It moves to WCAG 2.2 and is intended as the harmonised standard for the European Accessibility Act.</p></li>
<li><p>Pending as of 24 December 2026</p><p>Citation of V4.1.1 in the Official Journal. From then on it will have legal effect.</p></li>
</ol>
<figcaption>The versions of EN 301 549 and when they have legal effect.</figcaption>
</figure>

For a website designed today, the sensible choice is to work with WCAG 2.2 now. Meeting it also covers 2.1.

## Why bids lose points in a European tender

These are the most common failings we see in bids and in delivered websites:

- Relying on an overlay. EN 301 549 measures the website that’s delivered, not an add-on that loads on top. An accessibility widget doesn’t change that website. We explain it in [why an accessibility widget doesn’t get you off the hook under Law 11/2023](/en/blog/accessibility-widgets-overlays-spanish-law-11-2023/).
- Languages not marked up. A website in several languages has to say which language each page and each passage is in (WCAG 3.1.1 and 3.1.2). Otherwise the screen reader reads an English notice with the Spanish voice, and nobody can understand it.
- Panels you can’t use without a mouse. If the contract includes an admin panel or a web application, all of it is in scope: every function has to work with a keyboard (WCAG 2.1.1). EN 301 549 also has a chapter on software.
- Forgotten documentation and support. EN 301 549 asks for the product documentation and the support services to be accessible too (chapter 12).

## How we work

We’re a design and development studio in Valencia, Spain. We build on our own technical base, with semantic HTML, focus management and automated checks for contrast, reflow and navigation before every release. Then we review with a keyboard and a screen reader, and write the accessibility statement.

We work in Spanish, Catalan and English, and we can do it for a company that’s bidding or for the agency supporting it.
