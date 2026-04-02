---
description: Cómo desplegar tu portafolio en GitHub Pages
---

# Despliegue en GitHub Pages 🚀

Sigue estos pasos para tener tu portafolio en línea 24/7 de forma gratuita.

### 1. Preparar el Repositorio en GitHub
1. Ve a [github.com/new](https://github.com/new).
2. Nombre del repositorio: `tu-usuario.github.io` (esto hará que tu URL sea `https://tu-usuario.github.io`).
3. Manténlo como **Public**.
4. No inicialices con README ni nada más. Dale a **Create repository**.

### 2. Inicializar Git Localmente
Ejecuta estos comandos en la terminal dentro de tu carpeta `Portafolio`:

```bash
git init
git add .
git commit -m "🚀 Initial portfolio commit"
```

### 3. Conectar y Subir a GitHub
Copia la URL de tu repositorio (algo como `https://github.com/tu-usuario/tu-usuario.github.io.git`) y ejecúta:

```bash
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-usuario.github.io.git
git push -u origin main
```

### 4. Verificar el Despliegue
1. En GitHub, ve a la pestaña **Settings** de tu repositorio.
2. En el menú lateral, selecciona **Pages**.
3. Asegúrate de que diga "Your site is live at...".

¡Listo! Cualquier cambio que hagas en el futuro solo requiere:
`git add .` -> `git commit -m "cambio"` -> `git push`
