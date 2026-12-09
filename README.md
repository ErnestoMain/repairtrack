# RepairTrack

Prototipo académico para registrar equipos, administrar órdenes de taller y consultar el avance de una reparación por folio. Usa React, TypeScript, Vite y CSS.

## Puesta en marcha

Con Node.js 22.12 o posterior, ejecuta:

```sh
npm ci
npm run dev
```

Abre la URL que muestra Vite. Para entrar al taller utiliza **admin@repairtrack.com** y **admin123**.

## Demostración

1. Inicia sesión y abre el dashboard.
2. Registra un equipo con datos ficticios. Copia el folio que aparece al confirmar.
3. Busca el folio en **Órdenes**. Abre el detalle y guarda un técnico, diagnóstico o costo estimado.
4. Elige **Ver seguimiento** y cambia el estado de **Recibido** a **En diagnóstico**. Agrega una observación interna y comprueba la fecha y el nuevo movimiento. Para probar un retroceso, continúa a **En reparación**, luego a **En pruebas** y vuelve a **En reparación**.
5. Recarga. Verifica que se conserven la sesión, la orden, el estado y el historial. Ve al dashboard para ver los totales actualizados.
6. Cierra sesión y abre **Consultar estado de una reparación**. Busca el folio. La pantalla pública muestra el estado y las fechas de los movimientos. Prueba también un folio inexistente y uno con formato inválido.

## Persistencia y alcance

La sesión de demostración y las órdenes se guardan en `localStorage` para el origen actual. La consulta de órdenes nuevas funciona en el mismo navegador y origen donde se registraron. El almacenamiento y el acceso simulado son propios del prototipo académico. Usa datos ficticios. Para reiniciar una demostración, borra los datos del sitio desde el navegador y recarga.

## Verificación

```sh
npm run lint
npm run build
```

Repite el recorrido de demostración en escritorio y con una ventana de 320–390 px. Comprueba que el historial conserve todos los movimientos al retroceder, que una orden entregada quede cerrada y que la consulta pública omita las observaciones internas y los datos del cliente y del dispositivo.

Para servir la compilación localmente, usa `npm run preview`. Si se hospeda en un sitio estático, configura el servidor para enviar `index.html` al abrir directamente rutas como `/consultation`.
