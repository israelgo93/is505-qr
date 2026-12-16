# Pase · Gestión de eventos y control de asistencia

Adaptación educativa de código abierto con interfaz web, API de Node.js y base de datos PostgreSQL de Supabase. Se conserva la licencia [MIT](LICENSE) del [proyecto original KrisOsoM/qr-local](https://github.com/KrisOsoM/qr-local/tree/ddec435ae6b9df6e442a7579186bb651984e9406). Los componentes integrados se detallan en [los avisos de terceros](THIRD_PARTY_NOTICES.md).


## Aplicación

La versión de partida para el examen está en la rama examen. La aplicación incluye un formulario web, una API de Node.js 24 y el script de base de datos de la carpeta supabase/migrations. Usa un proyecto de Supabase propio y vacío. Las tablas están en el esquema pase. `tickets.space,eventId` relaciona cada entrada con su evento mediante la clave compuesta con `events.space,id`.

La configuración del servidor requiere `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`, que pueden definirse en `.env.local` para la ejecución local. Usa la clave publicable y conserva las claves fuera de Git. Los scripts `npm test`, `npm run build` y `npm start` permiten probar, compilar y servir la aplicación. El puerto predeterminado es el 3000.

## Ejecución local

1. Crea un proyecto Supabase gratuito y vacío, sin registrar una tarjeta. En su editor SQL, ejecuta `supabase/migrations/20261216161000_esquema_qr.sql`.
2. Crea `.env.local` con `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` de ese proyecto. No uses la clave `service_role`.
3. Ejecuta `npm ci`, `npm test`, `npm run build` y `npm start`; abre <http://localhost:3000>.
4. Crea un evento y emite una entrada con alias ficticios. Al validar el código QR, el primer ingreso se registra y el segundo se rechaza. Las filas `pase.tickets.space,eventId` apuntan a `pase.events.space,id`.

## Contenedor

Con `.env.local` preparado, ejecuta `docker compose up --build -d` y abre <http://localhost:8072>. Los registros se guardan en Supabase, por lo que permanecen al reiniciar el contenedor con `docker compose restart`. Los datos son ficticios y quedan aislados por la cookie del navegador.

## CI y despliegue

`.github/workflows/ci.yml` ejecuta las pruebas, la compilación y la prueba SQL de aislamiento en cada push a `examen` y en cada pull request a esa rama. El despliegue de producción depende del resultado correcto de ese trabajo.

Para habilitar el despliegue automático, configura en GitHub Actions los secretos `VERCEL_TOKEN`, `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID`. En el proyecto de Vercel, configura `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` como variables de entorno de producción. El flujo publica desde `examen` usando Vercel CLI después de que CI pase. Nunca agregues valores de estos secretos a Git, capturas o video.

## Datos

GET y PUT en /api/workspace consultan y guardan datos a través de la API de Supabase. El servidor valida las reglas de cada aplicación y envía una clave de espacio derivada de una cookie aleatoria. PostgreSQL aplica el control de acceso por filas, verifica las relaciones entre tablas y usa una revisión para evitar sobrescrituras. Cada navegador conserva su propio espacio. Prueba el guardado y la lectura desde el mismo navegador y dirección.

Usa únicamente datos ficticios. La separación de las sesiones de demostración no sustituye la autenticación de usuarios de un servicio real.
