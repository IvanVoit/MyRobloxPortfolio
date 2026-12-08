# IvanVoit Studio | Portfolio

Portfolio de Ivan (IvanVoit), fundador de IvanVoit Studio: juegos de Roblox, mapas por encargo y modelos en Blender.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página |
| `style.css` | Colores, tipografías y diseño |
| `script.js` | Textos (español e inglés), enlaces, juegos y efectos |
| `data/stats.json` | Datos reales de Roblox. Se actualiza solo |
| `.github/workflows/web.yml` | Publica la web y actualiza los datos de Roblox cada 3 horas |
| `Images/` | Tus imágenes |

## Activarlo (solo una vez)

1. Sube todos los archivos al repositorio, incluida la carpeta `.github`.
   Si al arrastrar desde la web de GitHub no se sube la carpeta `.github`, créala a mano:
   **Add file > Create new file**, escribe `.github/workflows/web.yml` como nombre y pega el contenido del archivo.
2. Ve a **Settings > Pages > Build and deployment > Source** y elige **GitHub Actions**.
3. Ve a **Actions > Publicar web con datos de Roblox > Run workflow**.

A partir de ahí, la web se publica sola cada vez que subes cambios y los datos se refrescan cada 3 horas.
Si tu rama principal se llama `master` en vez de `main`, cámbialo en la línea `branches: [main]` de `web.yml`.

## Qué se actualiza solo

- **Meses de experiencia**: se calcula desde `startDate` en `script.js`. Al llegar a 12 meses pasa a años.
- **Juegos publicados y visitas totales**: suma los juegos públicos de la comunidad IvanVoit Studio y de tu perfil.
- **Miembros**, **seguidores**, **amigos**, **avatar** y **logo de la comunidad**.
- **Visitas, likes, favoritos, capturas e iconos** de cada juego.

Para que un juego no cuente (por ejemplo, el obby antiguo), añade su `universeId` a `IGNORE_GAMES` dentro de `web.yml`.

GitHub pausa las tareas programadas si un repositorio público pasa 60 días sin cambios. Si pasa, te llega un correo: entra en **Actions** y pulsa **Enable workflow**.

## Qué cambias tú (al principio de `script.js`)

- `defaultLanguage`: idioma con el que se abre la web (`'en'` o `'es'`).
- `links`: tus enlaces (perfil y servidor de Discord, TikTok, YouTube, Roblox y la comunidad).
- `games`: los juegos que aparecen en la web, su descripción y su enlace. El nombre se lee solo de Roblox.
  En `extra` van datos que Roblox no publica, como el tiempo medio de juego del Creator Hub: cámbialos a mano cuando quieras.
- `models`: las imágenes de tus modelos de Blender.
- Los textos de la web están en `I18N`, en inglés (`en`) y español (`es`).

## Imágenes (carpeta `Images`)

Todas son opcionales:

- `modelo-1.png`, `modelo-2.png`, `modelo-3.png`: modelos de Blender. La sección "Modelos en Blender" solo aparece si existe al menos una.
- `logo.png` y `avatar.png`: se usan si no se puede cargar la imagen de Roblox.
- Miniaturas propias para un juego: ponlas en `thumbnails` dentro de `games`, por ejemplo `['Images/arrows-1.png']`.

GitHub Pages distingue mayúsculas y minúsculas: `Images/Modelo-1.PNG` no es lo mismo que `Images/modelo-1.png`.
