# NEXORA

Sitio estático para presentar servicios de páginas web a pequeños negocios y una plantilla digital de menú. Está construido con HTML, CSS y JavaScript, sin frameworks ni dependencias de ejecución.

## Alcance actual

- Tres planes de desarrollo web con precios iniciales y mantenimiento mensual.
- Plantilla editable de menú a $99 MXN; formato y compatibilidad aún por definir.
- Catálogo con búsqueda, filtros por tipo/categoría y fichas individuales.
- Carrito local para preparar una solicitud con servicios y productos digitales.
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
- `/pages/producto.html?id=web-esencial`
- `/pages/producto.html?id=plantilla-menu-editable`
- `/pages/carrito.html`
- `/pages/checkout.html`
- `/pages/informacion.html`
- `/pages/admin.html` (vista previa, no protegida ni conectada)

## Datos pendientes antes de operar

- Definir entidad legal, datos fiscales y domicilio.
- Publicar aviso de privacidad, términos, cancelaciones y políticas aplicables.
- Definir canal oficial para confirmar solicitudes.
- Confirmar alcances, entregables, plazos y precios de cada servicio.
- Definir formato, compatibilidad y mecanismo de entrega de la plantilla.
- Aprobar datos de la cuenta receptora SPEI y el proceso de verificación manual.
- Implementar almacenamiento seguro de solicitudes antes de recopilar datos de clientes.

## Integraciones

No se conecta Supabase, autenticación, pagos ni servicios externos en esta fase. `supabase/schema.sql` es una preparación futura y no forma parte del flujo actual. No hay claves ni datos bancarios en el frontend.

## Despliegue

El proyecto puede servirse como sitio estático desde la raíz. No se ha ejecutado un despliegue como parte de esta fase.
