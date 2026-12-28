# Checklist antes de publicar una web

De PotenciApp: https://www.potenciapp.com/recursos
Revisada el 28/12/2026. Licencia: usala, cambiala y compartila libremente.

Copiala en tu repo como `CHECKLIST.md` o en un issue, y marcá lo que ya probaste.

## Secretos y configuración
- [ ] No hay claves, tokens ni `.env` en el repo, tampoco en commits viejos
- [ ] Si una clave se subió alguna vez, está revocada y cambiada, no solo borrada
- [ ] Ninguna clave privada llega al navegador (revisar el bundle y las variables públicas)
- [ ] Los errores en producción no muestran stack traces ni consultas
- [ ] El panel, las rutas de prueba y los source maps que no querés mostrar no son públicos

## Accesos
- [ ] Cada endpoint controla permisos en el servidor, no solo en la interfaz
- [ ] Con el usuario A no se puede leer ni editar un recurso del usuario B cambiando el ID
- [ ] Las reglas de la base (RLS o equivalente) están activas y probadas sin sesión
- [ ] No quedan usuarios de prueba ni contraseñas por defecto

## Contraseñas y sesiones
- [ ] Contraseñas con Argon2id (mínimo 19 MiB, t=2, p=1), o scrypt. Nunca en texto plano ni cifradas
- [ ] Cookies de sesión con `Secure`, `HttpOnly` y `SameSite`
- [ ] El ID de sesión cambia al iniciar sesión, y salir la invalida en el servidor
- [ ] Hay límite de intentos en login, registro y recuperación

## Entradas
- [ ] Consultas parametrizadas en todos lados
- [ ] El servidor valida tipo, largo y formato, aunque el formulario ya lo haga
- [ ] El HTML que escriben los usuarios se sanea antes de mostrarlo
- [ ] Los archivos subidos tienen límite de tamaño y de tipo
- [ ] Los webhooks (pagos, sobre todo) verifican la firma

## Cabeceras y HTTPS
- [ ] Todo redirige a HTTPS
- [ ] `Strict-Transport-Security` (sin `preload` hasta estar seguro)
- [ ] `Content-Security-Policy` con `frame-ancestors`
- [ ] `X-Content-Type-Options: nosniff`
- [ ] `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] `Permissions-Policy` con lo que no usás apagado
- [ ] CORS sin `*` si hay credenciales
- [ ] Sin `X-Powered-By`
- [ ] Probado en https://developer.mozilla.org/en-US/observatory

## Dependencias
- [ ] Lockfile en el repo y sin vulnerabilidades altas sin revisar
- [ ] Se sacaron los paquetes que no se usan
- [ ] CI con permisos mínimos

## Que funcione
- [ ] Formularios probados de punta a punta: el mensaje llega de verdad
- [ ] Pago probado, también el rechazado y el que queda pendiente
- [ ] Probada en un celular real y con conexión lenta
- [ ] Se puede usar con teclado, y las imágenes tienen texto alternativo
- [ ] La página 404 existe y las direcciones viejas redirigen

## Que se encuentre
- [ ] Título y descripción propios en cada página
- [ ] `sitemap.xml` y `robots.txt` correctos: producción NO tiene `noindex`
- [ ] Imagen para compartir (Open Graph) probada

## Por si algo sale mal
- [ ] Hay copia de seguridad y se probó restaurarla
- [ ] Se sabe cómo volver a la versión anterior
- [ ] Alguien recibe un aviso si se cae o si hay errores
- [ ] Dominio, hosting y cuentas a nombre del cliente
