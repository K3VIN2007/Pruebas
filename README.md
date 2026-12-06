# StudentFlow

Aplicación web estática para gestionar Dashboard, Materias y Tareas.

## Ejecutar

La aplicación usa `fetch` para leer los datos, así que ejecútala en un servidor local:

```powershell
cd studentFlow
py -m http.server 5500
```

Abre `http://localhost:5500`. Los cambios se guardan en el almacenamiento local del navegador.

## Publicar en GitHub

```powershell
git init
git add .
git commit -m "feat: studentflow dashboard, materias y tareas"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```
