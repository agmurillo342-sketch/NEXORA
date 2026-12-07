# NEXORA

Sitio estático para presentar accesorios para celular, relojes y audífonos. Está construido con HTML, CSS y JavaScript, sin frameworks ni dependencias de ejecución.

## Alcance actual

- Fundas personalizadas para casi cualquier modelo a $369 MXN.
- Micas para casi cualquier modelo a $149 MXN.
- Reloj Curren 8291 negro a $769 MXN.
- Audífonos CMF Buds 2a en naranja, negro y gris a $650 MXN.
- Audífonos diadema QCY H3s en blanco y negro a $989 MXN.
- Kit de cargador 1hora de 20W a $150 MXN.
- Fundas de uso rudo a $199 MXN.
- Powerbank Anker de 5000mAh y 22.5W a $499 MXN.
- Catálogo con búsqueda, filtros por categoría y fichas individuales.
- Botón para consultar disponibilidad y carrito local para preparar una solicitud.
- Checkout con datos de entrega, autocompletado postal por CP y pasos de transferencia posteriores.
- Borrador de solicitud guardado únicamente en el navegador; no se envía a NEXORA ni crea un pedido real.
- Pagos automáticos, backend, autenticación e inventario no están conectados.
- SPEI se plantea como proceso manual. No se muestran datos bancarios; cualquier instrucción requerirá confirmación previa y verificación manual.

## Ejecutar localmente

Desde PowerShell:

```powershell
cd C:\PROYECTOS\Nexora
python -m http.server 4173
```

Abrir `http://localhost:4173`.

## Páginas

- `/index.html`
- `/pages/catalogo.html`
- `/pages/producto.html?id=fundas-personalizadas`
- `/pages/producto.html?id=curren-8291-negro`
- `/pages/carrito.html`
- `/pages/checkout.html`
- `/pages/informacion.html`
- `/pages/admin.html` (vista previa, no protegida ni conectada)

## Datos pendientes antes de operar

- Definir entidad legal, datos fiscales y domicilio.
- Publicar aviso de privacidad, términos, cancelaciones y políticas aplicables.
- Definir canal oficial para confirmar solicitudes.
- Confirmar inventario, modelos, colores, costos de envío y plazos de entrega.
- Aprobar datos de la cuenta receptora SPEI y el proceso de verificación manual.
- Implementar almacenamiento seguro de solicitudes antes de recopilar datos de clientes.

## Integraciones

No se conecta Supabase, autenticación, pagos ni servicios externos en esta fase. `supabase/schema.sql` es una preparación futura y no forma parte del flujo actual. No hay claves ni datos bancarios en el frontend.

## Despliegue

El proyecto puede servirse como sitio estático desde la raíz. No se ha ejecutado un despliegue como parte de esta fase.

