# Despliegue a Render + Railway

## Resumen
- Railway: crea un proyecto PostgreSQL y copia la `DATABASE_URL` proporcionada.
- Render: crea un servicio Web (Node) apuntando al repo; en settings de servicio añade `DATABASE_URL` con la URL de Railway.

---

## Recomendaciones de configuración en Render
- Build Command: `npm ci && npm run prisma:generate && npm run build`
  - Esto asegura que Prisma y el cliente se generen durante el build.
- Start Command: `npm run start:prod`
- Environment:
  - `DATABASE_URL` = (cadena desde Railway)
  - `PORT` = `3015` (o deja vacío para usar el valor por defecto que asigna Render)
  - `NODE_ENV` = `production`

- Health check URL (Render): `https://<your-service>.onrender.com/health` (GET)

---

## Railway (Postgres)
1. En Railway, crea un nuevo proyecto y añade un plugin PostgreSQL.
2. Copia la `DATABASE_URL` que Railway proporciona.
3. Pégala en Render como variable de entorno `DATABASE_URL`.

---

## Migraciones y Prisma
- Las migraciones ya están en `prisma/migrations/`.
- En producción ejecuta: `npx prisma migrate deploy` durante el build o en el `start` (ver nota abajo).

Nota: Ejecutar `prisma migrate deploy` en el `CMD` de Docker o en el `Start Command` es una práctica común para asegurar que la DB esté actualizada antes de iniciar la app.

---

## Opciones de despliegue
- Opción A (sin Docker): usar el servicio Node de Render con los comandos de Build/Start arriba.
- Opción B (con Docker): crear un `Dockerfile` que haga `npm run build` y luego `npx prisma migrate deploy && npm run start:prod` al iniciar.

---

## Pasos rápidos
1. Crear DB en Railway.
2. En Render, crear servicio Web apuntando a tu repo.
3. En Render -> Environment, añadir `DATABASE_URL` (de Railway), `PORT` (opcional), `NODE_ENV=production`.
4. Configurar Build/Start como arriba.
5. Deploy y verificar `/health` y logs.

---

Si quieres, puedo generar un `Dockerfile` o un template `render.yaml` para automatizar la creación del servicio en Render.
