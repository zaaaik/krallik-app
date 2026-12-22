<div align="center">

# Menuda

**Carta digital para restaurantes, con un panel que cualquier dueño sabe usar.**

Lo que se publica en el panel aparece solo en la carta que ven los clientes. Sin apps, sin instalar nada, sin librerías externas.

![Node](https://img.shields.io/badge/node-%E2%89%A5%2022.5-3c873a?style=flat-square&logo=node.js&logoColor=white)
![Dependencias](https://img.shields.io/badge/dependencias-0-e3262b?style=flat-square)
![Base de datos](https://img.shields.io/badge/SQLite-un%20solo%20archivo-003b57?style=flat-square&logo=sqlite&logoColor=white)
![Idioma](https://img.shields.io/badge/idioma-espa%C3%B1ol-09090a?style=flat-square)

[Características](#características) · [Inicio rápido](#inicio-rápido) · [Cómo funciona](#cómo-funciona) · [Publicar](#publicar-en-internet) · [Herramientas](#herramientas)

</div>

---

## Características

### Carta para los clientes
- Diseño oscuro en negro y rojo, pensado primero para el celular y bueno también en computador.
- Secciones y grupos con navegación fija, y buscador.
- **Promociones arriba:** solo las que están activas en ese momento. Al tocar una se ve el detalle (descuento, días, horario y a qué aplica).
- **Se actualiza sola** cada 20 segundos con lo publicado en el panel, sin recargar la página.
- Los platos agotados se ocultan y **vuelven solos** cuando termina el plazo.
- Detalle del plato con foto y precios por variante.

### Panel para el dueño
- **Inicio** (en computador, **Resumen**): visitas, escaneos del QR y platos más vistos.
- **Mi carta:** secciones y grupos en árbol, arrastrar para ordenar o mover, selección múltiple con barra de acciones, deshacer y rehacer.
- **Borrador:** lo que quedó sin publicar en ese navegador se puede recuperar al volver.
- **Agotar con duración:** hasta el cierre, 4 horas, 1 semana, una fecha y hora, o hasta que el dueño lo reponga.
- **Cambio de precios en bloque:** subir o bajar por %, sumar o restar un monto, o fijar un precio, con vista previa y redondeo.
- **Editor de plato:** foto, varios precios con nombre (Con papas / Sin papas, Simple / Doble…), veggie, descripción y notas.
- **Promociones:** hasta 30, con descuento en % o en monto, días, horario (puede pasar de medianoche), y a qué grupos o platos aplica.
- **Código QR:** pantalla propia para copiar el enlace, descargar la imagen y ver los escaneos de los últimos 30 días.
- **Guía rápida:** lista de tareas y recorrido que oscurece todo lo demás y marca qué tocar. Se abre solo desde Ajustes.
- **Respaldo:** las últimas 30 versiones del menú, restaurables desde Ajustes.
- Funciona en computador y en celular.

### Para quien lo administra
- Varios locales en un mismo servidor, cada uno con su carta, su panel y su clave.
- Un solo archivo de base de datos, fácil de respaldar.
- Se despliega con Docker o con un simple `node server.js`.

---

## Inicio rápido

Requiere **Node 22.5 o más nuevo**. No hay `npm install`.

```bash
git clone https://github.com/zaaaik/krallik-app.git
cd krallik-app
node server.js
```

Abre http://localhost:3000. La primera vez, la terminal muestra la **contraseña del administrador**. Guárdala.

| Qué | Dónde |
|---|---|
| Carta de los clientes | `/krallik` |
| Panel del dueño | `/krallik/admin` |

Para fijar tú la contraseña inicial:

```bash
KRALLIK_PASSWORD=tuclave123 node server.js
```

### Variables de entorno

| Variable | Para qué sirve | Por defecto |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `DATA_DIR` | Carpeta donde se guarda la base de datos | `./data` |
| `KRALLIK_PASSWORD` | Contraseña inicial (solo en el primer arranque) | se genera una |

---

## Cómo funciona

```
krallik-app/
├── server.js        Servidor: páginas, API y sesiones
├── store.js         Base de datos y reglas de los datos
├── cli.js           Crear locales y cambiar claves
├── public/
│   ├── index.html   Carta para los clientes
│   ├── admin.html   Panel del dueño
│   ├── fonts/       Space Grotesk e Inter
│   └── img/         Logo
├── seed/            Menú inicial de Krallik
├── tools/           Scripts de datos
├── data/            Base de datos local (no se sube a GitHub)
└── Dockerfile
```

El menú de cada local es un JSON guardado en SQLite:

| Campo | Qué es |
|---|---|
| `groups` | **Secciones**: la barra de arriba (Para comer, Tragos, Postres…) |
| `cats` | **Grupos**: botones dentro de cada sección (Hamburguesas, Entradas…) |
| `items` | **Platos**: nombre, descripción, notas, precios, foto, veggie y agotado |
| `promos` | **Promociones**: reglas de descuento con días, horario y alcance |
| `close` | **Hora de cierre** (0–23), usada en "agotado hasta el cierre". Por defecto 02:00 |

El orden de la carta del cliente es siempre el mismo que se ve en el panel. Los cambios se publican con **Publicar** (en celular y tablet, **Guardar**).

---

## Publicar en internet

Necesita un servicio que ejecute Node y tenga un **disco persistente**. Sin disco, los cambios del dueño se pierden en cada reinicio.

**Railway**
1. Crea un proyecto desde el repositorio de GitHub (usa el `Dockerfile`).
2. En el servicio, agrega un **Volume** montado en `/data`.
3. En **Variables** define `KRALLIK_PASSWORD` **antes** de que arranque por primera vez.
4. En **Settings → Networking** genera un dominio (o usa uno propio antes de imprimir el QR).
5. Para llevar tu carta actual: en tu computador, **Ajustes → Descargar respaldo**; en el sitio nuevo, **Ajustes → Restaurar**.

**Render, Railway o Fly.io**
1. Crea un servicio web desde este repositorio. Detectan el `Dockerfile` solos.
2. Agrega un disco persistente montado en `/data`.
3. En variables de entorno pon `KRALLIK_PASSWORD` con la clave inicial.
4. Apunta tu dominio. Estos servicios dan https gratis, que hace falta para el QR y para que los navegadores confíen en el sitio.

**VPS:** instala Node 24, ejecuta `node server.js` con pm2 o systemd y pon Caddy o Nginx delante para el https.

---

## Varios locales

```bash
node cli.js create pizzeria-roma "Pizzería Roma"   # crea el local e imprime su contraseña
node cli.js list                                    # locales creados
node cli.js passwd krallik                          # nueva contraseña si la olvidaron
```

La carta de cada local queda en `/<local>` y su panel en `/<local>/admin`. Cada uno tiene su propia clave y no ve a los demás.

---

## Herramientas

Scripts de `tools/`. Los de datos aceptan un local (`<slug>`) o `--seed` (el archivo `seed/krallik.json`). **Sin `--apply` solo muestran lo que harían.** Con `--apply` guardan, dejando antes una copia en `data/backups/` y en el historial de versiones.

| Comando | Qué hace |
|---|---|
| `node tools/migrate-variants.js <slug\|--seed> [--apply]` | Junta copias que solo cambian por variante (Con/Sin papas, tamaños) |
| `node tools/migrate-promos.js <slug\|--seed> [--apply]` | Convierte promos hechas con platos copiados en reglas de descuento |
| `node tools/cleanup-text.js <slug\|--seed> [--apply]` | Corrige typos, tildes y descripciones en mayúsculas |
| `node tools/rename-demo.js` | Nombres simples de secciones y grupos de la demo |
| `node tools/demo-stats.js <slug> [--clear]` | Solo para pruebas: visitas **inventadas** para ver el panel con datos |

---

## Respaldo

Todo está en `data/menu.db` (o `/data/menu.db` en el servidor). Copia ese archivo para respaldar. Además, cada guardado conserva las últimas 30 versiones del menú dentro de la base.

---

## Límites actuales

- No hay pedidos en línea.
- La tablet usa el diseño de computador o de celular, sin adaptación propia.
- Una sola clave por local, sin niveles de acceso (dueño / encargado).
- Algunas promociones del menú de Krallik están apagadas y marcadas "(confirmar)" hasta que el local las confirme.

---

## Créditos

Tipografías servidas desde el propio sitio: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) e [Inter](https://rsms.me/inter/) (SIL OFL).
