# 🎲 La Taberna del Dado — Angular

Tienda de juegos de mesa desarrollada en **Angular 18** con **Bootstrap 5**,
manejo de **roles**, **carrito de compras**, **panel de administración**,
**formularios reactivos**, **pruebas unitarias** y documentación con **Compodoc**.

## Cómo ejecutar

Esta app consume una **API REST** (json-server) para el CRUD de productos, así que
hay que levantar el backend **y** el frontend. Lo más simple es el script combinado:

```bash
npm install          # instalar dependencias
npm run start:full   # levanta la API (json-server) y la app a la vez
```

O en dos terminales por separado:

```bash
npm run api          # backend REST en http://localhost:3000 (json-server sobre db.json)
ng serve             # frontend en http://localhost:4200
ng test              # pruebas unitarias (Jasmine + Karma)
npm run compodoc     # regenerar la documentación en documentation/
```

> Requiere Node.js 18+ y Angular CLI 18.

## CRUD sobre API REST (GET, POST, PUT, DELETE)

El catálogo de productos vive en `db.json` y se sirve como API REST con **json-server**.
`ProductoService` consume esa API con `HttpClient` implementando el CRUD completo:

| Método HTTP | Servicio | Uso en la app |
|-------------|----------|---------------|
| GET | `listar()`, `porCategoria()`, `porId()` | Catálogo, detalle y dashboard |
| POST | `agregar()` | Crear producto (admin) |
| PUT | `actualizar()` | Editar producto (admin) |
| DELETE | `eliminar()` | Eliminar producto (admin) |

Las operaciones de crear, editar y eliminar están en **`/admin/productos`**, una ruta
protegida con `adminGuard`: solo el rol administrador puede manipular los datos.

## Cuentas de prueba

| Rol | Correo | Contraseña |
|-----|--------|-----------|
| Administrador | admin@latabernadeldado.cl | Admin123 |
| Cliente | cliente@correo.cl | Cliente123 |

## Roles y navegación

- **Visitante** (sin sesión): ve el catálogo, login y registro.
- **Cliente**: ve el **carrito** (con contador) y puede agregar productos desde el catálogo y el detalle.
- **Administrador**: ve el **Dashboard** y la **gestión de productos (inventario)**.

Las rutas de admin están protegidas con `adminGuard` y las de cliente con `authGuard`,
de modo que las restricciones son reales: si intentas entrar sin permiso, te redirige.

## Estructura

```
src/
├── styles.css                  # CSS GLOBAL (variables, animaciones, formularios, footer)
├── assets/img/                 # Imágenes (assets)
└── app/
    ├── app.component.*         # Raíz: navbar + <router-outlet> + footer
    ├── app.config.ts           # Configuración de la app (providers, router)
    ├── app.routes.ts           # Rutas + guards
    ├── models/                 # Interfaces: Juego, Categoria, Usuario
    ├── data/                   # Datos estáticos: juegos.ts, categorias.ts
    ├── services/               # AuthService, ProductoService, CarritoService
    ├── guards/                 # authGuard, adminGuard
    ├── pipes/                  # ClpPipe (formato de precio en pesos)
    ├── validadores/            # Validadores reactivos (password, edad, coincidencia)
    └── componentes/
        ├── navbar/             # Navegación dinámica según rol
        ├── footer/
        ├── home/               # Categorías (*ngFor)
        ├── productos/          # Listado + filtro (ngModel) + grilla 12 col
        ├── producto-card/      # Hijo: @Input juego, @Output agregar
        ├── detalle/            # /detalle/:id
        ├── carrito/            # Carrito de compras (cliente)
        ├── admin-dashboard/    # Dashboard del admin
        ├── admin-productos/    # Inventario / CRUD de productos
        ├── login/  registro/  recuperar/  perfil/   # Formularios reactivos
```

## Arquitectura de módulos

El proyecto usa **componentes standalone**, el enfoque recomendado en Angular 18.
En esta arquitectura, `app.config.ts` cumple el rol del antiguo `AppModule`
(registra el router y los providers) y cada componente declara sus propias
dependencias en su array `imports`. No se usan `NgModule` clásicos porque
los componentes standalone los reemplazan.

## Formularios reactivos y validaciones

Los cuatro formularios (login, registro, recuperar, perfil) usan `ReactiveFormsModule`.
Validaciones de la contraseña (4+): longitud 6-18, al menos una mayúscula, al menos
un número y coincidencia entre las dos contraseñas. Además: campos obligatorios
(excepto dirección), formato de email y edad mínima de 13 años. Cada formulario
tiene botón de enviar y de limpiar, y muestra mensajes de error por campo.

## Directivas y paso de datos

- **ngFor**: categorías (navbar, home, footer), productos, tablas.
- **ngIf**: badges de descuento, estados vacíos, enlaces según rol.
- **ngModel**: buscador de productos, cantidades del carrito, formulario de inventario.
- **@Input / @Output**: `producto-card` recibe el juego y emite el evento de "agregar".
- **Servicios**: `CarritoService` y `AuthService` comparten estado entre componentes.

## Responsividad

Se usa la **grilla de 12 columnas de Bootstrap** (`row`, `col-12 col-sm-6 col-lg-4`,
etc.), adaptando el diseño a **móvil, tablet y escritorio**.

## Pruebas unitarias (Jasmine + Karma)

Se incluyen **4 archivos** de pruebas:

1. `validadores/validadores.spec.ts` — validadores de contraseña, coincidencia y edad.
2. `componentes/registro/registro.component.spec.ts` — creación y validez del formulario.
3. `services/auth.service.spec.ts` — login, roles, logout y registro.
4. `services/carrito.service.spec.ts` — agregar, cantidades, total y vaciar.

```bash
ng test
```

> Si no tienes Chrome, define la variable `CHROME_BIN` apuntando a tu navegador
> basado en Chromium (por ejemplo Brave) antes de ejecutar `ng test`.

## Consumo de datos con HttpClient

La app consume datos desde tres fuentes reales usando `HttpClient`
(habilitado con `provideHttpClient()` en `app.config.ts`):

1. **JSON local** — `src/assets/data/ventas-mensuales.json`, consumido por
   `EstadisticasService` y mostrado en el **dashboard de admin** (tarjetas + tabla).
2. **JSON publicable** — `src/assets/data/preventas.json`, consumido por
   `PreventasService` y mostrado en la ruta pública **`/preventas`**. Para usar la
   URL pública, publica el archivo en GitHub Pages y reemplaza la constante `URL`
   del servicio (hay un comentario que lo indica).
3. **API real** — `TipoCambioService` consume `https://mindicador.cl/api/dolar`;
   `AppComponent` procesa el valor y la fecha, y el **footer** muestra el dólar observado.

> El flujo es: JSON/API → Servicio Angular → Observable → subscribe → Componente → HTML.

## Despliegue con Docker

El proyecto incluye la configuración para levantar la app y la API en contenedores:

- `Dockerfile` — compila Angular y lo sirve con nginx.
- `Dockerfile.api` — sirve `db.json` como API REST con json-server.
- `nginx.conf` — redirige las rutas de Angular a `index.html` (evita 404 al recargar).
- `docker-compose.yml` — levanta ambos servicios juntos.

Con **Docker Desktop** abierto, desde la carpeta del proyecto:

```bash
docker compose up --build
```

Luego:

- App: **http://localhost:8080**
- API: **http://localhost:3000/productos**

Para detener y eliminar los contenedores:

```bash
docker compose down
```

> El navegador abre la app en el puerto 8080 y su JavaScript llama a la API en
> `localhost:3000`, que Docker mapea al contenedor de json-server. json-server
> habilita CORS por defecto, así que la comunicación entre ambos funciona.

## Documentación (Compodoc)

La documentación generada está en la carpeta **`documentation/`**.
Para regenerarla:

```bash
npm run compodoc
```

Luego abre `documentation/index.html` en el navegador.

## Autor

Víctor González — Desarrollo Full Stack II (DSY2202), Duoc UC
