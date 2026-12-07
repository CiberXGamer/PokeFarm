# PokéFarm Manager — paquete Android offline

La calculadora guarda sus datos en el almacenamiento local del WebView mediante `localStorage`.
Una vez instalada como APK, los cálculos y los datos no necesitan Internet.

## Crear el APK en Windows, macOS o Linux

Requisitos:
- Node.js LTS
- Android Studio y Android SDK
- Java/JDK compatible con la versión de Android Gradle Plugin que instale Android Studio

Abre una terminal en esta carpeta y ejecuta:

```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```

En Android Studio:
1. Espera a que termine la sincronización de Gradle.
2. Selecciona **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
3. Android Studio mostrará la ubicación del APK generado.

Para actualizar la aplicación web más adelante:
```bash
npx cap sync android
```

## Uso offline y almacenamiento

- Los datos se guardan localmente en el teléfono dentro de la aplicación.
- No se envían a ningún servidor.
- Desinstalar la aplicación puede borrar los datos locales. Usa **Exportar respaldo** dentro de la app para guardar un JSON y luego **Importar respaldo** para restaurarlo.
- No borres los datos de la aplicación desde Ajustes si quieres conservar el historial.

## PWA opcional

La carpeta `www` también incluye manifest y service worker. Para instalarla como PWA desde Chrome, primero hay que alojarla en un sitio HTTPS. Después de la primera carga e instalación, sus archivos estáticos se almacenan en caché y puede funcionar offline. Para una APK verdaderamente independiente, usa el flujo de Capacitor anterior.

## Nota

Aplicación comunitaria no oficial; no está afiliada a PokéMMO.


## Calendario y alarmas de riego

La app incluye un registro local de plantaciones (cultivo, parcelas, fecha, próximo riego y nota), con historial, opción de marcar finalizada y borrar.
En el APK Android se integra `@capacitor/local-notifications` para pedir permiso y programar avisos locales de una vez, diarios o semanales. Los avisos los programa Android en el dispositivo; no requieren Internet.
En el proyecto Android, tras `npm install` y `npx cap sync android`, revisa los permisos que solicite Android al abrir la app. En Android 13 o superior hay que conceder permiso de notificaciones. Algunos fabricantes pueden limitar alarmas en segundo plano mediante optimización de batería.
La vista HTML abierta directamente como archivo en un navegador no puede programar alarmas del sistema; la función de alarmas es para el APK compilado con Capacitor.
