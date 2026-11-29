# Lista de Casa (compras + tareas Mau / Cyn)

Web instalable (PWA), diseño "Noche". Sin login: se abre con un link en iPhone y Android.

- Frontend: `index.html` (HTML/CSS/JS, sin build).
- Backend: `api/lista.js` (función serverless) guarda todo en un archivo JSON de Vercel Blob.

## Publicar en Vercel
1. Importar este repo en Vercel con **Root Directory = `lista-casa`**, framework "Other".
2. En el proyecto: Storage > Create > Blob (público) y conectarlo (crea `BLOB_READ_WRITE_TOKEN`).
3. Deploy. Abrir el link en el celular y "Agregar a inicio".
4. En Settings > Deployment Protection, desactivar "Vercel Authentication" para que Mau pueda abrirla sin cuenta.
