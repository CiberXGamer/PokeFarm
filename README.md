# PokéFarm V1.0

Aplicación web progresiva (PWA) en español para planificar y registrar ciclos de cultivo de Baya Zanama en PokéMMO.

## Estado del proyecto

- V1.0 gratuita. No incluye pagos ni bloqueos de funciones.
- Las futuras funciones Premium, si se desarrollan, serán opcionales y se añadirán después.
- Proyecto preparado como base web estática para publicar en GitHub Pages.
- No se han fijado recetas, rendimientos ni tiempos de cultivo que no estén verificados.

## Funciones incluidas

- Configuración de parcelas compartida por ambas modalidades.
- Modalidad «Quiero plantar Zanamas», con cálculo automático de 1 Semilla Muy Picante + 1 Semilla Dulce + 1 Semilla Amarga por parcela.
- Modalidad «Quiero cultivar para conseguir semillas».
- Inventario y precios de compra/venta introducidos por el jugador.
- Reservas y cálculo de excedentes vendibles.
- Registro de bayas cosechadas y semillas obtenidas.
- Registro de extractores y coste estimado.
- Balance económico básico.
- Recordatorios configurables.
- Historial y botón «Comenzar nuevo ciclo».
- Exportación e importación de respaldo JSON.
- Guardado local en el navegador/dispositivo.

## Publicar en GitHub desde el teléfono o tableta

1. Descarga y descomprime el ZIP del proyecto.
2. En GitHub, crea un repositorio llamado `pokefarm-calculator` (o el nombre que prefieras).
3. Entra al repositorio y pulsa **Add file → Upload files**.
4. Sube todos los archivos y carpetas que están dentro de `pokefarm-calculator-v1` (no hace falta subir la carpeta ZIP).
5. Escribe un mensaje como `Publicar PokéFarm Calculator V1.0` y pulsa **Commit changes**.
6. Para publicar la aplicación: entra en **Settings → Pages**.
7. En **Build and deployment**, elige **Deploy from a branch**.
8. Selecciona la rama `main` y la carpeta `/ (root)`, guarda y espera a que GitHub Pages publique el sitio.

## Archivos

- `index.html`: estructura y diseño de la aplicación.
- `app.js`: cálculos, inventario, ciclos, historial y respaldos.
- `manifest.webmanifest`: metadatos para instalación como PWA.
- `sw.js`: caché básica para permitir carga sin conexión después de la primera visita.
- `.nojekyll`: evita procesamiento innecesario de GitHub Pages.

## Importante sobre las mecánicas de PokéMMO

La receta de Baya Zanama utilizada por la calculadora es 1 Semilla Muy Picante + 1 Semilla Dulce + 1 Semilla Amarga por parcela. La Semilla Picante normal no forma parte de esta receta. Al escribir el número de parcelas, los materiales necesarios, las existencias, los faltantes y el coste estimado se actualizan automáticamente. Los rendimientos, tiempos de crecimiento, riego y reglas del Extractor de Semillas no se presuponen.

La distribución anterior de cultivos sugeridos no se presenta como definitiva porque aún requiere verificación. La sección de cultivos es editable y no recomienda automáticamente una distribución.

## Notificaciones

La aplicación permite guardar recordatorios y solicitar permiso de notificaciones del navegador. Los recordatorios persistentes y fiables en segundo plano en Android requieren una integración nativa adicional; la PWA estática no puede garantizar por sí sola alarmas exactas si el sistema suspende el navegador.

## Datos y privacidad

Los datos se guardan localmente en el navegador mediante `localStorage`. No se envían a un servidor. Usa **Exportar respaldo JSON** antes de borrar datos del navegador, cambiar de dispositivo o reinstalar la aplicación.

## Tecnologías

HTML, CSS y JavaScript sin dependencias externas. No requiere computadora para editar los archivos básicos ni servicios de pago para alojar la versión web en GitHub Pages.

PokéFarm Calculator es un proyecto independiente y no oficial. PokéMMO y sus marcas pertenecen a sus respectivos propietarios.
