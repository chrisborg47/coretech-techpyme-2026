# CORETECH TechPYME 2026

Landing page estática para CORETECH, una PYME tecnológica ficticia del proyecto universitario Expo TechPYME 2026. El sitio presenta servicios de redes, infraestructura tecnológica y documentación de equipos para pequeñas y medianas empresas.

## Stack

- Next.js
- TypeScript
- App Router
- CSS global
- Exportación estática con `output: "export"`

## Ejecutar localmente

```bash
npm install
npm run dev
```

El sitio se puede abrir en `http://localhost:3000`.

## Compilar

```bash
npm run build
```

La compilación genera la carpeta `out/`, lista para despliegue estático.

## Cloudflare Pages

Configuración sugerida:

- Build command: `npm run build`
- Output directory: `out`

El proyecto no usa backend, base de datos, CMS, autenticación ni APIs externas.
