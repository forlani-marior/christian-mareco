# Christian Mareco · Mantenimiento de piletas

Sitio estático con HTML, CSS y JavaScript. Incluye la galería completa de 17 fotografías y 3 videos optimizados.

## Deploy manual

Subí el contenido de este repositorio a la raíz del alojamiento que elijas. El archivo de entrada es `index.html`. No hace falta instalar dependencias ni ejecutar un build.

- Directorio de publicación: raíz del repositorio (`.`).
- Comando de build: ninguno.
- Conservá la carpeta `assets/` y los archivos CSS y JavaScript junto a `index.html`.
- Las rutas de recursos empiezan con `/`, por lo que el sitio está preparado para servirse en la raíz de un dominio.
- `_headers` contiene cabeceras para alojamientos que admiten ese formato. En otros servidores, se pueden configurar sus equivalentes.

## Dominio y SEO

Antes de publicar en otro dominio, reemplazá `https://cm-mareco-piletas.serviojoaquin.chatgpt.site` por la URL definitiva en `index.html`, `sitemap.xml`, `robots.txt` y `llms.txt`. Esto actualiza las referencias canónicas, Open Graph, los datos estructurados y el sitemap.

El repositorio contiene únicamente los archivos del sitio y esta documentación. No se incluyen workflows de GitHub Actions ni configuración de GitHub Pages.
