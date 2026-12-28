---
title: "Cómo achicar fotos sin que se vean mal, gratis y sin subirlas a ningún lado"
description: Para que tu web cargue rápido y las fotos se vean bien. Medidas para copiar, Squoosh paso a paso y cómo mejorar una foto chica.
date: 2026-12-28
tag: Fotos
cover: /blog/covers/achicar-fotos-sin-perder-calidad.jpg
category: tools
author: Equipo PotenciApp
---

**La respuesta corta:** entrá a [Squoosh](https://squoosh.app), arrastrá la foto, bajala a 1.600 píxeles de ancho, elegí WebP con calidad 75 y descargala. Pasa de varios megas a unos cientos de kilobytes y a simple vista se ve igual.

Squoosh es gratis, de código abierto y trabaja en tu navegador: la foto no se sube a ningún servidor.

## Por qué vale la pena

Una foto del celular pesa entre 3 y 8 megas. Si tu página tiene diez, alguien con datos móviles espera un montón y se va. Achicarlas suele ser lo más barato que podés hacer para que tu web cargue mejor. Podés [medir la tuya acá](/blog/web-lenta-como-medirla).

Además, guardar miles de fotos enormes te llena el celular y la nube.

## Qué medida usar

| Para qué | Ancho | Formato |
| --- | --- | --- |
| Foto grande de portada en la web | 1.920 px | WebP |
| Foto de producto | 1.200 a 1.600 px | WebP o JPG |
| Miniatura en un listado | 600 px | WebP |
| Mandar por mail | 1.600 px | JPG |
| Logo o dibujo con fondo transparente | El tamaño real | PNG o SVG |
| Imprimir | No la achiques | La original |

Son medidas de referencia. Si tu plataforma pide otra, usá esa. Tiendanube, Mercado Libre y las redes vuelven a comprimir la foto cuando la subís, así que no hace falta exagerar.

## Paso a paso en Squoosh

1. Abrí squoosh.app y arrastrá la foto.
2. A la derecha, activá **Resize** y poné el ancho. El alto se calcula solo.
3. En **Compress**, elegí **WebP** si es para una web, o **MozJPEG** si la vas a mandar por mail.
4. Mové la calidad entre 70 y 80. La línea del medio te deja comparar el antes y el después.
5. Descargala con el botón de abajo.

Mirá las letras, las caras y los bordes: ahí se nota primero si te pasaste.

Trabaja de a una foto. Si tenés cien, usá un programa instalado: [GIMP](https://www.gimp.org/downloads/) o [ShareX](https://getsharex.com/) en Windows ayudan, y en Omni Tools hay más [herramientas para imágenes](https://omnitools.app).

Si las fotos están en el celular, primero [pasalas a la compu sin que pierdan calidad](/blog/pasar-archivos-celular-pc-sin-cable).

## ¿Y si la foto es muy chica?

Es el problema contrario: el proveedor te manda una imagen de 400 píxeles. [Upscayl](https://upscayl.org) la agranda con inteligencia artificial. Es gratis, de código abierto, y trabaja en tu computadora. Necesita una placa de video compatible con Vulkan, así que en equipos viejos puede no andar.

Ojo con esto: **agrandar así es inventar detalles**. En una tela puede dibujar una trama que no existe. Compará con el producto real antes de publicarla, porque si el cliente recibe otra cosa, el reclamo es tuyo.

## Fotos que venden más que las perfectas

- **Luz de ventana, de costado.** Sin flash.
- **Fondo liso.** Una cartulina blanca alcanza.
- **Una foto con medida.** En la mano, puesta o al lado de algo conocido.
- **La etiqueta y la costura.** Es lo que la gente mira en el local.

Y guardá siempre la original en una carpeta aparte. La achicada no se puede volver a agrandar sin perder.

## Preguntas frecuentes

### ¿Qué es WebP? ¿Lo abre cualquiera?

Es un formato que pesa menos que un JPG con calidad parecida. Lo abren todos los navegadores actuales. Algunos programas viejos no, así que para mandar por mail conviene JPG.

### ¿Squoosh guarda mis fotos?

El proyecto dice que la compresión se hace en tu equipo. Sí usa estadísticas de Google sobre el uso de la página, como el tamaño antes y después.

### ¿Achicarlas ayuda a aparecer en Google?

La velocidad es una de las cosas que mira, pero no la principal. El motivo más fuerte es otro: que la gente no se vaya antes de ver el producto.

Empezá por la foto de portada de tu web. Es la que más pesa y la que ven todos.
