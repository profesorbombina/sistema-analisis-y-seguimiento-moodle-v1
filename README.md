# Análisis y Seguimiento de un Curso de Moodle

MVP local de la futura plataforma SaaS para analizar el Calificador y los Participantes de cursos Moodle.

## Estado actual

- Sitio público: Inicio, Quiénes somos, Precios y Contacto.
- Acceso y panel privado en modo demostración.
- Nuevo análisis con guardado local de reportes.
- Historial y detalle de reportes.
- Panel de administración.
- Esquema PostgreSQL preparado.
- Plan mensual: ARS 25.000.
- Plan anual: ARS 250.000.

Los reportes demo se guardan en `localStorage`. El próximo hito conecta autenticación, PostgreSQL, archivos privados y pagos reales.

## Ejecutar localmente

El proyecto usa el runtime de Node incluido en Codex. Con Node.js instalado:

```bash
pnpm install
pnpm dev
```

Abrir `http://localhost:3000`.

## PostgreSQL

Cuando Docker Desktop esté instalado:

```bash
docker compose up -d
```

Esto crea PostgreSQL en el puerto `5432` y ejecuta `database/init.sql`.

## Configuración

Copiar `.env.example` como `.env.local`. Los correos de administración y contacto son configurables y podrán cambiarse al adoptar un dominio propio.
