# Plataforma temporal de comercio digital

MVP estático basado en HTML, CSS y JavaScript moderno. El nombre, los datos comerciales y las integraciones son marcadores pendientes.

## Estado

Incluye inicio, catálogo con búsqueda/filtros, ficha de producto, carrito persistente con localStorage, checkout preparado sin cobro real, páginas informativas y maqueta de administración.

Los productos actuales son datos de demostración claramente identificados y no representan inventario confirmado.

## Ejecutar localmente

Desde PowerShell:

```powers
cd C:\PROYECTOS\Nexora
python -m http.server 4173
```

Abrir `http://localhost:4173`.

## Páginas

- `/index.html`
- `/pages/catalogo.html`
- `/pages/producto.html?id=demo-audio-1`
- `/pages/carrito.html`
- `/pages/checkout.html`
- `/pages/admin.html`
- `/pages/informacion.html`

## Supabase

Ejecutar `supabase/schema.sql` en el editor SQL de Supabase. El esquema incluye roles, perfiles, catálogo, inventario, pedidos, pagos, activos digitales, descuentos y RLS.

La entrega digital debe usar archivos privados y una función Edge activada únicamente por una confirmación verificada del proveedor de pagos. El frontend no debe contener secretos.

## Variables

Copiar `.env.example` como referencia. No agregar claves privadas al HTML o JavaScript.

## Pendiente antes de operar

- Seleccionar y registrar la identidad comercial.
- Configurar titular fiscal, razón social, domicilio, contacto y avisos legales.
- Crear el proyecto Supabase y aplicar autenticación.
- Definir proveedores, inventario real y costos de envío.
- Configurar proveedor de pagos y webhook firmado.
- Implementar verificación administrativa con Supabase Auth y RLS.
- Configurar storage privado y entrega digital.

## Despliegue

El sitio puede desplegarse como sitio estático en Cloudflare Pages seleccionando el directorio raíz y sin comando de compilación.
