# Operación de la web

Cómo se construye, se despliega y se mantiene la web de Revista Spirita. Para el equipo y para quien herede el proyecto.

## Trabajar en local

Requisitos: Node 22.23 o superior (ver `.nvmrc`).

```text
npm ci                 # instalar dependencias exactas
npm run dev            # servidor de desarrollo en http://localhost:4321
npm run build          # generar dist/
npm run preview        # servir dist/ como lo haría Hostinger
npm run verificar      # tipos, lint, pruebas, build, enlaces y e2e (lo mismo que la CI)
```

Para las pruebas e2e, la primera vez: `npx playwright install chromium`.

La página de estilo está en `http://localhost:4321/_estilo/`.

## Entornos

| Entorno | Dominio | Rama | Indexable |
|---|---|---|---|
| `local` | `localhost:4321` | cualquiera | No |
| `pruebas` | `pruebas.revistaspirita.com` | `develop` | No (`noindex`, `robots.txt` con `Disallow: /`, contraseña) |
| `produccion` | `revistaspirita.com` | `main` | Sí (salvo `/panel/`, `/ir/`, `/_estilo/`) |

El entorno se elige con la variable `PUBLIC_ENTORNO` al compilar.

## Despliegue (`.github/workflows/deploy.yml`)

- Push a `develop` → pruebas.
- Push a `main`, publicación desde el panel (`repository_dispatch` «contenido-publicado») y cada noche a las 03:15 UTC → producción, **solo si** la variable `PRODUCCION_ACTIVA` vale `si`.
- A mano: pestaña **Actions → Despliegue → Run workflow**, eligiendo el entorno.

Si un paso falla (tipos, build, enlaces rotos), no se sube nada y la web sigue con la versión anterior.

### Preparación (una vez) · tareas de Dirección

1. hPanel → Dominios → **Subdominios**: crear `pruebas`.
2. hPanel → Avanzado → **Directorios protegidos con contraseña**: proteger la carpeta de `pruebas`.
3. hPanel → Avanzado → **Acceso SSH**: activarlo y anotar host, puerto (suele ser `65002`) y usuario.
4. En un ordenador del equipo: `ssh-keygen -t ed25519 -C "deploy-spirita" -f deploy_spirita`. Subir **`deploy_spirita.pub`** en hPanel → Acceso SSH → Claves SSH.
5. GitHub → Settings → Secrets and variables → Actions → **Secrets**:

   | Secreto | Valor |
   |---|---|
   | `HOSTINGER_HOST` | Host SSH de hPanel |
   | `HOSTINGER_PORT` | Puerto SSH (si no se pone, se usa 65002) |
   | `HOSTINGER_USER` | Usuario SSH |
   | `HOSTINGER_SSH_KEY` | Contenido de `deploy_spirita` (la clave **privada**) |
   | `HOSTINGER_PATH_PRUEBAS` | p. ej. `~/domains/pruebas.revistaspirita.com/public_html` (confirmar en hPanel) |
   | `HOSTINGER_PATH_PROD` | `~/domains/revistaspirita.com/public_html` |

   Después, **borrar la clave privada del ordenador**.
6. Crear la rama `develop` desde `main` (si aún no existe) y fusionar ahí el PR de la fase.
7. Cuando Dirección apruebe la nueva web: revisar que `public_html` no tiene nada del equipo que no esté en Git, y crear la variable `PRODUCCION_ACTIVA = si` (Settings → Secrets and variables → Actions → **Variables**). El siguiente push a `main` publicará la web nueva y borrará lo que no venga del build.

Los secretos de Supabase (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`) y `UMAMI_WEBSITE_ID` se añadirán en la fase 1.

## Plan de Hostinger (BUILD.md §13.1)

Tarea de Dirección en hPanel → Facturación. Anotar aquí las respuestas:

- [ ] ¿Los ~33 USD son por mes o por todo el periodo? [PENDIENTE]
- [ ] Fecha y precio de renovación del plan: [PENDIENTE]
- [ ] ¿Dominio incluido el primer año? Precio de renovación: [PENDIENTE]
- [ ] Renovación automática del dominio activada: [PENDIENTE]
- [ ] Incluye SSH / frecuencia de copias / número de buzones / CDN: [PENDIENTE]

## Mantenimiento

- GitHub desactiva los workflows programados de un repositorio sin commits durante 60 días. Si pasa, reactivar el despliegue nocturno en la pestaña Actions.
- Reactivar Supabase si se pausa y `keepalive.yml`: se documentan en la fase 1, cuando exista el proyecto de Supabase.
