---
title: "Checklist de seguridad antes de publicar una web (para descargar)"
description: Qué revisar antes de salir a producción: claves, permisos, sesiones, cabeceras y copias. En Markdown, para tu repo.
date: 2026-12-28
tag: Programación
cover: /blog/covers/checklist-seguridad-antes-de-publicar-web.jpg
category: tools
author: Equipo PotenciApp
---

**La respuesta corta:** antes de publicar, probá tres cosas: que no haya claves en el repo, que un usuario no pueda ver datos de otro cambiando un número en la URL, y que la base no responda sin sesión. Son de las fallas más comunes y más caras.

[Descargar la checklist](/recursos/checklist-antes-de-publicar.md)

Es un archivo Markdown con casillas. Copialo en tu repo o pegalo en un issue de GitHub y vas tildando. Usalo y modificalo libremente.

## Primero: accesos

El primer puesto del [OWASP Top 10 de 2025](https://top10.owasp.org/2025/), la lista de riesgos más usada del mundo web, es el control de acceso roto. Se prueba así:

1. Creá dos usuarios, A y B.
2. Con A, abrí algo tuyo y copiá la dirección o el pedido: `/api/pedidos/1042`.
3. Entrá con B y pedí lo mismo.
4. Cerrá la sesión y pedilo de nuevo.

En los dos últimos casos tiene que decir que no. Esconder el botón en la pantalla no protege nada: el control va en el servidor.

Si usás Supabase o Firebase, revisá las reglas de cada tabla. La clave pública está en el navegador de todos, así que sin reglas la base queda abierta.

## Claves

Buscá en todo el historial, no solo en la versión actual:

```bash
git log -p --all -G "(api[_-]?key|secret|password|token)" -- . ":(exclude)*.lock"
```

Si aparece una clave real, **borrarla del código no alcanza**. Revocala y generá otra. Alguien pudo haberla copiado.

## Contraseñas y sesiones

Las guías de OWASP para [guardar contraseñas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) y [manejar sesiones](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) resumidas:

- **Argon2id**, con 19 MiB de memoria, 2 iteraciones y paralelismo 1 como mínimo. Si no podés, scrypt.
- Cookies con `Secure`, `HttpOnly` y `SameSite`.
- Cambiá el identificador de sesión al iniciar sesión.
- Salir tiene que invalidar la sesión en el servidor, no solo borrar la cookie.

Mejor todavía: usá un servicio o una librería probada, y no escribas tu propio login.

## Cabeceras para empezar

```text
Strict-Transport-Security: max-age=63072000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
```

No las pegues sin probar:

- **La CSP de ejemplo es estricta.** Va a bloquear mapas, analíticas y pagos hasta que los agregues. Empezá con `Content-Security-Policy-Report-Only`.
- **HSTS con `includeSubDomains`** obliga a HTTPS en todos los subdominios. Confirmá que lo tengan. No agregues `preload` hasta estar seguro, porque es difícil volver atrás.
- **Permissions-Policy** así apaga la ubicación. Si tu web la usa, sacala de la lista.

Después pasá el [HTTP Observatory de MDN](https://developer.mozilla.org/en-US/observatory).

## Lo que no es seguridad pero arruina una entrega

- El formulario dice "enviado" y el mail no llega a nadie.
- Producción quedó con `noindex` y Google no la muestra.
- El pago rechazado deja el pedido como cobrado.
- Nadie probó restaurar la copia de seguridad.
- El dominio quedó a nombre del programador. [No debería](/blog/cuentas-a-tu-nombre-agencia-programador).

Todo eso también está en el archivo. Para probarlo más rápido, mirá estas [herramientas gratis para programadores](/blog/herramientas-web-gratis-para-programadores).

## Preguntas frecuentes

### ¿Con esto la web queda segura?

Queda mejor que la mayoría, pero no reemplaza una auditoría. Si manejás pagos propios, datos de salud o muchos usuarios, contratá a alguien que la pruebe.

### ¿Sirve para un sitio hecho con inteligencia artificial?

Es donde más sirve. El código suele funcionar a la primera, y por eso nadie revisa los permisos. Escribimos sobre [páginas hechas con IA](/blog/pagina-web-hecha-con-ia).

### Soy el cliente, no el programador. ¿Me sirve?

Pasásela a quien te hace la web y pedile que la devuelva completa. Para tu parte tenés [qué revisar antes del último pago](/blog/como-recibir-proyecto-terminado-checklist).

Probá solo sitios tuyos o con permiso de quien es dueño. En los ajenos, aunque tengas buena intención, podés meterte en un problema.
