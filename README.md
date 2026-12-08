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
| `Videos/` | Tus vídeos cortos (créala al subir el primero) |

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
- `backgroundText`: el texto que se mueve en el fondo de la página.
- `links`: tus enlaces (perfil y servidor de Discord, TikTok, YouTube, Roblox y la comunidad).
- `games`: los juegos que aparecen en la web, su descripción y su enlace. El nombre se lee solo de Roblox.
  En `extra` van datos que Roblox no publica, como el tiempo medio de juego del Creator Hub: cámbialos a mano cuando quieras.
- `models`: las imágenes de tus modelos de Blender.
- Los textos de la web están en `I18N`, en inglés (`en`) y español (`es`).

## Imágenes y vídeos

### Dónde subirlos

En GitHub: **Add file > Upload files** y arrastra los archivos o la carpeta entera.

| Qué | Dónde |
| --- | --- |
| Imágenes | Carpeta `Images` |
| Vídeos cortos (`.mp4`, menos de 25 MB) | Carpeta `Videos`: arrastra la carpeta `Videos` desde tu ordenador y se crea sola |
| Vídeos largos o de más de 25 MB | Súbelos a YouTube y usa el enlace |

GitHub no deja subir desde la web archivos de más de 25 MB, y los vídeos pesados hacen que la web cargue lento. Por eso los largos, mejor en YouTube.

### Nombres que espera la web

- `Images/modelo-1.png`, `Images/modelo-2.png`, `Images/modelo-3.png`: modelos de Blender. La sección "Blender models" solo aparece si existe al menos una.
- `Images/logo.png` y `Images/avatar.png`: se usan si no se puede cargar la imagen de Roblox.
- Capturas propias de un juego: en `games`, por ejemplo `thumbnails: ['Images/geodes-1.png']`.
- Vídeo de un juego: en `games`, por ejemplo `video: 'Videos/shoot-geodes.mp4'` o un enlace de YouTube. Sale primero en la ventana del juego y, si es un archivo, se reproduce sin sonido al pasar el ratón por la tarjeta.
- Sección "Videos": en `videos`, por ejemplo
  `{ src: 'Videos/trailer.mp4', title: { en: 'Trailer', es: 'Tráiler' } }`.
  La sección solo aparece si hay alguno.

GitHub Pages distingue mayúsculas y minúsculas: `Images/Modelo-1.PNG` no es lo mismo que `Images/modelo-1.png`.
