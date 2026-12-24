---
titulo: "Web accessibility audits: what they are, how they’re done and what to ask for"
tituloSeo: "Web accessibility audit: what it is and what to ask for"
descripcion: "How an accessibility audit is done with WCAG-EM and EN 301 549, what you should receive and how to check the report before you accept it."
fecha: 2026-12-24
categorias: [auditoria-wcag]
imagen: ../../../assets/blog/auditoria-accesibilidad-web-wcag-em-en-301-549.png
imagenAlt: "Three tiny people climb the leaves of a huge potted plant, on a light green background."
clave: auditoria-wcag-em-en-301-549
autor: johnny
cta:
  titulo: "Commission an audit"
  texto: "We audit your website against WCAG 2.2 and the rules in force, and give you a plan to fix each barrier."
  enlace: "See the audit"
  destino: servicios
  ancla: "#auditoria"
preguntas:
  - pregunta: "What a web accessibility audit is"
    respuesta: "It’s a review that compares a website or app with an accessibility standard, using both tools and people. It ends in a report that says what was reviewed, what passes, what fails and how to fix it."
  - pregunta: "What WCAG-EM is"
    respuesta: "It’s the W3C methodology for evaluating whether a digital product meets WCAG. It has five steps: define the scope, explore the product, select a sample, evaluate it and report. Version 2.0 was published on 23 July 2026."
  - pregunta: "Whether an audit has to use WCAG-EM"
    respuesta: "No. It’s a recommended methodology, not a law. What matters is that the report explains the method used, so that someone else can repeat the review."
  - pregunta: "Whether running an automated tool is enough"
    respuesta: "No. Tools find some of the problems. In Spain, Royal Decree 1112/2018 asks public websites to combine automated checks with a manual review by an expert."
  - pregunta: "How long an audit is valid"
    respuesta: "An audit describes the website on the date it was reviewed. If the design, content or technology changes, whatever has changed needs reviewing again."
  - pregunta: "Whether an audit guarantees there will be no fines"
    respuesta: "No. It shows what state the website was in and what work has been done. The company or organisation that owns the service is still responsible, and the decision belongs to the supervising authority."
---

An accessibility audit compares your website with a standard and tells you what stops people using it, who is affected and how to fix it. For it to be useful to a client, in a tender or in an inspection, it has to say three things: what was reviewed, against which standard and with which method. In Europe the standard is EN 301 549. The best-known method is WCAG-EM, from the W3C.

This article is for whoever commissions the audit. It explains how it’s done, what to ask for before signing and what to check when the report arrives.

## What an accessibility audit is and what it isn’t

It’s a review done by people, with the help of tools. It looks at whether someone can understand the website, move around it and finish what they came to do: buy, book, make an appointment or send an application.

It isn’t:

- The output of a program. A score of 95 out of 100 doesn’t say whether someone can pay.
- A plugin or a widget. [They don’t get you off the hook](/en/blog/accessibility-widgets-overlays-spanish-law-11-2023/).
- An accessibility statement. The statement is written afterwards, using what the audit says.
- A certificate. Certification is a different process, done by a different body.

## The three pieces: WCAG, EN 301 549 and WCAG-EM

They’re often mixed up because all three appear in tenders and quotes.

- WCAG is the set of guidelines. It says what a website has to meet. The current version is 2.2 and the usual level is AA.
- EN 301 549 is the European standard. For websites it includes WCAG and adds other requirements.
- WCAG-EM is the method. It says how to check, step by step.

What gets measured is in the first two. How it’s measured is in the third. EN 301 549 itself explains that its annex C makes it possible to determine whether each requirement is met, but doesn’t provide a testing methodology. That’s why the method has to be agreed when you commission the audit.

## Which version of the standard to ask for

A change is under way here, and it’s worth writing it properly into the contract.

<figure class="esquema esquema--linea">
<ol>
<li><p>23 July 2026</p><p>The W3C publishes WCAG-EM 2.0. It’s no longer just for websites: it also covers apps and other digital products.</p></li>
<li><p>2 September 2026</p><p>EN 301 549 V4.1.1 is published and moves to WCAG 2.2.</p></li>
<li><p>31 May 2027</p><p>Deadline for each country to publish it as a national standard.</p></li>
<li><p>31 May 2028</p><p>Deadline to withdraw national standards that conflict with it.</p></li>
</ol>
<figcaption>The dates for the methodology and the European standard.</figcaption>
</figure>

[EN 301 549 V4.1.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf) has been published, but that doesn’t make it the legal reference. For public websites in Spain, [Royal Decree 1112/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699) presumes a website complies when it follows the standard cited in the Official Journal of the European Union (article 6). As of 24 December 2026, we’re not aware of V4.1.1 being cited. The reference is still V3.2.1, with WCAG 2.1.

The practical answer is to ask for both: an audit against V4.1.1 and WCAG 2.2 level AA, with a report that also says whether V3.2.1 is met. WCAG 2.2 adds six criteria at levels A and AA, so a single review can answer almost everything.

## How it’s done: the five steps of WCAG-EM

[WCAG-EM 2.0](https://www.w3.org/TR/WCAG-EM/) organises the audit into five steps. If you know the steps, you can read any report and see which one is missing.

<figure class="esquema esquema--pasos">
<ol>
<li><p>Scope</p><p>What is reviewed, at which level and with which browsers and assistive technologies.</p></li>
<li><p>Exploration</p><p>What the website contains: common pages, essential functions and types of content.</p></li>
<li><p>Sample</p><p>Which pages represent the whole, plus some chosen at random.</p></li>
<li><p>Evaluation</p><p>Each page and each complete process, criterion by criterion.</p></li>
<li><p>Report</p><p>Results, examples and everything decided in the previous steps.</p></li>
</ol>
<figcaption>The five steps of WCAG-EM 2.0, from scope to report.</figcaption>
</figure>

### 1. Define the scope

This is where you decide what’s included: the whole website, an app, the private area, the shop, the languages, the mobile version. Third-party services count too, such as the payment gateway or the booking system.

You can’t leave out a part that would change the result. If the shop is audited without the payment, the audit doesn’t answer the important question.

This step also settles which browsers and screen readers the website has to work with.

### 2. Explore the website

The auditor goes through the website before measuring anything, looking for the common pages, the essential functions, the different types of page and the technology it’s built with. The sample comes from here.

### 3. Select the sample

On a large website, not every page is reviewed. A sample is chosen to represent the whole, and it has three parts:

- A structured part: home, contact, help, login, search, forms and an example of each type of page.
- A random part, equal to 10 per cent of the structured one. With 30 pages chosen, that’s 3 more.
- Complete processes, from start to finish. If a page in the sample is one step of a purchase, every step is reviewed.

The random part acts as a check. If it turns up new problems or content, the sample wasn’t representative and has to be extended.

### 4. Evaluate

Each page in the sample is checked with tools and by hand. The manual review includes using the website with only a keyboard, with a screen reader and with enlarged text, and testing what happens when someone makes a mistake in a form.

WCAG-EM also recommends involving people with disabilities. It isn’t compulsory, but it finds barriers that an expert review can miss.

### 5. Report

The report documents the outcome of each step. Not just the errors: also what was reviewed, how it was chosen and what passes. WCAG-EM asks for at least one example of each criterion that isn’t met.

The methodology allows an overall score but doesn’t recommend it, because there’s no reliable way to calculate one.

## Why a WCAG audit may not be enough

This is the point most often missed. WCAG-EM checks WCAG. EN 301 549 asks for more.

For a website, most of the requirements are in chapter 9, which contains WCAG. But others may apply too:

- Chapter 10, if the website offers documents to download, such as a PDF.
- Chapter 7, if there are videos: captions, audio description and their controls.
- Chapter 6, if there is real-time voice or video communication.
- Chapter 11, if an app is being audited.
- Chapter 12, on documentation and support services.
- Some general requirements in chapter 5.

The standard works by conditions: a requirement applies only if the website has the thing it refers to. So a good report doesn’t skip those chapters. It says which ones don’t apply and why.

If the report only talks about WCAG, it may be a good WCAG audit. It doesn’t show that EN 301 549 is met.

## What you should receive

- A summary for decision makers, without technical language: what state the website is in and what’s urgent.
- The scope: what was reviewed, what was left out and why.
- The standard and its version, and the method and its version.
- The full list of pages and processes in the sample, and how the random part was chosen.
- The review dates, browsers, screen readers and tools.
- The result for each requirement: pass, fail or not applicable.
- Each problem with its page, a screenshot or code snippet, who it affects and how to fix it.
- An order of priorities and a work plan.
- A draft accessibility statement, if you asked for one.
- The report itself in an accessible format.

The last point looks like a detail. An accessibility report in a PDF that can’t be read with a screen reader says a lot about whoever signs it.

### If you’re a public body in Spain

Article 17 of Royal Decree 1112/2018 asks for the website to be reviewed during design, before launch and periodically afterwards. The review has to cover every requirement and combine automated and manual testing. The result is the accessibility review report.

Spain’s Web Accessibility Observatory has a template for that report. Ask for it when you commission the audit, because it has its own format: requirement by requirement and page by page.

The sample is also regulated for official monitoring. [Implementing Decision (EU) 2018/1524](https://www.boe.es/doue/2018/256/L00108-00116.pdf) includes the home page, login, sitemap, contact, help, legal information, the accessibility statement, an example of each type of service, documents and at least 10 per cent of pages chosen at random.

### If you’re a company

Spain’s [Law 11/2023](/en/blog/spain-law-11-2023-accessibility-deadlines-fines/) doesn’t set a report format. It does ask you to explain how the service meets the accessibility requirements (article 13.2). An audit with a well-documented scope, sample and results is the basis for that explanation.

## How to commission an audit

A good brief fits on one page. This is what’s needed for two quotes to be comparable:

1. The address of the website or app and the parts it has: shop, private area, languages, documents.
2. Why you need the audit: a legal obligation, a tender, a redesign or a complaint.
3. The processes that can’t fail. Three or four are usually enough to start with.
4. The standard and level: EN 301 549, with the version, and WCAG 2.2 level AA.
5. The method: WCAG-EM 2.0 or an equivalent, explained in the report.
6. The browsers and screen readers to test with.
7. The deliverables, using the list in the previous section.
8. Whether it includes a second review after the fixes, or what that costs separately.
9. Test access, if there are private areas. With made-up data, never your customers’ real data.

You can copy this paragraph into a tender or an email:

> Accessibility audit of [website or app] against EN 301 549 V4.1.1 and WCAG 2.2 level AA, stating whether V3.2.1 is also met. The audit will follow the WCAG-EM 2.0 methodology or an equivalent, which will be described in the report. The sample will include representative pages, a part chosen at random and the complete processes for [purchase, booking, application]. The review will combine automated tools and manual testing with a keyboard and a screen reader. The report will state the result for each applicable requirement, justify those that don’t apply and be delivered in an accessible format. A second review of the fixed problems will be quoted separately.

### What to ask before hiring

- Who will do the review and what experience they have.
- Which part is done by hand.
- Which screen readers are used for testing.
- Whether people with disabilities take part.
- Whether you can see a sample report.
- What happens if you don’t understand a result: whether there’s a meeting to explain it.
- Whether the auditor also designed or built the website. It doesn’t invalidate the audit, but you need to know.

## How to check that the audit is valid

You don’t need to know about code. With the report in front of you, check each of these:

- It says which version of the standard and of WCAG was used.
- It says which method was followed.
- It gives the address of every page reviewed.
- Part of the sample was chosen at random, and it explains how.
- The important processes are complete, right to the last screen.
- Every requirement appears, not just the ones that fail.
- Those that don’t apply have a reason.
- There is manual testing, with the browser and screen reader used.
- Each problem can be found and repeated from what the report says.
- The dates and the name of whoever signs it are there.

Try a test as well. Choose three problems from the report and ask your team to find them using only what’s written. If they can’t, the report won’t help anyone fix them.

### Warning signs

- The report is the output of a program with a logo on top.
- It claims the website will be 100% accessible.
- It gives a score and doesn’t explain how it’s calculated.
- There’s no list of pages.
- Everything is fine. On a website of any size, that’s very rare.
- The solution it proposes is to install a widget.

## What guarantees you can ask for

It helps to separate what can be guaranteed from what can’t.

<figure class="esquema esquema--comparar">
<ul>
<li><p>You can ask for</p><ul><li>A method that’s described and repeatable</li><li>A justified sample</li><li>The price of a second review after the fixes</li><li>Confidentiality about access and data</li><li>Corrections if the report has a mistake</li></ul></li>
<li><p>Nobody can assure you</p><ul><li>That no barriers are left</li><li>That the website will be the same in six months</li><li>That no complaint or fine will come</li><li>That the pages not reviewed comply</li></ul></li>
</ul>
<figcaption>An audit answers for its method and for what it reviewed, not for everything that may happen later.</figcaption>
</figure>

The W3C is clear about it: evaluating a sample isn’t enough to claim that a whole website meets WCAG. It does let you say with confidence what state it’s in, if the sample is good.

### Audit and certification

They’re different things. An audit can be done by a studio, a consultancy or your own team. For certification, article 17 of Royal Decree 1112/2018 refers to a body whose technical competence is recognised by ENAC, Spain’s national accreditation body, or an equivalent. It’s an option, not an obligation.

If someone offers you a certificate, ask who issues it, under what accreditation and which pages it covers.

## What to do when the report arrives

1. Ask for a meeting to understand it, with whoever decides and whoever will do the fixing.
2. Start with whatever stops people finishing a process. Then whatever repeats on every page, because it’s fixed once.
3. Give each problem an owner and a date.
4. Ask for the second review once it’s fixed.
5. Publish or update the accessibility statement, with what’s still pending.
6. Decide when to review again. On Spanish public websites, the statement is updated at least once a year or after each review (article 15).

An audit left in a drawer doesn’t improve the website, however good it is.

## If you do audits or advise those who commission them

Sometimes a project needs a second look, more hands or someone to fix what the report points out. If you do audits, handle legal compliance for other companies or prepare tenders, we can work together. [Tell us what you do](/en/contact/).

This article explains the rules and is not a substitute for legal advice on your case.
