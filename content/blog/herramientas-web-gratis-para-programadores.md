---
title: "16 herramientas gratis para programadores que vas a usar todas las semanas"
description: JSON, regex, APIs, diagramas, bases de datos y rendimiento. Casi todas de código abierto, con qué datos no conviene pegar.
date: 2026-12-28
tag: Programación
cover: /blog/covers/herramientas-web-gratis-para-programadores.jpg
category: tools
author: Equipo PotenciApp
---

**La respuesta corta:** si guardás solo tres, que sean [IT-Tools](https://it-tools.tech) para lo de todos los días, [CyberChef](https://gchq.github.io/CyberChef/) para decodificar cualquier cosa y [DevDocs](https://devdocs.io) para documentación sin conexión.

Revisamos la licencia y la actividad de cada proyecto el 28 de diciembre de 2026. Marcamos cuáles no son de código abierto.

## Navajas suizas

- **[IT-Tools](https://it-tools.tech)** (GPL-3.0). Decenas de utilidades en una página: UUID, hash, JWT, cron, base64, conversión de fechas. Se puede instalar en tu servidor.
- **[CyberChef](https://gchq.github.io/CyberChef/)** (Apache-2.0). Encadenás operaciones como en una receta: de base64 a gzip, de gzip a JSON. Trabaja en el navegador.
- **[Omni Tools](https://omnitools.app)** (MIT). Más general: imágenes, PDF, texto, listas y números, procesados en tu equipo.

## Texto y datos

- **[regex101](https://regex101.com)** (gratis, no es abierto). Explica cada parte de una expresión regular y muestra las coincidencias en vivo. Elegí bien el motor: no es lo mismo JavaScript que PCRE.
- **[DBeaver Community](https://dbeaver.io/download/)** (Apache-2.0). Un cliente de escritorio para casi cualquier base de datos.

## APIs

- **[Hoppscotch](https://hoppscotch.io)** (MIT). Probás una API desde el navegador, sin instalar nada. La cuenta solo hace falta para sincronizar.
- **[Bruno](https://www.usebruno.com)** (MIT). Guarda las colecciones como archivos de texto en tu carpeta, así van al repo junto con el código. Funciona sin conexión.

## Diagramas y diseño

- **[Excalidraw](https://excalidraw.com)** (MIT). Una pizarra con estilo dibujado a mano, ideal para explicar una idea en cinco minutos.
- **[draw.io](https://app.diagrams.net)** (código Apache-2.0). Para diagramas más formales, de red o de base de datos.
- **[Penpot](https://penpot.app)** (MPL-2.0). Diseño de interfaces en equipo, con opción de instalarlo en tu servidor.
- **[SVGOMG](https://jakearchibald.github.io/svgomg/)** (MIT). Achica un SVG y te deja ver qué se rompe.

## Documentación y compatibilidad

- **[DevDocs](https://devdocs.io)** (MPL-2.0). Junta la documentación de decenas de lenguajes y librerías, con buscador rápido y modo sin conexión.
- **[Can I use](https://caniuse.com)** (datos CC-BY-4.0). Qué navegadores soportan cada función.

## Antes de publicar

- **[PageSpeed Insights](https://pagespeed.web.dev)** (de Google). Velocidad, con datos reales si tu sitio tiene visitas suficientes.
- **[HTTP Observatory](https://developer.mozilla.org/en-US/observatory)** (de MDN). Revisa las cabeceras de seguridad.
- **[WAVE](https://wave.webaim.org)** (gratis, no es abierto). Errores de accesibilidad sobre la propia página.

Con esas tres más nuestra [checklist de seguridad](/blog/checklist-seguridad-antes-de-publicar-web) cubrís lo básico de una entrega.

## Qué no pegar en una web

Que una herramienta sea gratis y útil no quiere decir que sea el lugar para un secreto. No pegues:

- tokens o claves de producción, ni siquiera "para ver qué tienen adentro";
- un JWT real de un usuario;
- volcados de base de datos con nombres, mails o DNI;
- código de un cliente que firmó confidencialidad.

Usá datos inventados, o una herramienta instalada en tu máquina. Vale lo mismo para los asistentes de inteligencia artificial.

Si trabajás en un equipo, instalar IT-Tools o CyberChef en un servidor propio lleva poco tiempo y resuelve la tentación.

## Preguntas frecuentes

### ¿Puedo usarlas en trabajos pagos?

Sí, usar la herramienta no te obliga a nada. Las condiciones de la licencia importan si copiás o modificás su código para repartirlo. Con GPL eso incluye compartir tus cambios.

### ¿Por qué Bruno o Hoppscotch y no Postman?

Es cuestión de cómo trabajás. Bruno gana si querés que las pruebas vivan en el repo. Hoppscotch, si querés algo rápido desde cualquier computadora. Si tu equipo ya usa Postman y le funciona, no hace falta cambiar.

### ¿Cuál falta?

Seguro que varias. Escribinos con la tuya y la revisamos para sumarla.

¿Tenés un fin de semana libre? Mirá los [hackatones online que vienen en 2027](/blog/hackatones-2027-online) y ponelas a prueba.
