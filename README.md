# Krallik App

Menú digital para celular, con platos en 3D, cámara con realidad aumentada y un panel para que el local edite su carta.
Hecho con Node.js, sin librerías externas. Los datos van en una base SQLite (un solo archivo).

## Estructura

```
krallik-app/
├── server.js        Servidor: páginas, API y sesiones
├── store.js         Base de datos y reglas de los datos
├── cli.js           Comandos para crear locales y cambiar claves
├── public/
│   ├── index.html   Carta para los clientes
│   ├── admin.html   Panel del dueño
│   ├── dishes.js    Platos 3D dibujados con código
│   ├── models/      Modelos .glb para la cámara (shawarma, tabla)
│   └── vendor/      three.js y model-viewer (se sirven desde tu sitio)
├── seed/            Menú inicial de Krallik
├── tools/           Genera los modelos .glb y renombra categorías de la demo
├── data/            Base de datos local (no se sube a GitHub)
├── Dockerfile
└── package.json
```

## Probar en tu computador

Requiere Node 22.5 o más nuevo.

```bash
node server.js
```

Abre http://localhost:3000. La primera vez, la terminal muestra la **contraseña del administrador**. Guárdala.

- Carta de los clientes: `/krallik`
- Panel del dueño: `/krallik/admin`

Para fijar la contraseña tú mismo: `KRALLIK_PASSWORD=tuclave123 node server.js` (solo se usa en el primer arranque).

## Cómo se organiza la carta

- **Secciones:** la barra de arriba muestra pocas secciones (Promos, Para comer, Tablas, Extras, Tragos, Cervezas y vinos, Bebidas y postres). Al tocar una, aparecen botones con sus categorías.
- **Promos por día:** una sección con días activos sube al inicio esos días y baja al final el resto. Muestra "Activo ahora" dentro del horario.
- **Panel del dueño:** desde `/krallik/admin` edita platos, precios, categorías, secciones, promoción y contraseña. Los cambios se ven al apretar Guardar.

## Cámara con realidad aumentada

El botón "Ver en 3D en tu mesa" abre la cámara y pone el plato en tamaño real sobre la mesa.
Usa `<model-viewer>` (Google): en Android abre Scene Viewer o WebXR en Chrome, en iPhone abre AR Quick Look en Safari.
Necesita **https** y un celular compatible. En un computador solo muestra un aviso.

Los modelos están en `public/models/*.glb` y salen de `public/dishes.js`. Para regenerarlos:

```bash
node tools/make-models.js
```

Para usar modelos reales (escaneados), reemplaza `shawarma.glb` y `tabla.glb` por tus archivos, en metros y apoyados sobre y=0.

## Publicarlo en internet

Necesita un servicio que ejecute Node y tenga un **disco persistente**. Sin disco, los cambios del dueño se pierden en cada reinicio.

Opción simple (Render, Railway o Fly.io):
1. Sube esta carpeta a un repositorio de GitHub.
2. Crea un servicio web desde ese repositorio. Detectan el `Dockerfile` solos.
3. Agrega un disco persistente montado en `/data`.
4. En variables de entorno pon `KRALLIK_PASSWORD` con la clave inicial.
5. Apunta un dominio. Ambos servicios dan https gratis, que el giroscopio y la cámara exigen.

Un VPS también sirve: instala Node 24, ejecuta `node server.js` con pm2 o systemd y pon Caddy o Nginx delante para el https.

## Agregar otro local

```bash
node cli.js create pizzeria-roma "Pizzería Roma"
```

Imprime la contraseña. Su carta queda en `/pizzeria-roma` y su panel en `/pizzeria-roma/admin`. Cada local tiene su propia clave y no ve a los demás.

## Otros comandos

```bash
node cli.js list              # locales creados
node cli.js passwd krallik    # nueva contraseña si la olvidaron
```

## Respaldo

Todo está en `data/menu.db` (o `/data/menu.db` en el servidor). Copia ese archivo para respaldar. Cada guardado además conserva las últimas 30 versiones del menú dentro de la base.

## Librerías incluidas

Se sirven desde tu propio sitio, no desde internet:

- `public/vendor/three.min.js`: three.js r128 (MIT)
- `public/vendor/model-viewer.min.js`: @google/model-viewer 3.5.0 (Apache 2.0)
- `tools/GLTFExporter.js`: three.js r128, solo para generar los .glb (MIT)

## Límites actuales

- Los platos 3D son dos modelos genéricos (shawarma y tabla), dibujados con código. No usan fotos del local.
- No hay subida de fotos ni pedidos en línea.
- Los nombres de la demo de Krallik se pueden cambiar desde el panel.
