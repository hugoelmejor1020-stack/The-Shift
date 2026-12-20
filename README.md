# The Shift: Night Protocol 3D

Juego de terror 3D en un solo HTML (`www/index.html`). Este repositorio lo empaqueta como
**app de Windows (.exe)** con Electron y como **APK de Android** con Capacitor.
Los instaladores se compilan solos en GitHub Actions.

## Publicar
1. Crea un repositorio en GitHub y sube todo el contenido de esta carpeta (incluida `.github`).
2. En la pestaña **Actions** se compilan Windows y Android en cada push a `main`.
   Los archivos aparecen en cada ejecución, en *Artifacts*.
3. Para crear una **Release** con los archivos adjuntos:
   ```
   git tag v1.0.0
   git push origin v1.0.0
   ```
   La Release incluirá `TheShift.apk`, `TheShift-1.0.0-nsis.exe` (instalador) y
   `TheShift-1.0.0-portable.exe` (sin instalar).

## Notas
- El APK es de depuración (firmado con la clave debug): se instala con "orígenes desconocidos".
  Para Google Play hay que firmarlo con tu propia clave.
- El multijugador online carga PeerJS desde internet, así que necesita conexión.
- Probar en local (Windows/Mac/Linux): `npm install` y `npm start`.
- Para cambiar el icono, añade `build/icon.ico` (Windows) y usa `@capacitor/assets` para Android.
