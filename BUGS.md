# Bugs

## Resumen
- Abiertos: Crítico 0 · Alto 0 · Medio 0 · Bajo 0
- Arreglar primero: Ninguno
- Arreglos que cierran varios:
  - Posición del aviso de la guía: BUG-064 y BUG-065 (arreglados)
  - Alcance de la promo: BUG-001, BUG-002 y BUG-006 (arreglados)
  - Validar al publicar: BUG-003, BUG-004, BUG-017 y BUG-021 (arreglados)
  - Detalle de la promo en la carta: BUG-013, BUG-015 y BUG-016 (arreglados)
  - Campos de descuento del panel: BUG-009 y BUG-011 (arreglados)
- Esperan una decisión del dueño: Ninguno

| ID | Fecha | Gravedad | Esfuerzo | Bug | Ubicación | Mejor solución | Estado |
|----|-------|----------|----------|-----|-----------|----------------|--------|
| BUG-087 | 2026-12-23 | Bajo | Chico | La ventana de promos se vuelve a abrir con el desplazamiento anterior y esconde las pestañas y el descuento | public/index.html:712-718, public/index.html:233 | En openPromo, después de mostrar y pintar la ventana, poner en 0 el scrollTop de #pbody | Arreglado |
| BUG-001 | 2026-12-21 | Crítico | Medio | Al quitar o mover lo elegido en una promo, el descuento se amplía a todo el menú o a toda la sección | store.js:141-160, public/index.html:351-360, public/admin.html:1770-1777 | Que la promo siga a sus grupos si se mueven y se apague si pierde todo lo elegido | Arreglado |
| BUG-002 | 2026-12-21 | Alto | Chico | En una instalación nueva, el Happy Hour 50 % se aplica a casi toda la carta | store.js:144-149, store.js:176-191, seed/krallik.json:3022 | La cierra el paso 1 de BUG-001: en clean(), la promo sigue a sus grupos a la nueva sección | Arreglado |
| BUG-003 | 2026-12-21 | Alto | Chico | Una promo sin "Texto" se borra al publicar y el panel dice "Guardado ✓" | store.js:135, public/admin.html:1567-1585 | Validar las promos en save(), avisar y ofrecer ir a la incompleta o publicar lo demás | Arreglado |
| BUG-005 | 2026-12-21 | Alto | Chico | La lista conserva los precios rebajados cuando la promo termina con un plato abierto | public/index.html:663-670, public/index.html:774-779 | Marcar la lista como pendiente y redibujarla al cerrar el plato | Arreglado |
| BUG-006 | 2026-12-21 | Alto | Chico | "Sin sección" funciona como "Todo el menú" | public/index.html:356, public/index.html:598, public/admin.html:1434, public/admin.html:2740 | Tratar como todo el menú solo "*" o un valor ausente, nunca la cadena vacía | Arreglado |
| BUG-034 | 2026-12-22 | Alto | Chico | Si el login falla, la guía rápida tapa el acceso y su mensaje de error | public/admin.html:4224, public/admin.html:1711-1718, public/admin.html:3276-3281 | Programar la guía solo cuando la sesión o la clave estén confirmadas | Arreglado |
| BUG-075 | 2026-12-22 | Alto | Chico | En tablet, Carta de la barra superior vuelve a abrir la última sección | public/admin.html:4280 | Apuntar el enlace Carta de topbarT a #platos, como el menú lateral y la barra inferior | Arreglado |
| BUG-004 | 2026-12-21 | Medio | Chico | Sin días marcados dice "Todos los días", pero nunca se activa | public/admin.html:1758, public/admin.html:1418, public/index.html:350 | Exigir un día en las promos encendidas (validación de BUG-003) y mostrar "Sin días" | Arreglado |
| BUG-008 | 2026-12-21 | Medio | Chico | El panel dice que el cliente no ve el título, y sí lo ve | public/admin.html:1836-1837, public/index.html:602 | Dejar el título público y corregir las ayudas | Arreglado |
| BUG-010 | 2026-12-21 | Medio | Chico | Un monto mayor que el precio deja platos en $0 sin aviso | public/index.html:367 | No aplicar el monto a precios iguales o menores que él | Arreglado |
| BUG-013 | 2026-12-21 | Medio | Chico | "Atrás" con el detalle de una promo abierto saca de la carta | public/index.html:642-658, public/index.html:781 | Agregar una entrada al historial y cerrar con "Atrás", como en los platos | Arreglado |
| BUG-029 | 2026-12-21 | Medio | Chico | Un precio con letras se ve escrito, pero se publica vacío | public/admin.html:1375-1379, public/admin.html:1362, public/admin.html:2447 | Si el texto no es un precio, conservar el anterior, mostrarlo al salir del campo y avisar | Arreglado |
| BUG-032 | 2026-12-22 | Medio | Chico | En "Cambiar precios" de varios platos, el botón Aplicar queda fuera de la pantalla | public/admin.html:3350-3358, public/admin.html:3173-3184, public/admin.html:840 | Dar alto fijo a la vista previa para que la ventana no crezca después de ubicarse | Arreglado |
| BUG-035 | 2026-12-22 | Medio | Chico | El alta rápida toma el número final del nombre como precio ("Chivas Regal 12" queda a $12) | public/admin.html:2763 | Tomar como precio solo un número con $ o con punto de miles; si no, dejarlo en el nombre | Arreglado |
| BUG-037 | 2026-12-22 | Medio | Chico | En la ficha, reponer y volver a apagar "Disponible" conserva el plazo anterior y el plato vuelve solo | public/admin.html:2619, public/admin.html:2718-2733 | Borrar el plazo al mover el interruptor de la ficha y actualizar el texto de agotado en la lista | Arreglado |
| BUG-045 | 2026-12-22 | Medio | Chico | "Fijar el mismo precio" redondea a $50 y cambia el precio escrito | public/admin.html:3224-3226 | Redondear solo al subir o bajar un porcentaje y ocultar el selector en los demás tipos | Arreglado |
| BUG-050 | 2026-12-22 | Medio | Chico | La ficha del plato no permite subir, ajustar ni quitar el modelo 3D | public/admin.html:1190, public/admin.html:2613-2639 | No es un bug: el usuario no quiere la opción de 3D disponible | Descartado |
| BUG-052 | 2026-12-22 | Medio | Chico | Apagar "Disponible" en la ficha agota el plato sin preguntar hasta cuándo | public/admin.html:2628, public/admin.html:2656 | Preguntar el plazo en el interruptor de la ficha con ctAskOff y guardarlo también en el plato nuevo | Arreglado |
| BUG-053 | 2026-12-22 | Medio | Chico | En tablet, la guía rápida no señala nada y describe el panel de computador | public/admin.html:3259-3274, public/admin.html:3306-3315 | Dar a cada paso selector y texto propios de tablet y ofrecer las casillas solo en computador | Arreglado |
| BUG-054 | 2026-12-22 | Medio | Chico | Cambiar el precio en la ficha del plato no marca el paso "Cambia el precio" de la guía | public/admin.html:3332-3333, public/admin.html:2597, public/admin.html:2609 | Marcar el paso donde se aplica el precio (priceInput, edición de celular y precios en bloque) y no según la clase del campo | Arreglado |
| BUG-055 | 2026-12-22 | Medio | Chico | En el recorrido de la guía, Enter sobre "Salir" marca el paso como hecho | public/admin.html:3314 | No interceptar Enter cuando el foco está en un botón del recorrido y dejar su clic nativo | Arreglado |
| BUG-056 | 2026-12-22 | Medio | Chico | Con la guía abierta, el foco se escapa al panel de atrás y Esc deja de cerrarla | public/admin.html:3285, public/admin.html:3299, public/admin.html:3311-3314 | Un manejador en document que, con la guía o el recorrido abiertos, retenga Tab dentro y cierre con Esc | Arreglado |
| BUG-057 | 2026-12-22 | Medio | Chico | El recorrido de la guía pide tocar un elemento, pero bloquea el clic sobre él | public/admin.html:876-877, public/admin.html:3311-3317 | Al hacer clic dentro del hueco, cerrar el recorrido sin reabrir la guía y pasar el clic al elemento | Arreglado |
| BUG-058 | 2026-12-22 | Medio | Chico | "Atrás" del navegador durante el recorrido lo deja encima de otra pantalla | public/admin.html:3304-3330, public/admin.html:4152 | Cerrar el recorrido sin marcar al cambiar el hash y quitar ese oyente en end | Arreglado |
| BUG-063 | 2026-12-22 | Medio | Chico | Al tocar lo resaltado en la guía, la guía se cierra, da el paso por hecho y no vuelve sola | public/admin.html:3311-3333, public/admin.html:3373 | Dejar pasar el toque, esperar a que la acción ocurra y volver sola a la lista, con un aviso no bloqueante | Arreglado |
| BUG-064 | 2026-12-22 | Medio | Chico | En celular, el aviso de la guía tapa la cabecera y la flecha de volver en Editar plato y en la promoción | public/admin.html:885 | En celular, poner el aviso abajo, por encima de la barra de pestañas y la de Guardar | Arreglado |
| BUG-076 | 2026-12-22 | Medio | Chico | La guía rápida no tiene nada que señalar cuando Carta no tiene sección elegida | public/admin.html:3485, public/admin.html:3385-3395 | Que startTour elija una sección con platos y navegue a ella en vez de usar la ruta fija comer/c0 | Arreglado |
| BUG-079 | 2026-12-22 | Medio | Chico | Al salir de la sección desde "Mi carta", la barra de platos elegidos se queda en pantalla | public/admin.html:3789-3794, public/admin.html:2923-2947 | Llamar a ctSyncSel en drawTable antes de los retornos anticipados | Arreglado |
| BUG-080 | 2026-12-22 | Medio | Chico | En "Mi carta", un clic que se desliza de una fila a otra sale de la sección y pliega todo | public/admin.html:3795-3800 | Salir solo si el botón se presionó y se soltó en el espacio vacío del cuadro | Arreglado |
| BUG-007 | 2026-12-21 | Medio | Medio | Un horario que cruza la medianoche se publica y nunca se activa | public/index.html:350, public/admin.html:1750, public/admin.html:1797 | Admitir el cruce: el día marcado es el de inicio y sigue hasta la madrugada siguiente | Arreglado |
| BUG-012 | 2026-12-21 | Medio | Medio | Ctrl+Z no deshace promos y puede revertirlas por accidente | public/admin.html:3149-3154, public/admin.html:1418-1419, public/admin.html:1795-1849 | Crear un paso de deshacer por cada cambio, detectado al comparar con la carta anterior, y vaciar los pasos al publicar o descartar | Arreglado |
| BUG-023 | 2026-12-21 | Medio | Medio | El borrador sin guardar se pierde si se recarga otra vez sin tocar "Recuperar" | public/admin.html:3969-3973, public/admin.html:1470-1474 | Guardar aparte los borradores anteriores y, al recuperarlos, aplicar solo sus cambios sobre lo publicado | Arreglado |
| BUG-025 | 2026-12-21 | Medio | Medio | Con el panel abierto en dos pestañas, una borra o reemplaza el borrador de la otra | public/admin.html:1474-1478, public/admin.html:3978, public/admin.html:4001-4019 | Guardar cada borrador en su propia clave y borrar solo esa | Arreglado |
| BUG-009 | 2026-12-21 | Bajo | Chico | El descuento escrito se cambia sin avisar | public/admin.html:1808, public/admin.html:1810 | Al salir del campo, mostrar el valor real y decir por qué cambió | Arreglado |
| BUG-011 | 2026-12-21 | Bajo | Chico | Con % y monto juntos, el cliente solo ve el % | public/index.html:603, public/index.html:625, public/admin.html:1807-1810, public/admin.html:2737 | Un solo tipo por promo: al escribir uno se vacía el otro | Arreglado |
| BUG-014 | 2026-12-21 | Bajo | Chico | El README promete promos de más tarde y de mañana; la carta solo muestra las activas | README.md:25, public/index.html:614-618 | Corregir el README: la carta muestra solo las activas | Arreglado |
| BUG-015 | 2026-12-21 | Bajo | Chico | El foco se escapa del detalle de la promo | public/index.html:642-658, public/index.html:281 | Retener Tab, bloquear el fondo en html y devolver el foco al cerrar | Arreglado |
| BUG-016 | 2026-12-21 | Bajo | Chico | El detalle abierto sigue diciendo "Activa" al terminar la promo | public/index.html:642-654, public/index.html:663-670 | Volver a pintar el detalle desde refreshSchedule | Arreglado |
| BUG-017 | 2026-12-21 | Bajo | Chico | En celular y tablet, "+ Nueva" no cuenta como cambio | public/admin.html:2725 | Llamar a markChanged() al crear, junto con BUG-003 | Arreglado |
| BUG-018 | 2026-12-21 | Bajo | Chico | Marcar y desmarcar un día deja un cambio fantasma | public/admin.html:1434, public/admin.html:1433 | Ordenar los días dentro de prSig y gSig | Arreglado |
| BUG-019 | 2026-12-21 | Bajo | Chico | En celular y tablet, las filas de promos no se abren con teclado | public/admin.html:1764-1773 | Convertir el bloque del nombre en un enlace a la promo | Arreglado |
| BUG-020 | 2026-12-21 | Bajo | Chico | Los montos grandes se salen del recuadro de la promo | public/index.html:170 | Cambiar el ancho fijo de 84 px por un ancho mínimo | Arreglado |
| BUG-021 | 2026-12-21 | Bajo | Chico | La promo número 31 se borra y el panel dice "Guardado ✓" | store.js:133, public/admin.html:1418 | No dejar crear más de 30 y validarlo también en save() | Arreglado |
| BUG-022 | 2026-12-21 | Bajo | Chico | En celular, "N cambios sin guardar" se encima con "Descartar" | public/admin.html:120, public/admin.html:683-684, public/admin.html:1559, public/admin.html:2099-2102 | Mostrar solo "N cambios" en la barra y recortar con puntos suspensivos si aún no cabe | Arreglado |
| BUG-024 | 2026-12-21 | Bajo | Chico | Ctrl+S no publica con el cursor en el precio de la lista de platos | public/admin.html:2738, public/admin.html:3952 | En el campo de precio, dejar pasar las teclas con Ctrl o Cmd | Arreglado |
| BUG-026 | 2026-12-21 | Bajo | Chico | La barra inferior de la promo no se puede usar con teclado | public/index.html:306, public/index.html:97-99, public/index.html:647, public/index.html:671-677 | Convertirla en un botón, ocultarla del todo cuando no se ve y devolverle el foco al cerrar | Arreglado |
| BUG-027 | 2026-12-21 | Bajo | Chico | El botón "Deshacer" de un aviso puede deshacer otra acción posterior | public/admin.html:3241-3242, public/admin.html:3251, public/admin.html:3067 | Ocultar el aviso con botón en addStep, por donde pasa todo paso nuevo | Arreglado |
| BUG-028 | 2026-12-21 | Bajo | Chico | Al deshacer con platos marcados, siguen marcados pero desaparece la barra de acciones | public/admin.html:2132, public/admin.html:2734, public/admin.html:3074-3080, public/admin.html:3092 | Llamar a ctSyncSel en render, con la pantalla ya puesta, y vaciar la selección en setBase | Arreglado |
| BUG-030 | 2026-12-21 | Bajo | Chico | Con el foco en la casilla de un plato, Escape saca del grupo y Ctrl+Z no hace nada | public/admin.html:3303, public/admin.html:3306, public/admin.html:3789 | No tratar las casillas como campos de texto y detener el Escape que ya quitó la selección | Arreglado |
| BUG-031 | 2026-12-21 | Bajo | Chico | En "Editar sección", las letras de los días salen enormes | public/admin.html:1782, public/admin.html:570, public/admin.html:520, public/admin.html:3817 | Quitar la clase big de los días, que ya no cambia su tamaño | Arreglado |
| BUG-033 | 2026-12-22 | Bajo | Chico | Al salir de un grupo con Escape, el árbol de la carta sigue marcando ese grupo | public/admin.html:3821, public/admin.html:3615 | Que Escape use ctSelect, la misma función que los clics en el árbol | Arreglado |
| BUG-036 | 2026-12-22 | Bajo | Chico | En celular, "Guardar plato" sin nombre no muestra aviso: el mensaje queda fuera de la pantalla | public/admin.html:2677, public/admin.html:1626 | En "Guardar plato" usar goName (aviso flotante y foco en Nombre) | Arreglado |
| BUG-038 | 2026-12-22 | Bajo | Chico | Al quitar un grupo con sus platos, la ficha abierta sigue mostrando el plato borrado y lo escrito se pierde | public/admin.html:3466 | En el cierre de ctRemoveCat, soltar el plato que ya no existe y redibujar la ficha | Arreglado |
| BUG-039 | 2026-12-22 | Bajo | Chico | Arrastrar una sección debajo de "Sin sección" no la mueve y deja un paso de deshacer vacío | public/admin.html:3617, public/admin.html:1446 | Limitar el destino a la última sección real y crear el paso solo si hay movimiento | Arreglado |
| BUG-040 | 2026-12-22 | Bajo | Chico | Agotar, Reponer o Mover en bloque no actualiza la ficha abierta | public/admin.html:3170-3187 | Actualizar la ficha después de cada acción en bloque si su plato está entre los elegidos | Arreglado |
| BUG-041 | 2026-12-22 | Bajo | Chico | Con un solo cambio, el aviso de descartar dice "Se perderán 1 cambio" | public/admin.html:1673 | Elegir "Se perderá" o "Se perderán" según S.changes | Arreglado |
| BUG-042 | 2026-12-22 | Bajo | Chico | Al quitar un grupo con 1 plato, el selector habla en plural ("con ellos", "y sus platos") | public/admin.html:3491 | Elegir el título y la opción en singular cuando el grupo tiene 1 plato | Arreglado |
| BUG-043 | 2026-12-22 | Bajo | Chico | El buscador de Inicio tacha un plato cuyo plazo de agotado ya venció, con el interruptor encendido | public/admin.html:2308, public/admin.html:2102 | Usar offNow en la clase de la fila y en el filtro de la vista previa | Arreglado |
| BUG-046 | 2026-12-22 | Bajo | Chico | En "Cambiar precios", las flechas sobre un selector mueven el foco a los botones en vez de cambiar la opción | public/admin.html:3387-3393 | En ctPopKey, dejar pasar las flechas en selectores y campos que no sean de búsqueda | Arreglado |
| BUG-047 | 2026-12-22 | Bajo | Chico | Sin conexión o con el servidor caído, el panel avisa "Failed to fetch" | public/admin.html:1047-1057, public/admin.html:1098, public/admin.html:1677 | Convertir el rechazo de fetch en un aviso en español y decir que los cambios siguen en este equipo | Arreglado |
| BUG-048 | 2026-12-22 | Bajo | Chico | En el cuadro rojo del grupo, una opción con precio y sin nombre se descarta sin aviso | public/admin.html:3981, public/admin.html:4016 | Contar como cambio las filas con precio y, al guardar, pedir el nombre | Arreglado |
| BUG-049 | 2026-12-22 | Bajo | Chico | Con 1 plato, "Duplicar con sus platos", su aviso y la confirmación de Quitar en "Ajustes del grupo" usan plural | public/admin.html:3518, public/admin.html:3471, public/admin.html:4024 | Elegir las tres frases en singular cuando el grupo tiene 1 plato | Arreglado |
| BUG-051 | 2026-12-22 | Bajo | Chico | En celular, al guardar un plato nuevo sin nombre el aviso queda fuera de la pantalla | public/admin.html:2650, public/admin.html:2669 | En commitNew, mostrar el mismo texto también con toast() | Arreglado |
| BUG-059 | 2026-12-22 | Bajo | Chico | Abrir una promoción no marca el paso "Mira tus promociones" de la guía | public/admin.html:1453, public/admin.html:1921 | Marcar el paso en promoFields, que se arma al abrir cualquier promoción | Arreglado |
| BUG-060 | 2026-12-22 | Bajo | Chico | Cambiar el tamaño de la ventana durante el recorrido pierde el resaltado y deja el texto del otro modo | public/admin.html:3306-3310, public/admin.html:3321 | Al cambiar de modo, rehacer el recorrido del mismo paso, o volver a la lista si el paso no existe en ese modo | Arreglado |
| BUG-061 | 2026-12-22 | Bajo | Chico | La tarjeta "Guía rápida" de Ajustes promete enseñar a ordenar la carta y no hay ese paso | public/admin.html:2017, public/admin.html:3259-3273 | Cambiar el texto de la tarjeta para que nombre los pasos reales | Arreglado |
| BUG-062 | 2026-12-22 | Bajo | Chico | En celular y tablet, con una promoción abierta, el paso "Mira tus promociones" de la guía no va a la lista y sale sin recuadro | public/admin.html:3319 | En celular y tablet, ir siempre a #promo al iniciar ese paso | Arreglado |
| BUG-065 | 2026-12-22 | Bajo | Chico | En PC, el aviso de la guía tapa los botones Ver carta y Cerrar sesión | public/admin.html:884 | En PC, correr el aviso a la derecha del menú lateral | Arreglado |
| BUG-066 | 2026-12-22 | Bajo | Chico | La guía señala siempre el primer plato, aunque esté agotado o ya abierto | public/admin.html:3367 | Señalar el primer plato disponible y, en celular, los controles del que ya está abierto | Arreglado |
| BUG-067 | 2026-12-22 | Bajo | Chico | El aviso de espera de la guía conserva el texto del otro modo al cambiar el tamaño | public/admin.html:3313-3333 | En waitFor, al cambiar de modo, quitar el aviso y volver a la lista de la guía | Arreglado |
| BUG-068 | 2026-12-22 | Bajo | Chico | En celular, agotar (o cambiar el precio) y luego Descartar deja el paso de la guía marcado | public/admin.html:3292-3303 | Recordar los pasos marcados sin guardar y quitarles la marca al descartar | Arreglado |
| BUG-069 | 2026-12-22 | Bajo | Chico | Con todo el grupo agotado, los pasos de precio y agotar de la guía no señalan nada y no dejan tocar | public/admin.html:3383-3391 | En precio, señalar un plato aunque esté agotado; en agotar, avisar que no hay platos disponibles en el grupo | Arreglado |
| BUG-070 | 2026-12-22 | Bajo | Chico | En celular, agotar desde la guía y tocar "Deshacer" deja el paso marcado | public/admin.html:3461, public/admin.html:3293-3297 | Si al deshacer no quedan cambios sin guardar, quitar las marcas pendientes y redibujar la guía | Arreglado |
| BUG-071 | 2026-12-22 | Bajo | Chico | Con "Copiar notas de otro plato" abierta y el foco fuera de ella, Esc cierra el editor entero | public/admin.html:2710-2716 | Escuchar Esc en captura y cerrar primero la lista si está abierta | Arreglado |
| BUG-072 | 2026-12-22 | Bajo | Chico | En "Copiar notas de otro plato", las notas del último plato visible quedan bajo el borde de la lista | public/admin.html:2694-2701 | Tras redibujar, desplazar la lista para mostrar las notas sin ocultar la fila del plato | Arreglado |
| BUG-073 | 2026-12-22 | Bajo | Chico | En celular con poca altura, al pasar el tope de 300 la casilla no se marca y el aviso queda fuera de la vista | public/admin.html:2668 | Desplazar el aviso a la vista con scrollIntoView | Arreglado |
| BUG-074 | 2026-12-22 | Bajo | Chico | Con el menú de cambios abierto, un Esc cierra el menú, el editor y la lista de notas a la vez | public/admin.html:1589, public/admin.html:4068-4075 | Que el Esc del menú de cambios consuma la tecla y cierre solo el menú | Arreglado |
| BUG-077 | 2026-12-22 | Bajo | Chico | En celular y tablet, "+ Plato" sin sección elegida preselecciona un grupo que no se ve | public/admin.html:2256, public/admin.html:2451, public/admin.html:4287 | Si no hay grupo a la vista, dejar Grupo en "Elige un grupo" en vez de usar D.cats[0] | Arreglado |
| BUG-078 | 2026-12-22 | Bajo | Chico | En PC, volver a tocar Carta no pliega las secciones desplegadas con la flecha | public/admin.html:4309, public/admin.html:2199 | Al tocar Carta del menú lateral estando ya en #platos, vaciar S.exp y redibujar el árbol | Arreglado |
| BUG-081 | 2026-12-22 | Bajo | Chico | En teléfono horizontal (760 px o más) con poca altura, el campo de contraseña del login queda cortado arriba sin poder desplazarse | public/admin.html:477 | Centrar el formulario con márgenes automáticos en vez de justify-content:center | Arreglado |
| BUG-082 | 2026-12-23 | Bajo | Chico | En la carta, la barra de promo tapa la parte de abajo del último producto de la sección | public/index.html:152, public/index.html:16, public/index.html:501 | Dejar una sola regla de relleno en body que sume el alto de la barra y recalcular fitEnd al medirla | Arreglado |
| BUG-083 | 2026-12-23 | Bajo | Chico | Al tocar una promo de un producto cercano al inicio de su sección, la barra de secciones queda a medias | public/index.html:693, public/index.html:570-575 | Centrar el producto sin subir menos que al tocar una pestaña, pasando ese destino a toTop | Arreglado |
| BUG-084 | 2026-12-23 | Bajo | Chico | Tocar una promo sin destino en la carta (como la de todo el menú) borra lo que el cliente había buscado | public/index.html:682-684, public/index.html:673-681 | Buscar el destino en la carta completa y vaciar el buscador solo si lo hay | Arreglado |
| BUG-085 | 2026-12-23 | Bajo | Chico | En teléfono, un doble toque en la barra de promo activa "Ver productos" y cierra los detalles | public/index.html:711-717, public/index.html:752-756, public/index.html:226 | Ignorar los clics dentro de la ventana de promo durante unos 400 ms después de abrirla | Arreglado |
| BUG-086 | 2026-12-23 | Bajo | Chico | La ventana de promos dice "en Todo el menú", con mayúscula en medio de la frase | public/index.html:745, public/index.html:630 | En paintPromo, escribir "en todo el menú" cuando el lugar es todo el menú, sin cambiar promoWhere | Arreglado |
| BUG-044 | 2026-12-22 | Bajo | Medio | El panel abierto sigue mostrando agotado un plato cuyo plazo ya venció | public/admin.html:3115, public/admin.html:1423 | Temporizador que detecte plazos vencidos y repinte solo lo que muestra disponibilidad, sin cambiar los datos | Arreglado |

## Detalle

### BUG-001 · Al quitar o mover lo que una promo tiene elegido, el descuento se amplía a todo el menú o a toda la sección
- **Pasos:** (A, B, C y D confirmadas en la app por quien reporta; D tiene ficha propia: BUG-002)
  - A) Promo activa del 50 % en la sección Tragos. En Carta, menú de la sección > Quitar sección > publicar.
  - B) Promo del 50 % con "Solo estos platos" = 1 plato. Quitar ese plato en Carta y publicar.
  - C) Promo del 50 % en Tragos > grupo Cócteles. Mover Cócteles a otra sección y publicar.
  - D) Instalación nueva, sin tocar nada: `seed/krallik.json` trae "Happy Hour 50%" con `scopeG: ""` y `scopeCs: ["c11"]`, y ninguna sección. Al arrancar, `ensureGroups` (server.js:37) reparte los grupos en secciones y c11 (Cócteles) pasa a Tragos.
- **Pasa / debería pasar:**
  - Pasa: A) 171 de 179 platos al 50 %. B) 177 de 178 al 50 %. C) los cócteles pierden el descuento y el resto de Tragos (28 de 28) queda al 50 %. D) la promo queda sin grupos y 171 de 179 platos salen al 50 %, lunes y martes de 18:00 a 23:00. No hay aviso en ningún caso.
  - Debería: la promo nunca abarca más que lo elegido. Sigue al grupo, se apaga o avisa.
- **Causa raíz:** una lista vacía significa "sin restricción", y `clean()` vacía las listas al descartar referencias que ya no valen, sin distinguir "nunca eligió" de "lo elegido desapareció".
  - store.js:141: una sección que ya no existe se convierte en `'*'` (todo el menú).
  - store.js:144-149: se descartan los grupos que ya no están en `scopeG`; si no queda ninguno, vale toda la sección.
  - store.js:153 y 157: si `only` queda vacía se omite, y vuelve a mandar `scopeG` (por defecto `'*'`).
  - public/index.html:354-357: la carta interpreta esas listas vacías como "aplica". Además, en la línea 356 `scopeG: ''` ("Sin sección") no filtra nada y equivale a todo el menú; por eso D llega a toda la carta (BUG-006).
  - public/admin.html:1817: con solo abrir la promo en el panel, `paintSub` borra de `scopeCs` los grupos movidos, antes de publicar.
  - Mismo efecto por otros caminos: quitar el único grupo elegido (`removeCat`, admin.html:1421) o quitar un grupo con todos los platos de `only`.
- **Mejor solución:** corregirlo en `clean()`, por donde pasa todo guardado (panel, respaldo, versiones y herramientas):
  1. Si la promo tenía grupos elegidos, conservar los que existen. Si todos están ahora en una misma sección, poner `scopeG` en esa sección (resuelve C, D y A cuando había grupos elegidos). Si quedaron repartidos, conservar solo los de la sección original.
  2. Si había algo elegido (sección, grupos u `only`) y no queda nada válido, guardar la promo con `on: false`. Incluye "Sin sección" cuando ya no hay grupos sueltos.
  3. Aplicar el arreglo de BUG-006, para que `''` signifique solo "Sin sección". En public/index.html:356 no basta con quitar `p.scopeG &&`: un `scopeG` ausente (datos antiguos) debe seguir valiendo `'*'`.
  4. En public/admin.html, aplicar la misma regla antes de publicar y en `paintSub`, y avisar qué promos se movieron o apagaron. Sin esto, el panel seguiría mostrando como activa una promo que el servidor apagó.
- **Descartadas:**
  - Solo avisar en el panel al quitar o mover: no cubre D, los respaldos ni las herramientas, y el descuento se amplía igual si se ignora el aviso.
  - Conservar las referencias rotas y que la carta no aplique nada: no amplía el descuento, pero deja datos inválidos y la promo sigue anunciándose como activa sin rebajar ningún plato.
- **Riesgo y cómo probarlo:**
  - Riesgo medio: cambia qué platos rebaja una promo. Las promos sin nada elegido (`'*'`) deben seguir igual. Las que usan "Sin sección" sin grupos pasarán de todo el menú a solo los grupos sueltos.
  - Probar A, B y C comparando los platos rebajados antes y después; D con una carpeta de datos nueva, en lunes o martes entre 18:00 y 23:00. Probar también: quitar uno de varios platos de `only` (sigue activa con el resto), quitar el único grupo elegido (se apaga), abrir la promo tras mover el grupo, Deshacer y restaurar una versión.
  - El arreglo no repara promos ya guardadas con el alcance ampliado: hay que revisarlas a mano en el panel. El "Happy Hour 50%" de los datos en uso (localhost:3000) está bien, según quien reporta: `scopeG: "tragos"`, `scopeCs: ["c11"]`.
- **Misma causa que:** BUG-002 y, en parte, BUG-006 (paso 3)
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:**
  - store.js, `clean()`: la promo sigue a sus grupos si los que quedan están todos en una misma sección. Si no queda nada de lo elegido, se guarda con `on: false` y conserva lo elegido.
  - public/admin.html: `promoScope()` aplica la misma regla. `save()` avisa "Se apagará una promoción" antes de publicar, y `promoFields` y `dishPicker` muestran lo que se perdió.
  - public/index.html: `promoApplies` y `promoWhere` usan `scopeG ?? '*'`.
- **Prueba:** instancia nueva, con la hora de la carta fijada en lunes 19:00. En todas las cifras hay además 3 shawarmas rebajados por otra promo ("Promo del lunes").
  - A) Quitar la sección Tragos: sale el aviso y Cancelar no publica nada. "Publicar igual" apaga la promo, con 0 platos rebajados por ella (antes 171 de 179). Al volver a encenderla sin elegir alcance, avisa y no se activa. Igual a 375 px.
  - B) Quitar el único plato de "Solo estos platos": avisa y queda apagada (antes 177 de 178). Al quitar la ficha "Lo elegido ya no está en la carta", elegir otro plato y encenderla, rebaja solo ese. Igual a 768 px.
  - C) Mover Cócteles a Cervezas y vinos con el menú: 29 cócteles rebajados (36 menos 7 exceptuados) y nada más. Arrastrando también se mueve, y Deshacer lo devuelve sin cambios pendientes.
  - Quitar el único grupo elegido: avisa y queda apagada. Restaurar versiones anteriores: vuelve a 29 cócteles.
  - D) Probado después y arreglado; el resultado está en BUG-002.
- **Pendiente de decisión:** una promo de solo mensaje, sin descuento, también se apaga si se quita la sección que tenía elegida. Lo decide el coordinador.

### BUG-002 · En una instalación nueva, el Happy Hour 50 % se aplica a casi toda la carta
- **Pasos:** arrancar `server.js` con `DATA_DIR` vacío y abrir /krallik un lunes o martes entre 18:00 y 23:00.
- **Pasa / debería pasar:** la promo queda con `scopeG: ""` y `scopeCs: []`, y 171 de 179 platos salen al 50 % ("Todo el menú"). Debería rebajar solo Cócteles, como dice su texto. Confirmado en la app por quien reporta. Los datos en uso (localhost:3000) no están afectados.
- **Causa raíz:** store.js:144-149. `seed/krallik.json` trae la promo con `scopeG: ""` y `scopeCs: ["c11"]`. Al arrancar, `ensureGroups` (store.js:204) llama a `autoGroup` (store.js:176-191), que pasa c11 a la sección Tragos sin actualizar las promos. Luego `clean()` descarta c11 porque ya no es de la sección `''`, y la carta (public/index.html:356) trata `''` sin grupos como todo el menú.
- **Mejor solución:** el paso 1 de BUG-001: en `clean()`, si todos los grupos elegidos están ahora en una misma sección, poner `scopeG` en esa sección. Así la promo queda en Tragos > Cócteles sin tocar `autoGroup` ni el seed. El arreglo completo de BUG-001 cierra los dos.
- **Descartadas:**
  - Corregir solo el seed: con `scopeG: "tragos"` y sin secciones definidas, `clean()` lo convierte en `'*'`; habría que guardar también las secciones, y los menús antiguos seguirían fallando.
  - Actualizar las promos solo dentro de `autoGroup`: arregla el arranque, pero no los movimientos hechos en el panel (BUG-001).
  - Arreglar solo BUG-006: evita la rebaja general, pero la promo queda sin rebajar ningún cóctel.
- **Riesgo y cómo probarlo:** riesgo bajo. Con `DATA_DIR` vacío, comprobar que la promo queda con `scopeG: "tragos"` y `scopeCs: ["c11"]`, y que en el horario solo baja Cócteles, salvo los platos exceptuados. Una instalación que ya arrancó con el error no se repara sola: hay que volver a elegir Tragos > Cócteles en el panel.
- **Misma causa que:** BUG-001 y, en parte, BUG-006
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app (caso D). Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** el paso 1 de BUG-001 en store.js, `clean()`: si todos los grupos elegidos están en una misma sección, `scopeG` pasa a esa sección. El seed no se tocó.
- **Prueba:** servidor arrancado con `DATA_DIR` vacío, sin tocar nada, y la hora de la carta fijada en lunes 19:00.
  - La promo queda con `scopeG: "tragos"` y `scopeCs: ["c11"]`, y el detalle dice "Aplica a: Cócteles".
  - Rebaja 29 de los 36 cócteles (los otros 7 son los exceptuados) y ningún otro plato; antes eran 171 de 179. Aparte hay 3 shawarmas rebajados por otra promo ("Promo del lunes").
  - Al restaurar la versión inicial, sin secciones, siguen siendo solo los 29 cócteles.
- **No probado:** una instalación que ya arrancó con el error. No se repara sola: hay que volver a elegir Tragos > Cócteles en el panel.

### BUG-003 · Una promo sin "Texto" se borra al publicar y el panel dice "Guardado ✓"
- **Pasos:** en Promociones, "+ Nueva". Poner título, día y descuento, dejar "Texto" vacío y publicar.
- **Pasa / debería pasar:** la promo desaparece y el panel dice "Guardado ✓". Debería avisar qué falta y conservarla.
- **Causa raíz:**
  - store.js:135: `clean()` descarta toda promo sin texto, encendida o apagada. También cae la que solo tiene espacios o etiquetas HTML, porque `str()` las quita.
  - public/admin.html:1567-1585: `save()` no valida las promos, y luego reemplaza el menú del panel por el del servidor (`setBase`), así que la promo también se pierde en pantalla. El aviso solo cuenta platos.
  - Si se borra el texto de una promo que ya existía, se pierde igual. Solo queda en "Versiones".
- **Mejor solución:** una función `promoError(p)` en el panel, usada al inicio de `save()`. Si hay un error: no publicar, mostrar el motivo e ir a la promo con `go(promoHash(id))`. Todos los botones de guardar y Ctrl+S pasan por `save()`. Reglas:
  - Texto vacío, limpiado igual que en el servidor: siempre es error, porque la promo se borraría.
  - Sin días y encendida (BUG-004).
  - Más de 30 promos (BUG-021).
  - El aviso debe ofrecer completar o eliminar la promo, para que una creada por error no deje trabada la publicación.
- **Descartadas:**
  - Que el servidor guarde promos sin texto: la carta no las muestra (index.html:350), y quedaría un dato inútil sin que el dueño sepa por qué.
  - Usar el título como texto cuando falta: publica algo que el dueño no escribió y se cruza con la decisión de BUG-008.
- **Riesgo y cómo probarlo:** riesgo bajo, pero una promo incompleta bloqueará también la publicación de platos, porque el menú se guarda entero. Probar: promo sin texto, con solo espacios, borrar el texto de una existente, y "Guardar plato" con una promo incompleta (el plato queda como borrador). Los tres modos: computador, tablet y celular.
- **Misma causa que:** BUG-021 (el servidor recorta en silencio). El mismo arreglo cubre BUG-004 y debe ir con BUG-017
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:**
  - public/admin.html, `promoError()` y `save()`: revisan las promos antes de enviar. El aviso ofrece "Ir a la promoción" y "Publicar lo demás". Con la segunda opción, la incompleta queda como borrador y se envía su versión ya publicada, si la tenía.
  - server.js y `promosError()` en store.js: responden 400 si a una promo le falta el texto.
- **Prueba:** Chrome, instancia aparte.
  - Promo con solo espacios más un cambio de precio: avisa, y "Publicar lo demás" publica el resto y conserva la promo. Al recargar, recuperar, completar y publicar no se duplica nada.
  - Borrar el texto de una promo publicada: la carta conserva la versión anterior.
  - También funciona con Ctrl+S y "Guardar plato".
  - Por la API: texto vacío, con espacios, solo HTML y sin el campo dan 400 sin borrar nada.

### BUG-004 · Sin días marcados dice "Todos los días", pero nunca se activa
- **Pasos:** crear una promo con texto y descuento, sin marcar días, y publicar.
- **Pasa / debería pasar:** el panel dice "Todos los días", pero la carta no la muestra nunca. Debería pedir al menos un día, o decir "Sin días".
- **Causa raíz:** el panel y la carta dan sentidos opuestos a la lista vacía.
  - public/admin.html:1758: `daysShort` devuelve "Todos los días" si no hay ninguno. Lo usan la lista, la frase resumen (2744) e Inicio (2185).
  - public/index.html:350 y public/admin.html:1750: la promo exige que el día de hoy esté en la lista.
  - public/admin.html:1418: toda promo nueva nace encendida y sin días, así que es fácil caer.
  - public/index.html:595: `joinDays` tiene la misma confusión, sin efecto hoy porque una promo sin días nunca se ve.
- **Mejor solución:** añadir a la validación de BUG-003 "Elige al menos un día" para las promos encendidas, y que `daysShort` devuelva "Sin días" con la lista vacía. Es la misma regla que ya usan las secciones con horario (admin.html:3689).
- **Descartadas:**
  - Que vacío signifique todos los días también en la carta: activaría descuentos ya guardados sin que nadie lo pida.
  - Marcar los siete días en las promos nuevas: con el interruptor encendido, publicaría rebajas diarias por descuido.
- **Riesgo y cómo probarlo:** riesgo bajo. `daysShort` solo se usa con promos. Probar 0, 1, 2 y 7 días, y que una promo apagada sin días sí se pueda guardar.
- **Misma causa que:** ninguna, pero se cierra con la validación de BUG-003
- **Gravedad:** baja de Alto a Medio. No cambia precios ni borra datos, y la etiqueta "Fuera de horario" da una pista.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `daysShort` devuelve "Sin días" con la lista vacía, y `promoError()` exige al menos un día en las promos encendidas que se crearon o cambiaron.
- **Prueba:** Chrome y navegador integrado.
  - La lista dice "Sin días".
  - Encendida sin días: avisa "falta elegir al menos un día" y no publica. Apagada sin días: se publica.
  - Una promo antigua ya publicada, encendida y sin días, no bloquea otros cambios. Encender una publicada sin días sí pide el día.
- **Límite conocido:** por la API, el servidor aún acepta una promo encendida sin días (200). No es fallo del panel.

### BUG-005 · La lista conserva los precios rebajados cuando la promo termina con un plato abierto
- **Pasos:** abrir un plato a las 22:59 con una promo que termina a las 23:00, esperar a que termine y volver a la lista (Beta usó un reloj simulado).
- **Pasa / debería pasar:** a las 23:01 había 26 platos todavía al 50 %. Debería mostrar el precio normal al volver.
- **Causa raíz:** public/index.html:667-669. `refreshSchedule` guarda la nueva `SIG` antes de saber si puede redibujar. Con un plato abierto solo actualiza el precio del detalle. En la siguiente revisión `SIG` ya coincide y sale sin hacer nada, y `closeDetail` (774-779) no redibuja. La lista queda mal hasta recargar, buscar, publicar un cambio o que cambie otro horario.
  - Pasa igual al empezar una promo (se ve el precio completo) y con una búsqueda escrita, mientras no se modifique.
  - Mismo error en la línea 664 con los platos agotados que vuelven: `applyItems()` cambia `ITEMS`, pero la lista no se redibuja. Como cada fila abre su plato por posición (`openDetail(i)`, línea 462), tocar una fila podría abrir otro plato. Visto en el código, sin probar en la app.
- **Mejor solución:** una marca `pendiente` en `refreshSchedule`, para los dos casos. Si no hay un plato abierto, redibujar enseguida, también durante una búsqueda, porque `render()` respeta lo escrito. Si lo hay, dejar la marca y que `closeDetail` llame a `render()`.
- **Descartadas:**
  - Guardar `SIG` solo al redibujar: es menos código, pero deja el precio equivocado hasta 30 segundos después de volver.
  - Redibujar siempre al cerrar un plato: trabajo innecesario en cada visita y más riesgo de saltos.
- **Riesgo y cómo probarlo:** riesgo bajo. `render()` vacía la lista un instante y puede mover la pantalla: guardar `scrollY` y restaurarlo. Probar inicio y fin de promo con un plato abierto, con una búsqueda activa y con ambos; un plato agotado que vuelve mientras hay otro abierto; y que al volver la lista siga en el mismo lugar.
- **Misma causa que:** ninguna. BUG-016 es parecido, pero en el detalle de la promo
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html:
  - `refreshSchedule` (687-697): sin un plato abierto redibuja al momento, también con una búsqueda escrita. Con un plato abierto, actualiza su precio y deja la marca `stale`.
  - `closeDetail` (801-805): si la marca está puesta, redibuja la lista.
  - `keepPlace` (674-686): conserva en su lugar la fila que el cliente está mirando. `openDetail` (798) desactiva la restauración de altura del navegador para que "Atrás" no la mueva.
- **Prueba:** hora simulada, en lunes. Las cifras son platos con precio rebajado y la altura de una misma fila, antes y después.
  - Chrome de escritorio, 1568 px:
    - Fin de promo a las 23:01 con un plato abierto y el temporizador real de 30 s: de 31 a 0; la fila sigue en 101 px.
    - Inicio de promo con búsqueda y plato abierto, cerrando con "Atrás": de 0 a 18; de 61 a 60 px.
    - Solo búsqueda: de 18 a 0; misma posición.
  - Navegador integrado, 375 px:
    - Fin de promo con un plato abierto, cerrando con "Atrás": de 34 a 0; de 52 a 53 px.
    - Solo búsqueda: de 0 a 9; sigue en 6 px.
    - Búsqueda y plato abierto, cerrando con Escape: de 9 a 0; sigue en 6 px.
  - Un plato agotado que vuelve mientras hay otro abierto: las filas abren el plato correcto (3 de 3).

### BUG-006 · "Sin sección" funciona como "Todo el menú"
- **Pasos:** con grupos sueltos, pasar una promo de "Todo el menú" a "Sin sección" sin marcar grupos. Aparte, publicar una promo con ese alcance vacío, por ejemplo una nueva.
- **Pasa / debería pasar:** al cambiarla no aparece Publicar. Y si se publica con ese alcance, rebaja todo el menú. Debería rebajar solo los grupos sueltos.
- **Causa raíz:** el valor `''` ("Sin sección") se evalúa como falso y se confunde con `'*'`. El servidor sí los distingue (store.js:139-141).
  - public/index.html:356: `p.scopeG &&` se salta el filtro. Es la parte que rebaja de más.
  - public/index.html:598: el detalle dice "Todo el menú", incluso si hay grupos sueltos marcados.
  - public/admin.html:1434: `p.scopeG || '*'` en `prSig` hace que el cambio no se detecte.
  - public/admin.html:2740: la frase resumen dice "en todo el menú".
  - Con grupos sueltos marcados el descuento es correcto (index.html:357); solo fallan los textos.
- **Mejor solución:** en los cuatro lugares, tratar como todo el menú solo `'*'` o un valor ausente (`p.scopeG ?? '*'`). Nombrar el caso vacío: "Sin sección" en el panel y los nombres de los grupos sueltos en la carta, donde "Sin sección" no existe para el cliente.
- **Descartadas:**
  - Quitar "Sin sección" del selector: no arregla las promos guardadas ni las que quedan así al quitar una sección.
  - Guardar un código nuevo en vez de `''`: obliga a migrar datos y a cambiar servidor, panel y seed.
- **Riesgo y cómo probarlo:** riesgo medio-bajo. Las promos guardadas con `''` y sin grupos dejarán de rebajar todo el menú; revisar si alguna dependía de eso. Probar `'*'`, `''` con y sin grupos marcados, una sección normal y una promo antigua sin `scopeG`.
- **Misma causa que:** BUG-001 (es su paso 3) y BUG-002 (lo agrava). Hacerlos juntos: solo, este arreglo deja al Happy Hour de una instalación nueva sin rebajar nada
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:**
  - public/index.html: `promoApplies` y `promoWhere` usan `scopeG ?? '*'`.
  - public/admin.html: `prSig` usa `?? '*'` y `promoSentence` dice "en los grupos sin sección".
- **Prueba:** hora de la carta fijada en lunes 19:00. Se quitó la sección Extras y quedaron 3 grupos sueltos.
  - Promo del 50 % en "Todo el menú": 171 platos rebajados. Al pasarla a "Sin sección" aparecen "1 cambio" y Publicar.
  - Tras publicar, rebaja solo los 16 platos sueltos: Porciones extra 3, Papas y extras 11, Menú niños 2. Aparte hay 3 shawarmas rebajados por otra promo.
  - El detalle dice "Aplica a: Porciones extra, Papas y extras, Menú niños" y el panel, "50% menos en los grupos sin sección".
  - "Sin sección" con un grupo marcado (Cócteles, en una versión restaurada sin secciones): solo 29 cócteles.
  - Por la API, `scopeG` ausente sigue siendo todo el menú: 178 de 179, sin exceptuados.
  - Por la API, "Sin sección" sin grupos sueltos queda apagada, con 0 platos rebajados.

### BUG-007 · Un horario que cruza la medianoche se publica y nunca se activa
- **Pasos:** poner lunes de 21:00 a 02:00, publicar y abrir la carta el lunes a las 21:13.
- **Pasa / debería pasar:** sale un aviso rojo, pero se publica y la promo no aparece nunca. Debería estar activa del lunes a las 21:00 al martes a las 02:00.
- **Causa raíz:** public/index.html:350 y public/admin.html:1750 piden `h >= from && h < to`, imposible si `from >= to`. El aviso (admin.html:1797) no impide publicar, y store.js:155 tampoco lo revisa. También falla "21:00 a 00:00"; solo funciona eligiendo "24:00".
- **Mejor solución:** admitir el cruce, porque el local cierra a las 02:00 por defecto (README.md:108). El día marcado es el de inicio. Si `from > to`, está activa cuando:
  - hoy está marcado y `h >= from`, o
  - ayer está marcado y `h < to`.
  - Cambiar la misma función en la carta y en el panel. El aviso queda solo para horas iguales, y con cruce muestra "Termina a las 02:00 del día siguiente".
- **Descartadas:**
  - Impedir que se publique: es más chico, pero obliga a crear dos promos (lunes 21-24 y martes 0-2) para un horario normal de bar.
  - Interpretar `from >= to` como todo el día: alarga el descuento sin avisar.
- **Riesgo y cómo probarlo:** riesgo medio. Las promos ya guardadas con horas invertidas empezarán a activarse; revisarlas antes. Probar lunes 21-02 a las 20:59, 21:00, 23:59, 00:30 y 02:00, el paso de sábado a domingo, 21-00 y horas iguales. Las secciones con horario usan la misma condición (index.html:421), pero su formulario sí bloquea el caso (admin.html:3690).
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Riesgo" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:**
  - `liveAt()`, con la misma regla en public/index.html (351) y public/admin.html (1790): el día marcado es el de inicio y, si `from > to`, sigue hasta la madrugada siguiente. La usan las promos y las secciones con horario.
  - Horas iguales: el panel muestra el aviso `HOURS_ERR` (admin.html:1796) y `promoError()` (1580) no deja publicar la promo encendida.
  - Con cruce, el detalle de la carta (`paintPromo`) dice "del día siguiente" y el panel, "(día siguiente)".
- **Prueba:** Chrome, instancia aislada.
  - Lunes de 21:00 a 02:00, con el reloj real: activa el lunes a las 23:12.
  - La misma promo, con hora simulada: inactiva a las 20:59; activa a las 21:00, 23:59, 00:30 y 01:59; inactiva a las 02:00 y en la madrugada del propio lunes.
  - Correctos también: sábado a domingo, domingo a lunes, viernes y sábado de 22:00 a 03:00, 21:00 a 00:00, y 00:00 a 24:00.
  - Precio, tarjeta, barra, detalle, "Próxima vez", panel y resumen coinciden.
  - Horas iguales: encendida no se publica, y "Publicar lo demás" conserva la versión publicada; apagada sí se publica.
  - Sección con horario de 21:00 a 02:00: correcta.
  - Por script, 13,4 millones de combinaciones comparadas: 0 diferencias, también con el equipo en hora de Tokio y de Honolulu.
- **No probado:** un cambio de día con el reloj real; solo se simuló.

### BUG-008 · El panel dice que el cliente no ve el título, y sí lo ve
- **Pasos:** escribir un título interno en una promo, publicar y abrir la carta en su horario.
- **Pasa / debería pasar:** el título sale en la tarjeta, la barra inferior y el detalle, aunque la ayuda dice "El cliente no lo ve". Panel y carta deberían coincidir.
- **Causa raíz:** contradicción entre public/admin.html:1836 y public/index.html:602 (`p.title || p.text`).
  - La ayuda de "Texto" (admin.html:1837) también falla: si hay título, el texto solo se ve al abrir el detalle (index.html:645).
  - La vista previa del panel muestra el texto, no el título (admin.html:1985).
  - Riesgo real: el seed trae títulos con "(confirmar)". Están apagadas, pero al encenderlas el cliente vería esa nota.
- **Mejor solución (decide el dueño):**
  - **Opción A, recomendada: el título es público.** Corregir las dos ayudas, mostrar el título en la vista previa y quitar "(confirmar)" antes de encender esas promos. La tarjeta ya está diseñada para un título corto; el texto admite 200 caracteres y no cabe bien.
  - **Opción B: el título es interno.** Cambiar `promoTitle` para usar solo el texto y revisar cómo se ven los textos largos en la tarjeta y la barra.
- **Descartadas:** agregar un tercer campo "nombre interno": más datos y más formulario para un problema de redacción.
- **Riesgo y cómo probarlo:** A, riesgo muy bajo. B, riesgo medio por el diseño. Probar con título, sin título y con un texto de 200 caracteres a 375 px.
- **Misma causa que:** Ninguno
- **Confianza:** Alta en la causa; Media en cuál era la intención
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** la opción A, el título es público. En public/admin.html, `promoFields` (1931-1932), las ayudas dicen ahora:
  - Título: "El cliente lo ve como nombre de la promoción. Si lo dejas vacío, ve el texto."
  - Texto: "Si hay título, el cliente lee el texto al tocar la promoción. Si no, lo ve directo en la carta."
- **Prueba:** Chrome y navegador integrado a 375 px, en una instancia aislada. Las ayudas coinciden con ambos casos.
  - Con título: la tarjeta muestra el título y el texto aparece al tocarla.
  - Sin título: la tarjeta y el detalle muestran el texto.
- **Pendiente:** seed/krallik.json aún trae 5 títulos con "(confirmar)". Hay que quitar esa nota antes de encender esas promos, porque el cliente la vería.

### BUG-009 · El descuento escrito se cambia sin avisar
- **Pasos:** escribir 150, 12.5 o -20 en %.
- **Pasa / debería pasar:** se guarda 90, 13 y sin descuento, y el campo sigue mostrando lo escrito. Debería mostrar el valor que se aplicará.
- **Causa raíz:** public/admin.html:1808 ajusta `p.pct` sin tocar el campo ni avisar. En el monto (1810) pasa lo mismo: sobre $1.000.000 se recorta, y un texto no válido como "-500" queda escrito sin aplicar nada.
- **Mejor solución:** en el evento `change` de ambos campos, escribir el valor real y mostrar una nota: "El máximo es 90 %", "Se redondea a 13 %" o "Escribe un número mayor que 0".
- **Descartadas:** corregir en cada tecla, porque estorba al escribir; impedir publicar, porque es excesivo si el campo ya muestra el valor real.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar 150, 100, 12.5, -20, 0 y vacío en %, y -500, 2.000.000 y letras en el monto.
- **Misma causa que:** Ninguno. Hacerlo junto con BUG-011, que toca los mismos campos
- **Gravedad:** baja de Medio a Bajo. En computador la frase de la tarjeta ya muestra el valor real, y al publicar el campo se vuelve a dibujar con él.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `promoFields`, al salir del campo de % (1886) o de monto (1892) se escribe el valor real y sale el motivo.
- **Prueba:** Chrome, con teclado real, en una instancia aislada.
  - %: 150, 100 y 95.5 quedan en 90 con "El máximo es 90%."; 12.5 queda en 13 con "Se redondea a 13%."; -20, 0, 0.4 y letras dejan el campo vacío con "Escribe un número del 1 al 90.".
  - Monto: 2.000.000 queda en $1.000.000 con "El máximo es $1.000.000."; -500 y letras dejan el campo vacío con "Escribe un monto en números, mayor que $0.".
  - Lo guardado coincide con el campo, también con Ctrl+S o Publicar sin salir de él.
  - La carta mostró 13 % y un plato de $4.500 bajó a $3.915.
- **Límite conocido:** si se publica sin salir del campo, queda el valor real, pero el motivo no se llega a ver porque la pantalla se vuelve a dibujar.

### BUG-010 · Un monto mayor que el precio deja platos en $0 sin aviso
- **Pasos:** rebajar $99.000 en Bebidas y postres, publicar y abrir la carta.
- **Pasa / debería pasar:** Agua Mineral pasa de $1.500 a $0. Ningún plato debería ofrecerse gratis por accidente.
- **Causa raíz:** public/index.html:367, `Math.max(0, base - p.amt)`. El % tiene un tope de 90, así que nunca llega a cero, pero el monto no tiene un límite relativo al precio. Puede pasar con montos normales: $2.000 menos en una sección con bebidas de $1.500. En los platos con variantes se calcula por cada precio.
- **Mejor solución:** aplicar el monto solo si es menor que el precio (`if (p.amt && p.amt < base)`). Un plato más barato conserva su precio. Protege también los respaldos y las promos ya publicadas. Como complemento, una nota en el panel: "No se aplica a platos de $X o menos".
- **Descartadas:**
  - Solo avisar en el panel: exige repetir allí el cálculo del alcance, y los platos quedan en $0 si se ignora o si el precio baja después.
  - Limitar también el monto al 90 % del precio: vendería Agua Mineral a $150, igual de accidental.
- **Riesgo y cómo probarlo:** riesgo bajo. `priceAfter` alimenta la lista y el detalle. Probar un monto menor, igual y mayor que el precio, un plato con variantes a ambos lados y una promo con % activa a la vez. Ya no se podrá regalar un plato con una promo.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:**
  - public/index.html, `priceAfter` (362): el monto solo se aplica si es menor que el precio.
  - public/index.html, `promoOffText` (607): el detalle dice "$X menos en platos de más de $X" si algún plato de la promo queda sin rebaja.
  - public/admin.html, `amtSkips` (1809) y `amtNote` (1867-1871): una nota le dice al dueño qué platos quedan sin rebaja. Sale en rojo si el monto no rebaja ninguno.
- **Prueba:** Chrome, con la hora simulada en lunes 19:00. Ningún precio en $0 en 178 platos.
  - $7.500 menos en Shawarmas de la casa: Sigir con papas baja de $8.500 a $1.000, y sin papas ($7.500, igual al monto) no cambia. Tavuk ($7.500 y $6.500) tampoco cambia. Lista, detalle, tarjeta y nota del panel coinciden.
  - $1.000: no sale la nota.
  - $99.000 publicado: ningún precio cambia y la nota sale en rojo.
  - 10 % y $5.000 juntos: queda el precio menor. Moscow Mule baja de $6.500 a $1.500 y Caipirinha, de $5.000 a $4.500. La tarjeta anuncia solo el 10 %: es BUG-011, arreglado después.

### BUG-011 · Con % y monto juntos, el cliente solo ve el %
- **Pasos:** poner 10 % y $5.000 en la misma promo y publicar.
- **Pasa / debería pasar:** la carta anuncia "10 %", pero el plato baja de $8.500 a $3.500. El anuncio debería coincidir con la rebaja.
- **Causa raíz:** el cálculo usa el precio más bajo (public/index.html:366-367), y la ayuda lo explica (admin.html:1841). Pero los textos dan prioridad al %: index.html:603 y 625, y admin.html:2737.
- **Mejor solución:** un solo tipo por promo. En los campos del panel (admin.html:1807-1810), al escribir uno se vacía el otro, y se corrige la ayuda. Así los textos actuales siempre son ciertos.
- **Descartadas:** anunciar "10 % o $5.000, lo que más rebaje": no cabe en el recuadro y confunde; calcular solo con el %: cambia precios ya publicados.
- **Riesgo y cómo probarlo:** riesgo bajo. Las promos guardadas con ambos no cambian solas: hay que editarlas. Las del seed no tienen ese caso. Probar pasar de % a monto y al revés, y que se guarde solo uno.
- **Misma causa que:** Ninguno. Hacerlo junto con BUG-009
- **Gravedad:** baja de Medio a Bajo. El precio del plato es correcto y el cliente paga menos de lo anunciado, no más.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:**
  - public/admin.html, `promoFields` (1867): al escribir el % se quita el monto, y al revés, con un aviso. Si la promo guardada tiene ambos, sale una nota roja que lo explica.
  - public/index.html, `promoOffText` (613): con ambos, el detalle dice "N% o $X menos, lo que más rebaje".
- **Prueba:** Chrome, en una instancia aislada.
  - 20 % y luego $1.500: queda solo el monto y avisa "Se quitó el 20%…". Al revés, igual.
  - Ctrl+Z fuera del campo recupera el descuento anterior.
  - Una promo guardada con 10 % y $5.000 no cambia de precios: $8.500 a $3.500, $5.500 a $500 y $5.000 a $4.500. El panel y el detalle de la carta lo explican.
- **Límite conocido:**
  - Con una promo antigua que tenga ambos, la tarjeta de la carta sigue mostrando solo "10% DESC.". Ese caso ya no se puede crear desde el panel, y el cliente nunca paga más de lo anunciado.
  - Con el cursor aún dentro del campo, Ctrl+Z deshace solo el texto escrito, por diseño.

### BUG-012 · Ctrl+Z no deshace promos y puede revertirlas por accidente
- **Pasos:** agregar un plato, apagar una promo y pulsar Ctrl+Z.
- **Pasa / debería pasar:** se quita el plato, la promo vuelve a encenderse y solo dice "Deshecho: agregar un plato". Debería deshacer primero el cambio de la promo.
- **Causa raíz:** cada paso guarda una copia de todo el menú (`pushUndo`, public/admin.html:3149) y `restoreD` la restaura entera (3150). Ningún cambio en promos llama a `pushUndo`: ni crear o eliminar (1418-1419), ni los interruptores (1772, 2717 y 2751), ni los campos (1795-1849).
  - Lo mismo ocurre con otros cambios sin paso propio, como editar una sección (3694).
  - Publicar o descartar no vacía la lista de pasos: Ctrl+Z después de publicar puede traer una promo antigua como borrador.
  - Atenuante: nada llega al cliente hasta publicar, y la lista de cambios muestra la promo.
- **Mejor solución:** llamar a `pushUndo` antes de cada cambio en promos: crear, eliminar, encender o apagar, días, horas, alcance y platos. En los campos de texto y número, un solo paso por campo al empezar a escribir.
- **Descartadas:**
  - Dejar las promos fuera de las copias: es más corto, pero choca con BUG-001. Al deshacer "quitar la sección" también hay que devolver el alcance de la promo.
  - Vaciar los pasos al tocar una promo: evita la reversión, pero borra el historial de la carta.
- **Riesgo y cómo probarlo:** riesgo bajo; son muchos puntos y es fácil olvidar uno. Hay un tope de 40 pasos, por eso no conviene uno por tecla. Probar los pasos de Beta, rehacer, eliminar una promo y deshacer, y Ctrl+Z dentro de un campo (debe seguir siendo el del texto). Hacerlo después de BUG-001.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html (3234-3278). En vez de llamar a `pushUndo` en cada punto, como se proponía, los cambios se detectan solos; así no se olvida ninguno.
  - `noteStep` (3245) compara la carta con la de justo antes y crea un paso por cada cambio que no se declaró con `pushUndo`. Mientras no se sale de un campo, todo lo escrito en él es un solo paso.
  - `undoReset` (3244) vacía los pasos al publicar, descartar, restaurar una versión o recuperar un borrador.
- **Prueba:** Chrome, con teclado y mouse, en una instancia aislada.
  - Agregar un plato, apagar una promo, Ctrl+Z dos veces y Ctrl+Y dos veces: primero vuelve la promo y luego el plato. Cada aviso nombra lo que deshizo.
  - 14 cambios seguidos en una promo (crear, título, texto, días, %, monto, sección, grupos, solo, excepto, quitar plato y eliminar, entre ellos): 14 pasos, 14 deshechos y 14 rehechos, con el estado exacto.
  - En la carta, un paso por acción: precio, nombre, ficha, ordenar, agotar, mover, duplicar, quitar, precios en bloque, grupos y secciones. Tras deshacer y rehacer 8 acciones, la carta queda idéntica byte a byte.
  - Dentro de un campo, Ctrl+Z sigue siendo el del texto.
  - Tras publicar, descartar, restaurar y recuperar: "No hay nada que deshacer", sin pérdida de datos.
  - Costo medido: 1,3 ms por tecla (99 teclas).
- **No probado:** celular y tablet; llegar al tope de 40 pasos.

### BUG-013 · "Atrás" con el detalle de una promo abierto saca de la carta
- **Pasos:** abrir una promo a 375 px y volver atrás.
- **Pasa / debería pasar:** sale de la página. Debería cerrar el detalle, como en los platos.
- **Causa raíz:** public/index.html:642-654. `openPromo` no usa `history.pushState`, y `popstate` (781) solo atiende el detalle del plato. El plato sí lo hace (771 y 780).
- **Mejor solución:** repetir el patrón del plato: `pushState({p:1})` al abrir; `popstate` cierra lo que esté abierto; y la ✕, el fondo y Escape usan `history.back()` si el estado es de la promo.
- **Descartadas:** usar `#promo` en la dirección: puede quedar en enlaces compartidos y exige abrir la promo al cargar; capturar "Atrás" sin historial: el navegador no lo permite.
- **Riesgo y cómo probarlo:** riesgo bajo. Cuidar que cada forma de cerrar consuma una sola entrada. Probar ✕, fondo, Escape y Atrás; abrir y cerrar varias veces y luego Atrás; abrir una promo y después un plato; y recargar con el detalle abierto.
- **Misma causa que:** ninguna, pero BUG-015 y BUG-016 tocan las mismas funciones
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html:
  - `openPromo` (652) agrega una entrada al historial.
  - `backPromo` (679) la consume al cerrar con la ✕, el fondo o Escape.
  - `popstate` (830) cierra la promo.
- **Prueba:** hora simulada en lunes 19:00.
  - Chrome de escritorio: ✕ (Enter y clic), fondo, Escape y "Atrás" cierran y vuelven al estado inicial, sin entradas de más. Un "Atrás" más sale de la página.
  - Doble y triple clic rápido en la tarjeta: queda cerrada y sin entradas sobrantes.
  - Navegador integrado a 375 px: "Atrás" y toque en el fondo funcionan bien.
  - Abrir la promo por la barra "Ver" a media página, cerrarla, abrir un plato y cerrarlo: misma posición (1068 px).
- **Límite conocido:** tras "Adelante", o al recargar con el detalle abierto, la promo queda cerrada y hace falta un "Atrás" de más para salir.

### BUG-014 · El README promete promos de más tarde y de mañana; la carta solo muestra las activas
- **Pasos:** abrir la carta fuera del horario de una promo.
- **Pasa / debería pasar:** no aparece. README.md:25 dice que se ven las de más tarde y las de mañana.
- **Causa raíz:** public/index.html:614-618 muestra solo las activas, y el comentario lo dice de forma expresa. Junto con el commit a45197a ("Promociones disponibles en la carta"), indica que fue intencional y que el README quedó atrasado. Las ayudas del panel también dicen "mientras está activa". Quedan restos del diseño anterior: los comentarios de las líneas 592 y 604, y los textos "Empieza hoy" y "Próxima vez" (608-612 y 651).
- **Mejor solución (decide el dueño):**
  - **Opción A, recomendada: solo las activas.** Corregir README.md:25 y los comentarios. Evita que alguien pida un descuento que aún no empieza.
  - **Opción B: mostrar también las próximas.** Sirve para atraer clientes, pero hay que diseñar tarjetas distintas, y es una función nueva de esfuerzo Medio.
- **Descartadas:** Ninguna otra.
- **Riesgo y cómo probarlo:** A no toca la app. Si se elige, conservar "Próxima vez": lo reutiliza BUG-016.
- **Misma causa que:** Ninguno
- **Confianza:** Alta en la causa; Media en la intención
- **Estado:** Arreglado el 2026-12-21, contrastado por Beta con la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** la opción A, solo las activas. En README.md:
  - Promociones: "solo las que están activas en ese momento" (25).
  - Se agregó lo del borrador (33), el máximo de 30 promos y el horario que pasa de medianoche (37), y el botón Publicar, o Guardar en celular y tablet (111).
- **Prueba:** instancia aislada.
  - En la carta solo salen las promos activas, y se actualizó sola.
  - A la número 31, el panel dice "Máximo 30 promociones. Elimina una para crear otra.".
  - El borrador se recupera tras recargar.
  - El botón dice "Publicar" en computador y "Guardar" a 375 px.
- **Detalle menor:** el README llama "Inicio" a lo que en computador se llama "Resumen"; en celular sí es "Inicio".

### BUG-015 · El foco se escapa del detalle de la promo
- **Pasos:** abrir una promo, pulsar Tab y girar la rueda.
- **Pasa / debería pasar:** el foco pasa a la carta de atrás y el fondo se desplaza. Ambos deberían quedar dentro hasta cerrar.
- **Causa raíz:** public/index.html:642-658. `openPromo` enfoca la ✕, pero no retiene Tab ni bloquea el fondo, y `closePromo` no devuelve el foco. `aria-modal` por sí solo no lo hace. El detalle del plato tampoco retiene el foco.
- **Mejor solución:** mientras está abierto, Tab se queda en la ✕, que es el único control; poner `overflow: hidden` en `document.documentElement`; y al cerrar, devolver el foco a la tarjeta. No sirve copiar el `body.style.overflow` del plato (línea 770): la página se desplaza en `html` (línea 281), así que en `body` no la bloquea.
- **Descartadas:** cambiarlo por un `<dialog>` nativo: retiene el foco solo, pero obliga a rehacer estilos y animación.
- **Riesgo y cómo probarlo:** riesgo bajo. Comprobar que el fondo siempre se desbloquea, por cualquier forma de cerrar, y que nada se corre de lado. Probar Tab, Mayús+Tab, rueda y dedo.
- **Misma causa que:** ninguna; hacerlo con BUG-013 y BUG-016
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html:
  - `openPromo` (652) bloquea el desplazamiento de `documentElement` y `closePromo` (671) lo libera.
  - `closePromo` devuelve el foco a la tarjeta que abrió la promo o, si ya no está, a la pestaña activa.
  - El `keydown` (682) retiene Tab en la ✕.
- **Prueba:** hora simulada en lunes.
  - Chrome: con la promo abierta, 3 Tab y 2 Mayús+Tab dejan el foco en la ✕; la rueda y AvPág no mueven el fondo (0 px).
  - Al cerrar con la ✕, el fondo, Escape y "Atrás", el foco vuelve a la tarjeta y el fondo se desbloquea.
  - La página no se corre de lado: la tarjeta sigue en x = 453 px.
  - Si la promo terminó y su tarjeta ya no está, el foco va a la pestaña "Promos".
  - Navegador integrado a 375 px: la rueda tampoco mueve el fondo.
- **No probado:** desplazar con el dedo en un teléfono real.

### BUG-016 · El detalle abierto sigue diciendo "Activa" al terminar la promo
- **Pasos:** dejar abierto el detalle de una promo al pasar las 23:00.
- **Pasa / debería pasar:** sigue diciendo "Ahora: Activa". Debería indicar que terminó.
- **Causa raíz:** public/index.html:642-654 pinta el contenido una vez, y `refreshSchedule` (663-670) actualiza las tarjetas pero no el detalle.
- **Mejor solución:** separar el pintado en una función, recordar la promo abierta y volver a pintarla desde `refreshSchedule`. Al terminar, mostrar "Próxima vez", un texto que ya existe (línea 651).
- **Descartadas:** cerrar el detalle solo: desaparece mientras el cliente lee; llamar otra vez a `openPromo`: mueve el foco y, con BUG-013, duplica el historial.
- **Riesgo y cómo probarlo:** riesgo bajo. Con el reloj simulado, pasar de 22:59 a 23:01 con el detalle abierto; el cambio puede tardar hasta 30 segundos.
- **Misma causa que:** ninguna; hacerlo con BUG-013 y BUG-015
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html:
  - `paintPromo` (659) pinta el contenido del detalle, separado de `openPromo`.
  - `refreshSchedule` (708) lo vuelve a pintar si hay una promo abierta, sin mover el foco ni tocar el historial.
- **Prueba:** Chrome, hora simulada de lunes 22:59 a 23:01, con el temporizador real de 30 s y el detalle de Happy Hour abierto.
  - Pasa de "Ahora: Activa" a "Ahora: Terminó" y "Próxima vez: Mañana a las 18:00".
  - El detalle no se cierra y el foco sigue en la ✕.
  - Al cerrar con Escape, el historial queda limpio y el foco va a la pestaña "Promos", porque la tarjeta ya no está.

### BUG-017 · En celular y tablet, "+ Nueva" no cuenta como cambio
- **Pasos:** en celular, crear una promo y volver a la lista sin escribir nada.
- **Pasa / debería pasar:** queda "(sin título)" sin barra para guardar. Debería contar como cambio, igual que en computador.
- **Causa raíz:** public/admin.html:2725 llama a `addPromo()` sin `markChanged()`; la versión de computador (2782) sí lo hace. La tablet usa la misma pantalla que el celular (3845). Tampoco se guarda el borrador. Si luego se publica otra cosa, el servidor borra esa promo vacía (BUG-003).
- **Mejor solución:** llamar a `markChanged()` después de crear, como en la línea 2782.
- **Descartadas:** crear la promo solo al escribir el primer dato: más limpio, pero cambia el flujo y el computador quedaría distinto.
- **Riesgo y cómo probarlo:** riesgo bajo. Publicar juntos este arreglo y el de BUG-003: así la promo vacía se avisa en vez de borrarse. Probar crear, volver, descartar y publicar en celular y tablet.
- **Misma causa que:** ninguna; se combina con BUG-003
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `scrPromoList` (línea 2773), "+ Nueva" llama a `markChanged()` después de crear la promo.
- **Prueba:** navegador integrado a 375 px y 768 px, y Chrome en computador.
  - "+ Nueva" y volver a la lista: 1 cambio y botones de guardar visibles.
  - Guardar avisa que la promo está incompleta.
  - Descartar la quita: vuelve a 4 promos y 0 cambios.
  - En computador sigue contando 1 cambio.

### BUG-018 · Marcar y desmarcar un día deja un cambio fantasma
- **Pasos:** en Happy Hour 20 %, marcar y desmarcar lunes.
- **Pasa / debería pasar:** queda "1 cambio" sin que nada haya cambiado. Debería volver a cero.
- **Causa raíz:** public/admin.html:1434. `prSig` compara los días en su orden. Los datos traen [5,6,0], `daysRow` los ordena al tocar (1743) y quedan [0,5,6]. `gSig` (1433) hace lo mismo con las secciones.
- **Mejor solución:** ordenar una copia de los días en `prSig` y `gSig`, como ya se hace con grupos y platos.
- **Descartadas:** ordenar en el servidor (`daysOf`, store.js:91): no corrige lo ya guardado hasta volver a publicar.
- **Riesgo y cómo probarlo:** riesgo mínimo, solo afecta la comparación. Repetir los pasos y comprobar que un cambio real de días sí cuenta.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `gSig` (1439) y `prSig` (1440) comparan una copia ordenada de los días, y `daysRow` (1783) los ordena al marcar o desmarcar.
- **Prueba:** Chrome, en una instancia aislada.
  - Happy Hour 20 % (Vie, Sáb, Dom): desmarcar viernes da 1 cambio y volver a marcarlo da 0.
  - Sección Promos: desmarcar y marcar lunes deja "Guardar" desactivado y 0 cambios.

### BUG-019 · En celular y tablet, las filas de promos no se abren con teclado
- **Pasos:** recorrer la lista con Tab a 375 px.
- **Pasa / debería pasar:** solo se enfoca el interruptor; la fila no recibe foco ni se anuncia. Debería abrirse con Enter.
- **Causa raíz:** public/admin.html:1771. La fila es un `div` con clic, sin `role` ni `tabindex`. La tarjeta de computador sí los tiene (2759-2761). Además, al usar el interruptor, `refreshPromoList` (1851-1855) rehace la lista y se pierde el foco.
- **Mejor solución:** convertir el bloque del nombre (línea 1766) en un enlace a `promoHash(p.id)`, con el mismo aspecto. El clic de la fila debe ignorar el enlace para no navegar dos veces.
- **Descartadas:** copiar `role="button"` en toda la fila: dejaría el interruptor dentro de otro botón, y los lectores de pantalla pueden ocultarlo.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar Tab, Enter, toque en la fila y en el interruptor, y que el foco siga en el interruptor tras usarlo.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html:
  - `promoRow` (1834): el nombre es un enlace a la promo, y el clic de la fila ignora el enlace y el interruptor.
  - `refreshPromoList` (1948): al rehacer la lista, devuelve el foco adonde estaba.
- **Prueba:** navegador integrado a 375 x 812 y 768 x 1024, con teclado, en una instancia aislada.
  - Tab llega a "+ Nueva", al interruptor y al enlace, con borde de foco visible.
  - Espacio apaga y enciende sin perder el foco: 1 cambio y luego 0.
  - Enter abre la promo. Tocar la fila o la flecha navega una sola vez.

### BUG-020 · Los montos grandes se salen del recuadro de la promo
- **Pasos:** poner una rebaja de $99.000 y abrir la carta.
- **Pasa / debería pasar:** el monto se sale del recuadro rojo, en computador y a 375 px. Debería caber.
- **Causa raíz:** public/index.html:170-171: ancho fijo de 84 px con 8 px de relleno por lado, letra de 22 px y `nowrap`. Quedan 68 px útiles; calculo que falla desde $10.000.
- **Mejor solución:** cambiar `width:84px` por `min-width:84px`. El recuadro crece con el monto y el texto de al lado ya sabe ajustarse. Es una sola propiedad.
- **Descartadas:** reducir la letra según el largo (la propuesta anterior): necesita código, y $1.000.000 seguiría sin caber con una letra legible.
- **Riesgo y cómo probarlo:** riesgo bajo. Los recuadros pueden quedar de anchos algo distintos entre tarjetas. Probar 50 %, $1.000, $10.000, $99.000 y $1.000.000 a 375 px y en computador.
- **Misma causa que:** Ninguno
- **Confianza:** Alta. Era Media porque los anchos estaban calculados; Beta ya los midió en pantalla
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html, `.pw-off` (170) usa `min-width:84px` en vez de un ancho fijo.
- **Prueba:** Chrome a 1568 px y navegador integrado a 375 y 320 px, en una instancia aislada.
  - Caben enteros en su recuadro: $10.000 (108 px), $99.000 (112 px), $1.000.000 (145 px) y PROMO (100 px).
  - Sin desborde horizontal.

### BUG-021 · La promo número 31 se borra y el panel dice "Guardado ✓"
- **Pasos:** publicar 31 promos.
- **Pasa / debería pasar:** la última desaparece sin aviso. Debería avisar del límite.
- **Causa raíz:** store.js:133, `rawPromos.slice(0, 30)`. El panel no conoce el límite (`addPromo`, admin.html:1418) y, como la nueva va al final, es la que se pierde.
- **Mejor solución:** con 30 promos, "+ Nueva" muestra "Máximo 30 promociones. Elimina una para crear otra". Repetir el control en la validación de BUG-003, por si llegan desde un borrador.
- **Descartadas:** subir o quitar el límite: solo aplaza el problema y quita una protección del servidor.
- **Riesgo y cómo probarlo:** riesgo mínimo. Probar con 29, 30 y 31, en los dos botones "+ Nueva" (2725 y 2782).
- **Misma causa que:** BUG-003 (el servidor recorta en silencio y el panel no lo comprueba)
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app y en la API. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** límite `PROMO_MAX = 30`.
  - public/admin.html: `addPromo()` no crea más de 30 y `promoError()` lo revisa al publicar.
  - store.js, `promosError()` (línea 96), y server.js (línea 249): responden 400 si llegan más de 30.
- **Prueba:** Chrome y API.
  - Con 30 publicadas, "+ Nueva" muestra "Máximo 30 promociones. Elimina una para crear otra." y no crea.
  - Con 31 en el borrador (puestas por script), Publicar muestra "Hay más de 30 promociones"; "Publicar lo demás" deja 30 publicadas y la 31 como borrador.
  - API: 31 da 400 y no cambia nada; 30 da 200.

### BUG-022 · En celular, "N cambios sin guardar" se encima con "Descartar"
- **Pasos:** abrir el panel a 375 x 812, hacer varios cambios (por ejemplo, quitar una sección en Carta: 5 cambios) y mirar la barra inferior. Tocar Guardar y mirarla mientras un aviso espera respuesta.
- **Pasa / debería pasar:** el texto y su flecha "›" quedan encima de "Descartar"; con "Guardando…" se lee "5 cambios sin guarDescartar". Debería verse todo sin encimarse. Confirmado en la app por quien reporta: el texto termina en x = 180 px, su botón en 178 px, y "Descartar" empieza en 185,5 px.
- **Causa raíz:** el texto no cabe y nada lo recorta.
  - public/admin.html:2100: el botón del texto lleva `grow`, que incluye `min-width:0` (línea 37), así que se encoge por debajo de su contenido.
  - public/admin.html:120: el texto tiene `nowrap`, sin `overflow` ni `min-width:0`, y se sale del botón. La flecha (684) va después, ya fuera de él.
  - public/admin.html:1559: la barra siempre usa la frase larga.
  - public/admin.html:1557: "Guardando…" ensancha el botón de guardar y deja aún menos lugar. Se ve durante los avisos porque `save()` activa `S.saving` antes de preguntar (1569-1580).
- **Mejor solución:** dos cambios en public/admin.html:
  1. En la línea 1559, mostrar solo "N cambios", como el contador de la tablet (1554). La barra ya se anuncia como "Cambios sin guardar" (2099), y al tocar el texto se abre el detalle.
  2. Como protección, dar a `.sbcount b` `min-width:0`, `overflow:hidden` y `text-overflow:ellipsis`, y a la flecha `flex:none`, para que un número largo o una pantalla angosta recorten el texto en vez de encimarlo.
- **Descartadas:**
  - Solo recortar con puntos suspensivos: no se encima, pero corta la frase en un ancho de celular común.
  - Dejar que el texto pase a dos líneas: conserva la frase, pero puede subir el alto de la barra y tapar más contenido.
  - Ocultar "Descartar" al guardar: no arregla el estado normal, que también se encima.
- **Riesgo y cómo probarlo:** riesgo bajo; esta barra solo existe en celular (3842). Probar 1, 5 y 120 cambios a 320, 375 y 430 px, con "Guardar" y con "Guardando…", y que al tocar el texto se siga abriendo la lista de cambios.
- **Misma causa que:** Ninguno. Según quien reporta, es ajeno al arreglo de BUG-001, BUG-002 y BUG-006
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `#sbCount` muestra "N cambios" (línea 1561) y `.sbcount b` recorta con puntos suspensivos, con la flecha en `flex:none` (683-685).
- **Prueba:** navegador integrado, con 1, 5 y 130 cambios (número simulado por script, salvo el 130, real).
  - 375 px: el texto entra completo y nada se encima. Con "Guardando…" y 130, el botón del texto termina en 146 px y "Descartar" empieza en 154 px.
  - 320 px: nada se encima. Con 130 se lee "130 camb…" y, durante "Guardando…", "130 …". Se acepta porque el número se ve.
  - Sin dato: 430 px y abrir la lista de cambios al tocar el texto.

### BUG-023 · El borrador sin guardar se pierde si se recarga otra vez sin tocar "Recuperar"
- **Pasos:** crear una promo o cambiar algo sin publicar y recargar. Aparece "Hay N cambios sin guardar de la última vez". Sin tocar nada, recargar otra vez.
- **Pasa / debería pasar:** en la primera recarga el borrador se borra de localStorage y solo queda en memoria; tras la segunda, el aviso no aparece y los cambios se perdieron. Debería conservarse hasta recuperarlo o descartarlo. Confirmado dos veces en la app por Beta (Chrome y navegador integrado).
- **Causa raíz:** public/admin.html:3973. `enterApp()` llama a `offerDraft()`, que lee el borrador y lo deja solo en la variable `dr` (3957), y luego a `flush()`. Este llama a `saveDraft()` (1470), que con `S.changes` en 0 hace `removeItem` (1473). El orden de las llamadas (comentario de la línea 3972) salva el aviso, pero no lo guardado.
  - Por la misma causa, visto en el código y sin probar: con el aviso a la vista, un cambio nuevo sobrescribe el borrador anterior; "Descartar" lo borra (1628); y una contraseña incorrecta también lo pierde, porque el panel se dibuja antes de confirmarla (1660) y el segundo intento ya no lo encuentra.
  - Según quien reporta, es anterior a los cambios de Alpha. Ahora importa más: "Publicar lo demás" (1594) promete que la promo "queda como borrador en este equipo".
- **Mejor solución:** recordar el texto del borrador ofrecido, por ejemplo en `S.held`, en public/admin.html:
  1. `offerDraft()` pone `S.held` en `null` al empezar y guarda ahí el texto leído si muestra el aviso.
  2. `saveDraft()`: con cambios, guarda `D` como ahora; sin cambios y con `S.held`, vuelve a escribir `S.held`; sin ninguno, borra.
  3. "Recuperar" y "Descartar borrador" ponen `S.held` en `null` antes de `flush()` o `clearDraft()`.
  4. En `discard()`, usar `saveDraft()` después de `S.changes = 0`, en lugar de `clearDraft()`.
  - Límite: si se edita con el aviso abierto y se recarga sin publicar ni descartar, queda el borrador nuevo y se pierde el anterior. Solo hay lugar para uno.
- **Descartadas:**
  - No borrar mientras el aviso esté visible, sin recordar el texto: tras editar y publicar quedaría guardado lo ya publicado, y podría ofrecerse otra vez.
  - Recuperar el borrador automáticamente al entrar: quita la elección y puede mezclar cambios viejos con un menú más nuevo.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar: recargar tres veces y luego recuperar; "Descartar borrador" y recargar (no vuelve); recuperar, publicar y recargar (no vuelve); editar con el aviso abierto y publicar o descartar (el anterior sigue); contraseña incorrecta y luego la correcta; "Publicar lo demás" y recargar dos veces.
- **Misma causa que:** Ninguno. Se relaciona con BUG-003, cuyo arreglo depende del borrador
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, más amplio que la solución propuesta: ya no hay lugar para un solo borrador, así que el límite anotado arriba no aplica. Por eso el esfuerzo pasa de Chico a Medio.
  - `setHeld()` (4001) guarda los borradores anteriores en una clave aparte de localStorage; solo se van al recuperarlos, al descartarlos o si ya no difieren de lo publicado.
  - `saveDraft()` (1475) guarda cada borrador con su fecha y la carta publicada sobre la que se hizo.
  - `recoverDraft()` (4011) y `mergeDraft()` (3985) aplican solo los cambios del borrador sobre lo publicado. Lo que se estaba editando pasa a ser otro borrador.
  - `enterApp()` (4023) llama a `offerDraft()` (4016) antes de `flush()`.
- **Prueba:** Chrome, con clics y teclado.
  - Mojito de $5.500 a $5.600 y 3 recargas: se sigue ofreciendo.
  - Editar Ramazzotti sin responder al aviso y recargar: se ofrecen 2 borradores.
  - Publicar Sangría a $5.700 y recuperar el borrador más viejo: queda Mojito a $5.600 y se conserva Sangría a $5.700.
  - Descartar el borrador y recargar: no vuelve.
  - Contraseña incorrecta y luego la correcta: se sigue ofreciendo.
  - Restaurar una versión con un borrador pendiente: se conserva y se recupera bien.
  - "Publicar lo demás" y recargar dos veces: la promo incompleta se sigue ofreciendo y se recupera; lo demás quedó publicado.
  - Límites de la recuperación, probados en pantalla; el panel explica por qué en cada caso:
    - Un plato o una promo eliminados en lo publicado ya no reaparecen.
    - Un plato nuevo ya publicado con otro precio conserva el publicado ($2.000).

### BUG-024 · Ctrl+S no publica si el cursor está en el precio de la lista de platos
- **Pasos:** en computador, abrir Carta y un grupo, escribir un precio en la fila de un plato y pulsar Ctrl+S sin salir del campo.
- **Pasa / debería pasar:** no se publica ni aparece aviso; queda "1 cambio". Debería publicar, como en los demás campos (en el Descuento de una promo sí funciona). El botón Publicar funciona. Confirmado dos veces en la app por Beta (Chrome).
- **Causa raíz:** public/admin.html:2738. El `keydown` del precio llama a `e.stopPropagation()` con todas las teclas, y el atajo global escucha en `window` (3952), adonde el evento ya no llega. Tampoco se llama a `preventDefault()`, así que es probable que el navegador abra "Guardar página" (sin probar).
  - Mismo patrón, visto en el código y sin probar: agregar plato (2655), cambiar un nombre en la lista (3369) y el campo de nombre nuevo del árbol de la carta (3415).
  - Según quien reporta, es anterior a los cambios de Alpha: la línea es igual en HEAD.
- **Mejor solución:** en la línea 2738, detener solo las teclas sin Ctrl ni Cmd: `if (!e.ctrlKey && !e.metaKey) e.stopPropagation();`. El precio se guarda en cada tecla (1373), así que Ctrl+S ya publica el valor escrito.
  - Los otros tres campos no deben copiar este cambio sin más: su texto aún no está aplicado, y `save()` recarga los datos y redibuja, por lo que podría perderse. En 3369 hay que confirmar el nombre con `end(true)` antes de dejar pasar Ctrl+S. En 2655 y 3415 hay que decidir antes qué hacer con el texto a medio escribir.
- **Descartadas:**
  - Escuchar el atajo global en fase de captura: es una sola línea y cubre los cuatro campos, pero publicaría con un nombre a medio escribir y ese texto podría perderse.
  - Quitar `stopPropagation()` del precio: también arregla Ctrl+S, pero deja pasar todas las teclas a los demás atajos sin necesidad.
- **Riesgo y cómo probarlo:** riesgo bajo. Ctrl+Z en el campo sigue siendo el del texto (3217) y `rowKey` ignora los campos de precio (2711). Probar Ctrl+S en el precio de un plato, en el de una variante y sin cambios (no debe pasar nada); Ctrl+Z dentro del campo; y Enter en el precio de un plato recién agregado, que debe volver a "Agregar plato".
- **Misma causa que:** Ninguno
- **Confianza:** Alta en el precio y en agregar plato; Media en los otros dos campos, sin probar
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `trow` (2789), el campo de precio deja pasar las teclas con Ctrl o Cmd.
- **Prueba:** Chrome, en una instancia aislada.
  - Escribir 4800 y pulsar Ctrl+S sin salir del campo publica $4.800 con un solo envío.
  - También en las variantes: Con papas ($8.700) y Sin papas ($7.700).
  - Doble Ctrl+S envía una sola vez.
- **Límite conocido:** los otros tres campos siguen reteniendo todas las teclas:
  - Agregar plato (2706): comprobado en la app por Beta el 2026-12-21. Con un precio cambiado y el cursor en "Escribe un nombre y presiona Enter", Ctrl+S no publica ni avisa.
  - Cambiar un nombre en la lista (3458) y nombre nuevo en el árbol (3504): visto en el código, sin probar.

### BUG-025 · Con el panel abierto en dos pestañas, una borra o reemplaza el borrador de la otra
- **Pasos:** abrir el panel en dos pestañas. En la 2, dejar un cambio sin publicar. En la 1, cambiar y publicar algo, o solo cambiar un precio. Recargar la 2.
- **Pasa / debería pasar:** confirmado en la app por quien reporta (Chrome).
  - Si la 1 publicó, la 2 no ofrece nada al recargar y su cambio se pierde sin que el panel lo diga.
  - Si la 1 solo editó, la 2 ofrece el cambio de la 1 (Zumo Beta de $4.400 a $4.500) y no el suyo (Mojito a $5.999).
  - Debería conservarse el borrador de cada pestaña. Solo se pierde si la 2 se recarga o se cierra antes de publicar.
- **Causa raíz:** public/admin.html:1474. `draftKey()` depende solo del local, y localStorage es común a todas las pestañas.
  - `saveDraft()` (1475-1477) escribe en esa clave si hay cambios y la borra si no los hay, sin mirar de qué pestaña es. Por eso publicar (1618) borra el borrador ajeno y editar lo reemplaza.
  - Mismo error, visto en el código y sin probar: `clearDraft()` (1478), al descartar (1631) o restaurar una versión (1352); y la lista de borradores anteriores (`heldKey`, 3978), que `setHeld()` (4001-4004) reescribe entera con lo que recuerda cada pestaña.
  - Según quien reporta, es anterior a los arreglos en curso: HEAD ya usaba una sola clave por local.
- **Mejor solución:** una clave por borrador, en public/admin.html:
  1. Crear un identificador al azar en cada carga de la página y usarlo en `draftKey()`: `krallik-draft:<local>:<id>`. `saveDraft()` y `clearDraft()` tocan solo esa clave.
  2. `offerDraft()` busca todas las claves de borrador del local, salvo la propia, y las ofrece sin moverlas ni reescribirlas.
  3. `setHeld()` deja de guardar una lista común. Recuperar o descartar borra solo la clave de ese borrador, y al recuperar se guarda antes el nuevo.
  4. Lo que se estaba editando al recuperar otro borrador (4012) se guarda con una clave nueva.
  5. Leer también las dos claves actuales, para no perder los borradores ya guardados.
  - Límite: una pestaña nueva también ofrecerá el borrador de otra que siga abierta. Si se descarta ahí, la otra lo vuelve a guardar con su siguiente cambio.
- **Descartadas:**
  - Guardar el borrador en `sessionStorage`: separa las pestañas con poco código, pero se pierde al cerrarlas, y el panel promete que los cambios "quedan como borrador en este equipo" (1634 y 1636).
  - Conservar la clave común y no borrar ni pisar borradores ajenos: dos pestañas con cambios seguirían compitiendo por un solo lugar.
- **Riesgo y cómo probarlo:** riesgo medio, porque toca el arreglo de BUG-023 y hay que repetir sus pruebas. Cada borrador sin responder ocupa espacio, y `saveDraft()` no avisa si localStorage se llena. Probar:
  - Los dos casos de arriba.
  - Descartar y restaurar una versión en la 1 con un borrador en la 2.
  - Cerrar las dos pestañas con cambios y abrir una: se ofrecen ambos borradores.
  - Recuperar uno y recargar: el otro sigue, y el recuperado no sale dos veces.
  - Un borrador guardado con las claves actuales: se sigue ofreciendo.
  - Dos locales distintos: no se mezclan.
- **Misma causa que:** Ninguno. Se relaciona con BUG-023 (mismas funciones), pero no es una regresión: aquel era en una sola pestaña
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, cada carga del panel guarda su borrador en su propia clave. Reemplaza la clave aparte que usaba el arreglo de BUG-023.
  - `draftPre`, `newDraftId()` y `draftKey()` (1475-1477) forman la clave `krallik-draft:<local>:<id>`.
  - `offerDraft()` (4069) busca todas las claves del local y pasa los borradores del formato anterior al nuevo.
  - `setHeld()` (4041) ya no guarda una lista común, y `recoverDraft()` (4054) borra solo la clave del borrador recuperado.
- **Prueba:** Chrome, dos pestañas.
  - Publicar, descartar o restaurar una versión en una y recargar la otra: en los tres casos, la otra sigue ofreciendo su borrador.
  - Con cambios en ambas, cerrarlas y abrir una: ofrece los dos.
  - Tras publicar o descartar normalmente quedan 0 claves de borrador.
  - Recuperar un borrador y recargar: se vuelve a ofrecer.
  - Borradores guardados con el formato anterior (claves `krallik-draft:krallik` y `:old`): se ofrecieron 3 de 3.
  - Sin dato: dos locales distintos.
- **Límite conocido:** si se edita y se recarga varias veces sin responder al aviso, se suma un borrador por vez (5 tras 3 ciclos más, unos 82 KB cada uno). No hay limpieza automática. La barra mide 273 px con 5 borradores y tiene un tope de 342 px con desplazamiento.

### BUG-026 · La barra inferior de la promo ("Activa ahora · Ver") no se puede usar con teclado
- **Pasos:** con una promo activa, bajar en la carta hasta que aparezca la barra inferior y recorrer la página con Tab.
- **Pasa / debería pasar:** 193 cambios de foco con Tab dieron la vuelta a la página y la barra nunca recibió el foco. Con el mouse sí abre la promo. Debería enfocarse, anunciarse como botón y abrirse con Enter o Espacio. Confirmado en la app por quien reporta (Chrome).
- **Causa raíz:** public/index.html:306. La barra es un `div` sin `role` ni `tabindex`; su contenido (644) son solo textos, "Ver" incluido, y solo escucha `click` (647).
  - Relacionado: al cerrar una promo abierta desde la barra, `closePromo` (671-677) siempre busca la tarjeta de arriba, que está fuera de la vista. `openPromo` (653) guarda qué promo se abrió, pero no desde dónde.
  - Según quien reporta, es anterior a los arreglos en curso: HEAD ya lo tenía.
- **Mejor solución:** en public/index.html:
  1. Línea 306: usar `<button type="button" class="promo" id="promo" hidden>`. Da foco, Enter, Espacio y anuncio sin código extra, como las tarjetas (634). El `click` actual sirve igual.
  2. Línea 97: agregar `width:calc(100% - 24px)`. Un botón fijo no se estira solo con `left` y `right`, y la barra se encogería.
  3. Línea 99: agregar `visibility:hidden` a `.promo.off`, e incluir `visibility` en la transición de la línea 97. Hoy la barra oculta solo es transparente: como botón, recibiría el foco sin verse.
  4. Que `openPromo` recuerde si se abrió desde la barra y que `closePromo` le devuelva el foco si sigue visible. Si no, usar la tarjeta o la pestaña, como ahora.
- **Descartadas:**
  - Agregar `role="button"` y `tabindex="0"` al `div`: evita el ajuste de ancho, pero obliga a programar Enter y Espacio, y los pasos 3 y 4 siguen haciendo falta.
  - Convertir solo "Ver" en botón: se anunciaría "Ver", sin decir qué promo, y habría que evitar que el clic se cuente dos veces.
- **Riesgo y cómo probarlo:** riesgo bajo; lo más delicado es el aspecto de la barra y el foco, que toca el arreglo de BUG-015. Probar:
  - Tab y Mayús+Tab hasta la barra; abrir con Enter y con Espacio.
  - Arriba de todo, con la barra oculta, Tab no debe pasar por ella.
  - Cerrar con la ✕, el fondo, Escape y "Atrás": el foco vuelve a la barra y la página no se mueve.
  - Abrir desde una tarjeta: el foco vuelve a la tarjeta. Si la promo termina con el detalle abierto, va a la pestaña activa.
  - Ancho y aspecto iguales a los de ahora a 375 px y en computador, también con un título largo.
  - Límite: la barra va después de todos los platos en el orden de Tab. Las tarjetas de arriba siguen siendo el camino corto.
- **Misma causa que:** Ninguno. BUG-019 es el mismo tipo de error (un `div` con clic) en el panel, pero es otro código y se arregla aparte. No es una regresión de BUG-015
- **Gravedad:** Bajo, igual que la propuesta: las tarjetas de arriba sí son botones y abren el mismo detalle.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/index.html:
  - La barra es un `<button>` (306), con ancho calculado (97) y `visibility:hidden` cuando está oculta (99).
  - `openPromo` (658) recuerda si se abrió desde la barra y `closePromo` (677) le devuelve el foco.
- **Prueba:** Chrome.
  - Tab llega a la barra después del último plato, con anillo de foco visible. Abre con Enter, Espacio y mouse.
  - Al cerrar con la ✕, el fondo, Escape y "Atrás", el foco vuelve a la barra, la página no se mueve (422 px antes y después) y el historial queda limpio.
  - Oculta, la barra no recibe el foco.
  - Si la promo termina con el detalle abierto, el foco va a la pestaña activa. Abierta desde la tarjeta, vuelve a la tarjeta.
  - Aspecto correcto en escritorio y, en el navegador integrado, a 375 px: la barra mide 351 px de ancho y un título largo ocupa dos líneas, sin desborde.
- **No probado:** lector de pantalla y teléfono real.

### BUG-027 · El botón "Deshacer" de un aviso puede deshacer otra acción posterior
- **Pasos:** en computador, Carta, Tragos > Sin alcohol. Agotar "Mojito Sabores sin Alcohol" ("Hasta que yo lo reponga"). Antes de que se vaya el aviso con "Deshacer" (8 s), agregar un plato con Enter y pulsar "Deshacer" en ese aviso.
- **Pasa / debería pasar:** se quita el plato recién agregado, Mojito sigue agotado y sale "Deshecho: agregar un plato". El aviso de "Moviste…" también sigue visible después de arrastrar otro plato. Debería deshacer lo que el aviso nombra, o desaparecer cuando hay un paso más nuevo. Confirmado en la app por quien reporta (Chrome).
- **Causa raíz:** public/admin.html:3242. `pushUndo` agrega un paso sin ocultar el aviso anterior, y el botón de ese aviso llama a `undo` (3271), que siempre saca el último paso.
  - `noteStep` (3251) sí lo oculta, pero solo con los cambios que detecta; con los declarados sale antes (3247).
  - El botón se usa en 14 lugares: 3067 y otros 13.
  - El aviso anterior queda visible tras las acciones declaradas que no muestran uno propio: agregar un plato (2694), ordenar platos, grupos o secciones (2730, 3517 y 3523), reponer con el interruptor (3063) y crear un grupo o una sección (3519 y 3526).
  - Según quien reporta, es anterior a los arreglos en curso: HEAD ya lo tenía.
- **Mejor solución:** mover a `addStep` (3241) la línea que oculta el aviso con botón, hoy en `noteStep` (3251). Los dos caminos pasan por ahí. Las acciones con aviso propio llaman a `pushUndo` antes de `toastAct`, así que su aviso se muestra igual.
- **Descartadas:**
  - Que cada aviso deshaga su propio paso aunque haya otros encima: cada paso guarda una copia de toda la carta, así que también revertiría lo posterior.
  - Ocultar el aviso en cada acción sin aviso propio: son siete lugares y es fácil olvidar uno nuevo.
- **Riesgo y cómo probarlo:** riesgo bajo. El aviso puede durar menos de 8 s, pero Ctrl+Z sigue disponible. Probar:
  - Los pasos de arriba: el aviso desaparece al agregar el plato, y Ctrl+Z dos veces quita el plato y luego repone Mojito.
  - Lo mismo con ordenar, reponer con el interruptor y crear un grupo o una sección.
  - Dos acciones seguidas con aviso propio, como agotar y mover: queda visible el segundo y deshace lo que nombra.
  - Un cambio detectado, como escribir un precio: el aviso anterior se sigue ocultando.
- **Misma causa que:** Ninguno abierto. Se relaciona con BUG-012, que lo corrigió para los cambios detectados; no es una regresión
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `addStep` (3257) oculta el aviso con botón cada vez que se agrega un paso.
- **Prueba:** Chrome, en una instancia aislada.
  - Quitar un plato y, antes de 8 s, reordenar arrastrando o crear un grupo: el aviso desaparece.
  - Ctrl+Z dos veces deshace en orden y deja 0 cambios.

### BUG-028 · Al deshacer con platos marcados, siguen marcados pero desaparece la barra de acciones
- **Pasos:** en computador, Carta, Tragos > Sin alcohol. Marcar 2 platos, Precios, subir 10 %, Aplicar y pulsar "Deshacer" (o Ctrl+Z).
- **Pasa / debería pasar:** los precios vuelven bien y las 2 filas siguen marcadas, pero no está la barra "2 elegidos" (Mover, Precios, Agotar, Quitar) y la casilla de marcar todos queda vacía. Vuelve al marcar o desmarcar otra fila; no se pierden datos. La barra debería seguir visible con los 2 elegidos. Confirmado en la app por quien reporta (Chrome).
- **Causa raíz:** public/admin.html:2132. `render()` arma la pantalla nueva completa antes de ponerla en la página.
  - Al armarla, `drawTable` (4006) sí llama a `ctSyncSel` (2734), pero este busca la barra y las filas en la página (3075-3078) y encuentra las viejas. La barra nueva nace oculta (3092) y nadie la actualiza después.
  - Las filas se ven marcadas porque `trow` les pone la marca al crearlas (2766).
  - Visto en el código y sin probar: debería pasar con todo lo que usa `render()` con platos marcados, como rehacer, descartar (1636), publicar (1624) o salir de Carta y volver.
  - Según quien reporta, es anterior a los arreglos en curso: también ocurre en HEAD.
- **Mejor solución:** dos líneas en public/admin.html:
  1. En `render()`, llamar a `ctSyncSel()` justo después de `root.replaceChildren(...)` (2132). Cubre todos los casos. `ctSelItems` (3073) ya quita de la selección los platos que no existen, y sin barra en pantalla no hace nada más.
  2. En `setBase()` (1354), vaciar `S.sel` y `S.selLast`. Al publicar o restaurar, los platos se renumeran por posición (1395) y, si cambió el orden, la selección puede apuntar a otros platos. Con la barra visible, se podría actuar sobre el plato equivocado. Visto en el código, sin probar.
- **Descartadas:**
  - Llamar a `ctSyncSel()` solo en `restoreD` (3270): arregla deshacer y rehacer, pero no los demás casos.
  - Desmarcar las filas al deshacer: es coherente, pero obliga a marcar todo de nuevo para corregir un cambio en bloque.
- **Riesgo y cómo probarlo:** riesgo bajo. Tras publicar, los platos quedarán desmarcados. Probar:
  - Los pasos de arriba, con el botón, con Ctrl+Z y con Ctrl+Y: la barra sigue con "2 elegidos" y "marcar todos" queda a medias o completa, según corresponda.
  - Agregar un plato, marcarlo junto con otro y deshacer: la barra dice "1 elegido".
  - Marcar 2, ir a Inicio y volver a Carta; marcar 2, cambiar algo y descartar.
  - Ordenar platos, marcar 2 y publicar: no queda ninguno marcado ni la barra.
  - Celular y tablet: sin errores.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-21, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html:
  - `render` (2147) llama a `ctSyncSel` con la pantalla ya puesta.
  - `setBase` (1356) vacía la selección.
- **Prueba:** Chrome, en una instancia aislada.
  - Con 2 platos marcados, la barra sigue visible y coincide tras deshacer, rehacer y descartar.
  - Reordenar, marcar 2 y publicar: quedan 0 marcados y sin barra.
  - Deshacer un plato nuevo que estaba marcado quita también su marca.

### BUG-029 · Un precio con letras se ve escrito, pero se publica vacío
- **Pasos:** en computador, Carta, lista de platos. Escribir "7mil", "abc" o "4 mil" en el precio de un plato o variante. Salir del campo y Publicar, o pulsar Ctrl+S.
- **Pasa / debería pasar:** el campo muestra "$7mil" sin aviso, pero se guarda vacío. Se publica con "Guardado ✓" y la carta deja de mostrar ese precio (Renk perdió "Sin papas", $7.200; igual en Sigir). Debería avisar y mantener el precio anterior. Un campo vacío a propósito debe seguir permitido. Confirmado en la app por Beta (Chrome).
  - Atenuante: la lista de cambios dice "$9.990 → —" y Ctrl+Z lo recupera antes de publicar.
- **Causa raíz:** public/admin.html:1377. `priceInput` guarda en cada tecla lo que devuelve `parsePrice` (1362), que da `null` tanto para un campo vacío como para un texto que no entiende. `fmtInput` (1364) deja ese texto a la vista y nada lo corrige al salir.
  - `priceInput` también se usa en el editor del plato (2515, 2539 y 2564), en la lista (2787) y en las opciones del cuadro rojo (3896). Visto en el código, sin probar.
  - Mismo error en el precio de la lista en celular (2447), aunque ahí se lee "Sin precio" al salir. Sin probar.
  - También falla con coma: "7,200" se guarda vacío. Visto en el código, sin probar.
  - Según quien reporta, es anterior a los arreglos de Alpha: el código es igual en HEAD.
- **Mejor solución:** en `priceInput`, distinguir vacío de no válido:
  1. Recordar el precio que había al entrar al campo.
  2. Al escribir: vacío guarda `null`, un precio válido se guarda, y cualquier otro texto vuelve a poner el precio recordado. No basta con ignorar el texto no válido: con "7mil" quedaría guardado el 7 inicial. Así, Ctrl+S sin salir del campo tampoco publica vacío.
  3. Al salir: si el texto no es válido, mostrar el precio guardado y avisar, por ejemplo "Escribe el precio solo con números".
  4. En 2447, si el texto no es válido, volver a `orig` y avisar igual.
- **Descartadas:**
  - Corregir solo al salir del campo: Ctrl+S publica sin salir, así que seguiría saliendo vacío.
  - Borrar las letras mientras se escribe: "7mil" quedaría en $7 y se publicaría un precio equivocado.
  - Validar solo al publicar: el precio anterior ya se habría perdido del borrador.
- **Riesgo y cómo probarlo:** riesgo bajo; es una función compartida. Probar:
  - "7mil", "abc", "4 mil" y "7,200" en un plato y en una variante, saliendo del campo y con Ctrl+S: se conserva el precio anterior y no quedan cambios.
  - Vaciar el campo: se guarda sin precio. "8500", "$8.500" y "8.500" siguen funcionando.
  - Un plato nuevo sin precio con "abc": sigue sin precio y avisa.
  - El editor del plato, el cuadro rojo (que el aviso se vea sobre la ventana) y la lista en celular.
  - Ctrl+Z después de corregir un precio.
- **Misma causa que:** Ninguno. Se parece a BUG-009 (el campo muestra algo distinto de lo guardado), pero es otro código
- **Gravedad:** Medio, igual que la propuesta: se pierde un precio publicado, pero hay que escribirlo mal y se puede recuperar.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html:
  - `priceInput` (1394-1407): si el precio ya tenía valor, el texto no válido no lo reemplaza y se avisa. Si no tenía, y siempre en un plato nuevo y en el cuadro rojo, el texto queda escrito y marcado, con un mensaje junto al campo.
  - El texto no válido se guarda en el propio plato, precio u opción (`_bad`, 1387-1405; reemplaza a `badTxt`). `strip` (990) no lo envía al servidor e `iSig` (1465) lo cuenta como cambio.
  - `save` (1625-1628) no publica si algún plato tiene un precio marcado; `goBad` (1619) lleva al campo o abre la ficha.
  - Tarjeta de celular (2484-2505): mismo comportamiento.
  - `commitNew` (2644) no publica un plato nuevo mientras haya un precio no válido.
  - El cuadro rojo (3952 y 3974) tampoco guarda mientras haya uno.
- **Prueba:** instancia de prueba en el puerto 3100, con Chrome en computador y el navegador integrado a 375x812.
  - Plato nuevo con "7mil": doble y triple clic, Ctrl+S y Guardar 10 s después desde el campo Nombre dan 0 envíos; el texto y el mensaje siguen junto al campo.
  - Corregir a 7200 con doble clic: 1 solo envío. Vaciar a propósito: publica sin precio. Segundo precio "7,200": no publica. Cancelar: no queda nada.
  - Cuadro rojo (solo en computador): "7mil" con doble clic no guarda, 700 sí, y "consultar" se conserva.
  - Opción nueva y plato sin precio con "7mil": Guardar plato, doble clic, Ctrl+S, Publicar y repetir tras 10 s dan 0 envíos; siguen el texto, el borde rojo y el mensaje.
  - Con la ficha cerrada y otro cambio hecho, desde otra sección o con el buscador activo: Publicar abre la ficha en el campo; al corregir se publica todo en 1 envío.
  - Sin bloqueo fantasma tras Descartar, Ctrl+Z y Ctrl+Y, quitar la opción, eliminar el plato, y quitar el grupo con sus platos.
  - Lista y tarjeta: un precio vacío queda marcado; uno con valor vuelve al anterior.
  - Recargar y recuperar el borrador conserva la marca.
  - "+ Plato", cuadro rojo ("consultar" se conserva), promo incompleta a la vez y BUG-012 siguen bien.
- **Límite conocido:** ya no existe. Un precio nuevo con "7mil" en un plato existente ahora impide publicar hasta corregirlo o vaciarlo.
- **Pendientes menores, sin ID (el 1, corregido; el 2, a la espera de que el usuario decida):**
  1. **Corregido y probado por Beta el 2026-12-22.** Era una regresión leve de este cambio: tras el bloqueo, si en menos de 7 s se quitaba la opción o se eliminaba el plato y se publicaba, salía "Guardado ✓ (175 platos). No se publicó: corrige o vacía el precio marcado en rojo de «…»". Los datos se publicaban bien; el mensaje se contradecía.
     - Causa: `goBad` (1620) usa `warnPrice`, y `save` (1629) recogía ese aviso con `priceNote` y lo agregaba al éxito.
     - Arreglo aplicado: en public/admin.html:1629, `save` descarta la nota si empieza por "No se publicó".
     - Prueba (instancia 3100, Chrome): publicar con "9mil" se bloquea con su aviso. Con ese aviso aún visible, quitar la opción y publicar da solo "Guardado ✓ (179 platos)"; eliminar el plato y publicar da solo "Guardado ✓ (178 platos)".
     - El aviso útil se conserva: con "7mil" sobre $7.200 y otro precio cambiado, sale "Guardado ✓ (179 platos). «$7mil» no se guardó… Se mantiene $7.200."
  2. Límite del borrador: si después del borrador se publicó otra versión, al recuperarlo se pierde sin aviso el texto no válido del precio principal de un plato que ya existía; el de una opción sí se conserva. No se publica nada equivocado: el precio sigue vacío.
     - Causa: `mergeDraft` (4124) ignora las claves que empiezan con `_`.

### BUG-030 · Con el foco en la casilla de un plato, Escape saca del grupo y Ctrl+Z no hace nada
- **Pasos:** en computador, Carta, Tragos > Sin alcohol. Marcar un plato con clic y pulsar Escape. Aparte: hacer un cambio, marcar un plato y pulsar Ctrl+Z.
- **Pasa / debería pasar:** Escape pasa a la sección completa "Tragos", con el plato aún marcado y la barra visible. Ctrl+Z no deshace hasta hacer clic en otro lado. Escape debería quitar la selección y Ctrl+Z, deshacer. Confirmado en la app por Beta (Chrome).
- **Causa raíz:** public/admin.html:3303 y 3306. Los dos atajos se saltan todo `input` para no estorbar al escribir, y la casilla también es un `input`. Como nadie atiende ese Escape, lo toma el de Platos (3788-3796), que vuelve a la sección completa.
  - Relacionado: 3303 quita la selección sin llamar a `preventDefault()`, y el Escape de Platos solo se detiene con eso (3789). Con el foco fuera de la casilla, un solo Escape debería quitar la selección y además salir del grupo o cerrar el editor. Visto en el código, sin probar.
  - Según quien reporta, es anterior a los arreglos de Alpha: el código es igual en HEAD.
- **Mejor solución:** dos cambios en public/admin.html:
  1. En 3303 y 3306, usar `input:not([type=checkbox])` en lugar de `input`.
  2. En 3303, llamar a `e.preventDefault()` antes de `ctClearSel()`. Sin esto, Escape quitaría la selección, pero seguiría sacando del grupo.
- **Descartadas:**
  - Quitar el foco de la casilla al marcarla: corta el uso con teclado.
  - Atender Escape y Ctrl+Z en cada casilla: repite los atajos y hay que incluir también "Elegir todos".
- **Riesgo y cómo probarlo:** riesgo bajo. Probar:
  - Los dos casos de arriba, también con "Elegir todos" (2724) y con Ctrl+Y.
  - Primer Escape: quita la selección y sigue en el grupo. Segundo Escape: pasa a la sección, como ahora.
  - Con el editor abierto y platos marcados: el primer Escape solo quita la selección.
  - En un precio o en el buscador, Ctrl+Z sigue siendo el del texto y Escape hace lo de siempre.
- **Misma causa que:** Ninguno. No es una regresión de BUG-012 ni de BUG-028
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en "Causa raíz", en "Mejor solución" y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html:
  - Los atajos globales (3328 y 3331) ya no tratan las casillas como campos de texto: `input:not([type=checkbox])`.
  - El Escape que quita la selección (3328) llama a `preventDefault()`, y el de Platos (3814) se detiene.
- **Prueba:** Chrome, con teclado, en 127.0.0.1:3100. Sin errores JS.
  - Con el foco en la casilla y 4 platos marcados, Ctrl+Z deshizo un cambio de precios y Ctrl+Y lo rehízo.
  - El primer Escape quitó la selección y siguió en el grupo (#platos/tragos/c13); el segundo pasó a la sección. Igual con "Elegir todos".
  - Con el editor abierto, el primer Escape solo quita la selección y el segundo cierra el editor.
  - En el precio, en el buscador y con el aviso de Quitar abierto, los atajos siguen siendo los del campo o el aviso.

### BUG-031 · En "Editar sección", las letras de los días salen enormes
- **Pasos:** en computador, Carta, Promos > Ajustar sección.
- **Pasa / debería pasar:** las letras L M M J V S D miden 40 px y llenan o rebasan su círculo. Deberían medir 14 px, como en las promociones. Solo visual. Confirmado en la app por Beta (Chrome).
- **Causa raíz:** public/admin.html:1782. `daysRow` pone la clase `big` a los días, y ese nombre ya lo usan los títulos: `.big` (520) y `.mode-d .big` (570) les dan tipografía y tamaño de título.
  - Solo pasa aquí: 3817 es la única llamada que pide `big`. El cuadro es el mismo de "Nueva sección", así que también debería verse ahí (sin probar). En celular, 520 daría entre 28 y 34 px (sin probar).
  - Quien reporta midió círculos de 36 px; el código les da 44 px (219 y 222). No encontré de dónde sale la diferencia; no cambia la causa.
  - Según quien reporta, es anterior a los arreglos de Alpha: el código es igual en HEAD.
- **Mejor solución:** quitar `big` de `daysRow` (1779 y 1782) y de su llamada (3817), y borrar la regla `.d.big` (222). Esa regla da los mismos 44 px que `.d` (219), así que el círculo no cambia.
- **Descartadas:**
  - Agregar `font-size` a `.d.big`: tapa el tamaño, pero los días seguirían heredando la tipografía y el espaciado de los títulos.
  - Limitar `.big` a los títulos (`h1.big`): también sirve, pero toca reglas generales y deja una clase sin uso en los días.
- **Riesgo y cómo probarlo:** riesgo muy bajo. Abrir "Ajustar sección" y "Nueva sección" con horario, en computador y celular: letras de 14 px centradas, también con el día marcado. El título "Resumen" de Inicio (2231) debe seguir igual.
- **Misma causa que:** Ninguno
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `daysRow` (1791) ya no recibe ni pone la clase `big`, su llamada en el cuadro de sección (3842) ya no la pide y se eliminó la regla `.d.big`.
- **Prueba:** en 127.0.0.1:3100.
  - "Editar sección" en computador (Chrome): letras de 14 px, centradas, en círculos de 44x44 px. También bien con el día marcado.
  - "Editar sección" y "Nueva sección" en celular de 375x812 (navegador integrado): letras de 14 px y círculos de 44x44 px.
  - En computador, "+ Sección" abre un campo en el árbol, no este cuadro; por eso "Nueva sección" se probó solo en celular.
  - El selector de días de las promociones sigue igual: letras de 14 px y círculos de 44 px en computador y 43 px en celular.
  - El título "Resumen" de Inicio conserva su tamaño.

### BUG-032 · En "Cambiar precios" de varios platos, el botón Aplicar queda fuera de la pantalla
- **Pasos:** en computador (Chrome, ventana de 855 px de alto), Carta, Tragos > Sin alcohol. Marcar 3 platos, Precios y escribir 7,5. También con "Fijar el mismo precio" y $7.220.
- **Pasa / debería pasar:** al aparecer la vista previa, la ventana crece hacia abajo: va de y = 456 a 915 px y Aplicar queda entre 858 y 902 px, fuera de la pantalla. La rueda no la mueve. Aplicar y Cancelar deberían verse siempre. Confirmado en la app por Beta.
  - Se puede aplicar con Enter en el campo. Borrar el valor vuelve a mostrar el botón, pero desactivado (3175), así que no sirve para aplicar.
- **Causa raíz:** public/admin.html:3355-3358. `ctOpenPop` mide la ventana una sola vez, al abrirla, y fija su `top`. En ese momento la vista previa está vacía. `draw()` (3173-3184) la llena después, `.pp-list` (840) crece hasta 190 px y nadie vuelve a ubicar la ventana.
  - La barra de acciones está siempre abajo (817), así que la ventana se abre justo encima y queda poco lugar para crecer. Por eso debería pasar con otras alturas de pantalla, desde 2 o 3 platos. Calculado, sin probar.
  - Los otros usos de `ctOpenPop` no tienen este problema: los menús no cambian, el selector (3368) se dibuja antes de medirse y al buscar solo se achica, y el de fecha (3079) solo suma una línea de error.
  - Según quien reporta, es anterior a los arreglos de Alpha: `ctOpenPop` es igual en HEAD.
- **Mejor solución:** en `.pp-list` (840), cambiar `max-height:190px` por `height:min(190px,22vh)`. La ventana se mide ya con su tamaño final, se ubica bien al abrir y los campos no se mueven al escribir. Con más platos, la lista se desplaza por dentro, como ahora.
  - Costo: antes de escribir se ve un espacio vacío donde irá la vista previa. Si molesta, mover ahí el texto "Escribe el valor para ver cómo quedan.".
- **Descartadas:**
  - Fijar la ventana por abajo (`bottom`) en `ctOpenPop`: crecería hacia arriba, pero afecta a todos los menús. En el selector, el buscador se movería al filtrar, y en celular chocaría con el `bottom` de la línea 847.
  - Volver a ubicar la ventana en cada `draw()`: también sirve, pero el campo saltaría mientras se escribe y hay que separar el cálculo de posición.
- **Riesgo y cómo probarlo:** riesgo muy bajo; `.pp-list` solo se usa en esta ventana. Probar:
  - 1, 3 y más de 6 platos, y platos con variantes, con los cinco tipos de cambio: Aplicar y Cancelar visibles y aplicables con el mouse.
  - Ventanas de 855, 720 y 600 px de alto, y en tablet.
  - Un valor que pase del precio máximo: el aviso puede ocupar dos líneas y los botones deben seguir visibles.
- **Misma causa que:** Ninguno
- **Gravedad:** sube de Bajo a Medio. El botón principal queda inaccesible con el mouse en un uso normal, y nada indica que Enter también aplica. No es Alto porque hay alternativa y no se pierden datos.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html:
  - `.pp-list` (842 y 3181) tiene un alto fijo según la cantidad de platos, con tope de 190 px y 22vh. Así, con pocos platos queda menos espacio vacío que con la solución propuesta.
  - El pie con los botones (845) queda fijo abajo de la ventana (`position:sticky`).
- **Prueba:** en una instancia de prueba en el puerto 3100, con clics reales. Aplicar quedó visible en todos los casos:
  - Chrome, 855 px de alto, con 1, 3 y 7 platos: entre 712 y 756 px.
  - Navegador integrado, 480 px de alto: 1 plato (356-400), 3 platos (360-404) y 7 platos (365-408). Aplicado con clic en los tres.
  - Con 7 platos: 457-501 en 600 px de alto y 964-1005 en 1100 px.
  - "Sumar un monto" con 99999999 (1100 px de alto): sale el mensaje de máximo y Aplicar queda desactivado, dentro de la pantalla.
  - Mover, Agotar y el menú "···" se ven bien.
  - Sin datos de prueba: 720 px de alto, tablet, platos con variantes y los demás tipos de cambio.

### BUG-033 · Al salir de un grupo con Escape, el árbol de la carta sigue marcando ese grupo
- **Pasos:** en computador, Carta, Tragos > Sin alcohol y pulsar Escape.
- **Pasa / debería pasar:** la tabla, el título y la dirección (#platos/tragos/) pasan a la sección Tragos, pero en el árbol "Sin alcohol" sigue en rojo, también segundos después. Debería quedar marcada la sección Tragos. Confirmado dos veces en la app por Beta (Chrome).
  - Según Beta, un clic en Tragos lo corrige. Por el código, ese clic solo pliega la sección (3544) y esconde la marca; al desplegarla debería seguir ahí. Sin probar.
- **Causa raíz:** public/admin.html:3821. Escape llama a `selectCat` (3610), que es de la lista de grupos anterior: en 3615 actualiza esa lista con `paintSubSel`, pero no el árbol actual. Los clics en el árbol usan `ctSelect` (3503), que sí lo marca con `ctMarkTree` (3508).
  - Es el único lugar afectado: las otras llamadas a `selectCat` (3621 y 3656) están en funciones de la lista anterior que ya nadie usa.
  - Según quien reporta, es anterior a los arreglos de Alpha: `selectCat` es igual en HEAD.
- **Mejor solución:** en 3821, cambiar `selectCat('', { focus: true })` por `ctSelect(S.g, '')`. Hace lo mismo que `selectCat` y además marca el árbol, igual que un clic. No se pierde el foco: `focusOpt` busca un elemento que ya no existe en la pantalla.
- **Descartadas:**
  - Llamar a `ctMarkTree()` dentro de `selectCat`: también sirve, pero mantiene dos caminos para lo mismo. Además, si la sección estaba plegada, la despliega sin recordarlo en `S.exp`.
  - Llamar a `ctDrawTree()` en `selectCat`, la función señalada en el reporte: rehace todo el árbol para cambiar una marca.
- **Riesgo y cómo probarlo:** riesgo bajo. Diferencias: la tabla hará la misma animación que con un clic, y la sección se desplegará si estaba plegada. Probar:
  - Los pasos de arriba: Tragos en rojo y "Sin alcohol" sin marca. Luego, clic en otro grupo y Escape otra vez.
  - Plegar Tragos con un grupo abierto y pulsar Escape.
  - Con platos marcados o el editor abierto: el primer Escape sigue quitando solo eso (BUG-030).
  - Un grupo de "Sin sección".
- **Misma causa que:** Ninguno. No es una regresión de BUG-030, que toca el mismo Escape
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado por Beta en la app. Cambio de Alpha, aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html (3835), Escape en Platos llama a `ctSelect(S.g, '')`, la misma función que los clics del árbol.
- **Prueba:** en una instancia de prueba en el puerto 3100, Chrome, con teclado real.
  - Desde Tragos > Sin alcohol con un plato marcado: el primer Escape solo quita la selección (BUG-030 sigue bien). El segundo pasa a la sección: el árbol marca Tragos y "Sin alcohol" queda sin marca.
  - Con la sección Tragos plegada: Escape pasa a la sección, la despliega y la marca.
  - Sin datos de prueba: con el editor abierto y con un grupo de "Sin sección".

### BUG-034 · Si el login falla, la guía rápida aparece encima del acceso y tapa el mensaje de error
- **Pasos:**
  1. Usar un navegador sin `krGuide` en localStorage (origen nuevo o que nunca cerró la guía).
  2. Abrir /krallik/admin sin sesión.
  3. Antes de 2 minutos, escribir una clave errónea y pulsar Entrar. También pasa con la clave correcta mientras dura el bloqueo por 5 intentos (429).
- **Pasa / debería pasar:**
  - Pasa: el panel se dibuja antes de confirmar la clave. Al fallar se vuelve al acceso, pero a los 700 ms se abre encima la guía "Empieza en 5 pasos" (4 en celular), con un velo casi negro que tapa "Contraseña incorrecta." o "Demasiados intentos". El dueño cree que no puede entrar. "Mostrarme" abre el recorrido sobre el acceso y cambia el hash. "Saltar la guía" guarda `krGuide=1`, y ya no aparece al entrar de verdad.
  - Debería: la guía solo aparece con la clave confirmada. Con una clave errónea se ve el acceso con su mensaje.
  - Reproducido en la app por quien reporta (copia en 127.0.0.1:3100), en computador y celular.
- **Causa raíz:** public/admin.html:4224. `enterApp()` programa `showGuide` sin saber si la clave es válida, y ese temporizador nunca se cancela.
  - public/admin.html:1711-1718: la entrada inmediata llama a `enterApp()` antes de `api('login')`, y el `catch` vacía el panel pero no quita `#guide`.
  - public/admin.html:3276-3281: `showGuide` no comprueba la sesión.
  - El otro camino a `enterApp()`, `start()` (4226-4231), sí llega con la sesión confirmada. Es el único temporizador de la guía.
  - Según quien reporta, viene de la entrada inmediata (commit 16ac8b9) y no de los cambios de hoy.
- **Mejor solución:** sacar de `enterApp()` la línea 4224 a una función aparte y llamarla en dos lugares de public/admin.html: en `start()`, después de `enterApp(m)`, y en la entrada inmediata, después de que `api('login')` responda bien (tras la línea 1719). Corrige la causa, conserva la entrada inmediata y toca pocas líneas.
- **Descartadas:**
  - En el `catch`, cancelar el temporizador y quitar `#guide`: también es corto, pero la guía seguiría apareciendo antes de confirmar la clave si la respuesta tarda más de 700 ms, y podría quedar guardado `krGuide=1` o abierto un recorrido.
  - Quitar la entrada inmediata (líneas 1709-1725): elimina la causa, pero el acceso se vuelve más lento y es un cambio mayor de comportamiento.
- **Riesgo y cómo probarlo:** riesgo bajo; ninguna otra función depende de que `enterApp()` abra la guía. Quien ya la saltó por este error no la verá sola, pero tiene el botón "Ver la guía". Probar sin `krGuide`, en computador y celular:
  - Clave errónea y bloqueo 429: se ve el mensaje y no aparece la guía, tampoco segundos después.
  - Clave correcta por la entrada inmediata: la guía aparece una vez.
  - Clave correcta tras 2 minutos, y recarga con sesión abierta: la guía aparece.
  - Con `krGuide=1`: no aparece en ningún caso.
  - Respuesta lenta del login: no aparece antes de la confirmación.
- **Misma causa que:** Ninguno. BUG-023 (arreglado) anotó otro efecto de dibujar el panel antes de confirmar la clave, sobre el borrador; no es una regresión
- **Gravedad:** Alto, igual que la de Beta. No se pierden datos, pero el dueño no ve por qué no entra.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, la programación de `showGuide` salió de `enterApp()` a `firstGuide()` (4226). Se llama solo en `start()`, tras `enterApp(m)` (4232), y en la entrada inmediata, tras un `api('login')` correcto (1719).
- **Prueba:** en la app, con una copia en 127.0.0.1:3100, en computador y celular.
  - Clave errónea, antes y después de 2 minutos, y con bloqueo 429: se ve el acceso con su aviso y sin guía.
  - Clave correcta, por las dos vías: la guía se abre una vez. "Saltar", la X y Escape la cierran.
  - Recarga con sesión: la guía aparece sin `krGuide` y no aparece con `krGuide`.
  - Sin errores de JavaScript.

### BUG-035 · El alta rápida de un plato toma el número final del nombre como precio
- **Pasos:**
  1. En el admin, ir a Carta > Tragos > Destilados.
  2. En "Escribe un nombre y presiona Enter", escribir "Chivas Regal 12" y presionar Enter.
  3. Repetir con "Coca Cola 350".
- **Pasa / debería pasar:**
  - Pasa: se crean "Chivas Regal" a $12 y "Coca Cola" a $350, sin ningún aviso. Si se publica, la carta los muestra así.
  - Debería: conservar el nombre completo, sin precio, cuando el número no lleva $ y puede ser parte del nombre (ml, años), o al menos avisar y ofrecer deshacer.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:2763. En `ctQuickAdd`, la expresión `^(.*\S)\s+\$?(\d[\d.]*)$` deja el $ como opcional: cualquier número final, separado por un espacio, se corta del nombre y pasa a ser el precio. `readPrice` (1374) solo comprueba que sea un número dentro del máximo. El aviso de la línea 2768 solo sale cuando no se tomó ningún precio.
- **Mejor solución:** en la línea 2763, aceptar como precio solo un número con $ o con punto de miles, por ejemplo `^(.*\S)\s+(\$\s?\d[\d.]*|\d{1,3}(?:\.\d{3})+)$`, pasando ese grupo a `readPrice` y `parsePrice`, que ya admiten el $. En los demás casos el nombre queda completo, sin precio, y el cursor va a la casilla de precio como hoy (2769). Sigue la regla del propio archivo: "No se adivina" (1373).
  - Complemento en las mismas líneas: si queda al final un número de 1000 o más sin $ ni punto, avisar con `warnPrice` que quedó en el nombre y que el precio se escribe con $.
  - Indicar el $ en el texto de ayuda del campo, porque hoy el atajo no se explica en ningún lado.
- **Descartadas:**
  - Tomar sin $ solo los números de 1000 o más: conserva mejor el atajo, pero un año ("Reserva 2018") seguiría quedando como precio.
  - Mantener la regla y avisar con un botón "Deshacer": no corrige la causa; si no se ve el aviso, el precio equivocado se publica.
- **Riesgo y cómo probarlo:** riesgo bajo; el cambio solo afecta al alta rápida. Quien escribía "Pisco sour 5000" tendrá que poner $5000 o 5.000. Probar:
  - "Chivas Regal 12", "Coca Cola 350" y "Reserva 2018": nombre completo, sin precio y cursor en el precio.
  - "Pisco sour $5000", "Pisco sour $ 5000" y "Pisco sour 5.000": nombre "Pisco sour", precio $5.000.
  - "Pisco sour 5000": queda en el nombre y sale el aviso.
  - "Pisco sour 7mil" y "Pisco sour 7,200": sigue el aviso de hoy (2764).
- **Misma causa que:** Ninguno
- **Gravedad:** Medio, igual que la propuesta. Puede publicar un precio muy bajo y un nombre cortado; se ve en la lista y se corrige a mano.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `ctQuickAdd` (2769-2785) solo toma como precio un número con $ o con punto de miles, con `^(.*[^\s$])\s+(\$\s?\d[\d.]*|\d{1,3}(?:\.\d{3})+)$` (2775). Si queda al final un número de 1000 o más sin $ ni punto, avisa que quedó en el nombre (2777 y 2782). El texto de ayuda del campo dice "(precio con $)" (2770).
- **Prueba:** en una copia en 127.0.0.1:3100, manejando la interfaz real con JavaScript (eventos y clics programáticos). Se reprodujo antes de cambiar nada; datos restaurados al final y sin errores de JavaScript en consola (solo 401 previos al login).
  - Antes: "Chivas Regal 12" quedaba "Chivas Regal" a $12, "Coca Cola 350" a $350, "Reserva 2018" a $2018, y "$ 5000" dejaba "Pisco sour $".
  - "Chivas Regal 12", "Coca Cola 350" y "Reserva 2018": nombre completo, sin precio y cursor en el precio. "Reserva 2018" muestra además el aviso, como marca la regla.
  - "$5000", "$ 5000", "5.000", "$ 5.000" y "$5.000": "Pisco sour" a $5.000.
  - "5000" sin $: queda en el nombre, con aviso. "7mil" y "7,200": siguen con su aviso.

### BUG-036 · Un plato con el nombre borrado se publica con "Guardado ✓" y desaparece de la carta pública
- **Pasos:**
  1. En el admin, ir a Carta > Tragos > Destilados.
  2. Abrir "Gin + Redbull" y borrar el campo Nombre.
  3. Pulsar "Guardar plato".
- **Pasa / debería pasar:**
  - Pasa: sale "Guardado ✓ (179 platos)". El panel lo lista como "(sin nombre)" y Disponible, pero la carta pública no lo muestra.
  - Debería: no publicarlo sin nombre y avisar "El nombre es obligatorio", como al crear un plato, o conservar el anterior.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** el nombre solo se valida al crear el plato.
  - public/admin.html:2608: el campo Nombre de `editorFields` guarda en `it.n` cualquier valor, también vacío.
  - public/admin.html:1624-1652: `save()` revisa precios y promos, pero no nombres. Solo `commitNew` (2641) lo exige.
  - store.js:128: `clean()` acepta el nombre vacío. public/index.html:349 oculta los platos sin nombre.
  - Visto en el código, sin probar: también quedaría vacío un nombre escrito solo entre `<` y `>`, porque el servidor quita las etiquetas (store.js:61).
  - El cambio de nombre desde la lista no tiene este error: ignora el vacío (public/admin.html:3517).
- **Mejor solución:** en public/admin.html, revisar en `save()`, junto a la revisión de precios (1627), los platos nuevos o con el nombre cambiado. Si alguno queda vacío tras limpiarlo como el servidor, no publicar, avisar "El nombre es obligatorio" e ir a su campo Nombre, como hace `goBad` con los precios. En celular, comprobarlo en "Guardar plato" antes de `go(back)` (2666-2668). Cubre "Guardar plato", Publicar y Ctrl+S.
- **Descartadas:**
  - Restaurar el nombre anterior al salir del campo: Ctrl+S publica sin salir de él y habría que cubrirlo aparte. Además, cambia lo escrito por el dueño.
  - Rechazar solo en el servidor: protege la API, pero el panel no llevaría al plato, y un nombre vacío ya publicado bloquearía todos los guardados.
- **Riesgo y cómo probarlo:** riesgo bajo. Un plato sin nombre bloqueará la publicación de los demás cambios hasta completarlo, eliminarlo o descartar. Probar:
  - Nombre vacío, con solo espacios y "<x>", con "Guardar plato", Publicar y Ctrl+S: avisa y no envía.
  - Corregir el nombre y guardar: publica una sola vez.
  - Con la ficha cerrada o desde otra sección: Publicar abre el plato.
  - Computador, tablet y celular. Crear un plato nuevo sigue igual.
  - Los platos que ya quedaron publicados sin nombre no se reparan solos: hay que escribirles el nombre.
- **Misma causa que:** Ninguno. Se parece a BUG-003 (publicar sin validar lo que la carta oculta), pero es otro código
- **Gravedad:** Medio, igual que la propuesta. El plato deja de verse, pero sigue en el panel y se recupera escribiendo el nombre.
- **Confianza:** Alta
- **Estado:** Arreglado (reabierto y vuelto a arreglar el 2026-12-22, ver "Reapareció" y "Segundo arreglo"). Las líneas citadas en los puntos anteriores a "Reapareció" son las de antes del primer arreglo.
- **Reapareció:** 2026-12-22. Ya no publica sin nombre, pero en celular falta el aviso que pedía el arreglo.
  - **Pasos:** admin a 375x812 > Carta, abrir un plato > Editar, borrar el Nombre y pulsar "Guardar plato".
  - **Pasa / debería pasar:** no publica y el foco va al nombre, pero no se ve ningún mensaje: "El nombre es obligatorio." queda al final del formulario (y=1128 con pantalla de 812) y no hay toast. Debería verse el aviso. Confirmado en la app por quien reporta (navegador integrado). Según quien reporta, "Guardar" de la barra inferior sí muestra el toast (lo estaba comprobando).
  - **Por qué falló el arreglo:** public/admin.html:2677 escribe el motivo solo en `err`, que en celular va después de todos los campos (2669), y no llama a `goName`, que sí muestra el toast. La prueba comprobó que no se enviara nada, no que el aviso se viera.
  - **Mismo error:** public/admin.html:2650 (`commitNew`, plato nuevo), y 2651 con "Elige un grupo.". Visto en el código, sin probar; es anterior al arreglo.
  - **Mejor solución:** en 2677, `if (noName(it)) { goName(it); return; }`, igual que la barra inferior. En `commitNew`, agregar `toast()` con el mismo texto de `err` en 2650 y 2651; `goName` no sirve ahí porque habla de "eliminar el plato".
  - **Descartadas:** mover `err` junto al campo Nombre, porque toca `editorFields`, que comparten celular, tablet y computador; desplazar la pantalla hasta `err`, porque aleja el campo que hay que corregir.
  - **Riesgo y cómo probarlo:** riesgo muy bajo. A 375 px, nombre vacío en un plato existente y en uno nuevo: se ve el toast, el foco queda en el nombre y no se envía nada. Comprobar en tablet y computador que el plato nuevo sigue igual, ahora con toast.
  - **Gravedad:** Bajo, igual que la propuesta. Baja de Medio porque ya no se publica nada incorrecto; solo falta el aviso.
  - **Confianza:** Alta en el plato existente; Media en el plato nuevo, sin probar.
- **Arreglo aplicado:** en public/admin.html, `noName` y `goName` (1624-1631) detectan un plato nuevo o con el nombre cambiado que queda vacío tras limpiarlo como el servidor, avisan y llevan al campo Nombre. Se revisa en `save()` (1635) y en "Guardar plato" de `editorFields` en celular (2677). Los que ya estaban publicados sin nombre no bloquean.
- **Prueba:** en una copia en 127.0.0.1:3100, manejando la interfaz real con JavaScript (eventos y clics programáticos), en 1440, 768 y 375 px. Se reprodujo antes de cambiar nada; datos restaurados al final y sin errores de JavaScript en consola (solo 401 previos al login).
  - Antes: "Guardado ✓ (179 platos)" con un plato sin nombre en el servidor.
  - Nombre vacío, con espacios y "<x>": con "Guardar plato" no se envía ningún PUT.
  - Nombre vacío: tampoco se envía con Publicar, Ctrl+S, con la ficha cerrada ni desde Inicio.
  - Al corregir el nombre publica una sola vez.
  - Un plato que ya estaba publicado sin nombre no bloquea la publicación.
- **Segundo arreglo (2026-12-22, sin commit):** en public/admin.html:2677, "Guardar plato" de `editorM` llama a `goName(it)`: aviso flotante "No se publicó: el nombre es obligatorio..." y lleva al campo Nombre.
- **Prueba del segundo arreglo:** informada por quien reporta, a 375x812 en 127.0.0.1:3100.
  - Reproducido antes del cambio con clics reales.
  - Desde arriba, con clics reales: el aviso se ve sobre la barra inferior y el cursor queda en Nombre.
  - Desde abajo del todo, con clic por JavaScript: la ficha sube al campo (top 117 px).
  - El servidor no recibió ningún plato sin nombre. Al reescribir el nombre, sale sin cambios pendientes.
- **Pendiente, sin arreglar y sin registro propio:** al agregar un plato en celular con el nombre vacío, "El nombre es obligatorio." también queda fuera de la pantalla (y=975 con alto 812). Es el flujo `commitNew` (public/admin.html:2650), que no se tocó; la mejor solución es agregar `toast()` con el mismo texto. No está cubierto por BUG-042 ni BUG-043. El mensaje "Elige un grupo." (2651) usa el mismo recurso, sin probar. Registrado después como BUG-051.

### BUG-037 · En la ficha del plato, reponer y volver a apagar "Disponible" conserva el plazo de agotado anterior
- **Pasos:**
  1. En el admin, ir a Carta > Tragos > Destilados y apagar "Gin + Redbull" desde la lista con "4 horas".
  2. Abrir su ficha, encender "Disponible" y volver a apagarlo.
- **Pasa / debería pasar:**
  - Pasa: queda `off=1` con el `until` anterior (faltan 4 h). La ficha no muestra el plazo ni lo pregunta y dice "Si lo apagas, el cliente no lo ve". La lista sigue en "Agotado hasta hoy 13:18". Al cumplirse la hora, el plato vuelve solo.
  - Debería: al encender, borrar el plazo; al apagar, quedar sin plazo o preguntar hasta cuándo.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:2619. El interruptor de `editorFields` solo cambia `it.off` y nunca borra `it.until`. `ctSetOn` (3136) y `applyOff` (3113), que usan los demás interruptores, sí lo hacen. store.js:132 publica el plazo mientras el plato esté apagado y la hora sea futura.
  - Además, `syncRows` (2718-2733) no actualiza el texto `.offtag` de la fila, que conserva el plazo viejo o sigue oculto.
  - Visto en el código, sin probar: si el plazo vence con el panel abierto, la ficha muestra el interruptor apagado (usa `it.off`) y la lista lo muestra encendido (usa `offNow`). Al encenderlo y apagarlo en la ficha queda el plazo vencido, así que el plato sigue disponible.
- **Mejor solución:** en public/admin.html:2619, borrar `it.until` al cambiar el interruptor, en ambos sentidos: al apagar queda "hasta que lo repongas". En `syncRows`, poner en `.offtag` lo mismo que `trow` (2841): `offText(it)` si `offNow(it)`, y ocultarlo si no.
  - Complemento: iniciar el interruptor de la ficha con `!offNow(it)`, como los de las listas.
- **Descartadas:**
  - Usar `ctSetOn` y `ctSetOff` en la ficha, para preguntar hasta cuándo: es más uniforme con las listas, pero esas funciones crean pasos de deshacer y marcan cambios también en un plato nuevo, todavía sin agregar, y hay que manejar la cancelación. Más cambio y más riesgo.
  - Borrar el plazo solo al encender: arregla estos pasos, pero un plato con plazo vencido o heredado puede volver a apagarse con él.
- **Riesgo y cómo probarlo:** riesgo bajo. Desde la ficha no se puede elegir un plazo (hoy tampoco); para eso está el interruptor de la lista. Probar:
  - Repetir los pasos: queda apagado sin plazo y la lista dice "Agotado hasta que lo repongas".
  - Encender desde la ficha: desaparece el texto de la lista.
  - Guardar y recargar: sigue sin plazo.
  - Apagar desde la lista con "4 horas" y editar solo el nombre en la ficha: el plazo se conserva.
  - Computador, tablet, celular y plato nuevo.
- **Misma causa que:** Ninguno
- **Gravedad:** Medio, igual que la propuesta. El plato vuelve a ofrecerse sin estar disponible, pero solo tras esta secuencia en la ficha.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, el interruptor de `editorFields` (2628) se inicia con `!offNow(it)` y borra `it.until` al cambiarlo. `syncRows` (2735-2736) actualiza el texto `.offtag` de la fila, y `syncEditor` (2877-2878) usa `offNow` en el interruptor y en la etiqueta.
- **Prueba:** en una copia en 127.0.0.1:3100, manejando la interfaz real con JavaScript (eventos y clics programáticos); el interruptor también en 375 y 768 px. Se reprodujo antes de cambiar nada; datos restaurados al final y sin errores de JavaScript en consola (solo 401 previos al login).
  - Antes: al reponer y volver a apagar en la ficha quedaba el plazo de 4 h.
  - Después: queda sin plazo y la lista dice "Agotado hasta que lo repongas"; el texto se oculta al encender y el cambio persiste tras guardar.
  - Editar solo el nombre conserva el plazo. Plazo vencido y plato nuevo, bien.
- **Pendiente menor (resuelto el 2026-12-22):** la lista de tablet (`.li`) usaba `it.off` y no `offNow` si un plazo vencía con el panel abierto. Ahora `drawLi` y `syncRows` (~2744-2766) usan `offNow`. Probado a 768 px: con el plazo vencido se ve disponible y un agotado real se sigue viendo agotado. No se registró como bug aparte.
- **Visto sin arreglar:** el buscador de Inicio (~2317) pinta la fila con `it.off` y no `offNow`. Registrado después como BUG-043.

### BUG-038 · Al quitar un grupo con la ficha de uno de sus platos abierta, la ficha sigue mostrando el plato borrado
- **Pasos:**
  1. En el admin, ir a Carta > Extras > Menú niños y abrir la ficha de "Menú 1".
  2. En el árbol, ⋯ del grupo > Quitar… > "Quitar el grupo y sus platos".
  3. Escribir otro nombre en la ficha.
- **Pasa / debería pasar:**
  - Pasa: la ficha sigue abierta ("Editando Menú 1") con Quitar y Guardar plato. El plato ya no está en `D.items`, lo escrito no cuenta (solo figura "Grupo eliminado") y "Guardar plato" publica el borrado del grupo.
  - Debería: cerrarse la ficha, como al quitar el plato.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:3466. `finish`, dentro de `ctRemoveCat`, llama a `ctRefreshAll` (3429), que redibuja árbol, título y tabla, pero no la ficha. Tampoco limpia `S.selK`. La ficha queda atada al objeto que `removeCat` (1454) ya sacó de `D.items`. `ctRemoveItem` (3460) sí limpia `S.selK` y llama a `renderAside`.
  - Mismo origen al elegir mover los platos a otro grupo (3470), visto en el código y sin probar: el plato sigue, pero el campo "Grupo" de la ficha conserva el grupo quitado. Si se elige otro y luego se vuelve al quitado, el plato quedaría en un grupo que no existe.
  - También con un plato nuevo a medio escribir en el grupo quitado (sin probar).
  - Los demás borrados de platos sí actualizan o cierran la ficha: 2633, 3191, 3460 y el cuadro de grupo (4005).
- **Mejor solución:** en `finish` (3466), que usan las dos opciones, agregar `if (S.selK && !D.items.some(i => i._k === S.selK)) S.selK = '';` y luego `renderAside();`. Cierra la ficha del plato borrado y actualiza el campo "Grupo" del plato movido.
  - Para el plato nuevo: si su grupo ya no existe, darle en `S.nw.c` un grupo válido antes de redibujar. Si no, el campo mostraría un grupo y al guardar pediría "Elige un grupo".
- **Descartadas:**
  - Cerrar la ficha con `closeEditor()` antes de quitar, como el cuadro de grupo (4005): la cerraría aunque el plato abierto sea de otro grupo, y en un plato nuevo pediría confirmación.
  - Llamar a `renderAside` dentro de `ctRefreshAll`: la usan muchas acciones y redibujaría la ficha sin necesidad.
  - Que "Guardar plato" compruebe si el plato aún existe: la ficha seguiría mostrando un plato borrado y lo escrito se perdería igual.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar:
  - Los pasos de arriba: la ficha se cierra. Con "Deshacer" vuelven el grupo y sus platos.
  - Mover los platos a otro grupo con la ficha abierta: la ficha sigue y muestra el grupo nuevo.
  - Quitar un grupo distinto al del plato abierto: la ficha sigue con sus datos.
  - Plato nuevo a medio escribir: se conserva lo escrito.
  - Computador y tablet.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, de las dos propuestas. El borrado lo pidió el dueño, solo se pierde lo escrito después en ese plato, y el aviso ofrece "Deshacer".
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, el `finish` de `ctRemoveCat` (~3480-3487) limpia `S.selK` si el plato ya no existe, da un grupo válido a `S.nw` si su grupo era el quitado y llama a `renderAside`. En `#nuevo` no cambia la dirección, porque sin eso se cerraba la ficha del plato nuevo.
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript (clics y eventos simulados). Se reprodujo antes de cambiar; sin errores en consola.
  - Quitar el grupo con sus platos cierra la ficha y "Deshacer" los devuelve.
  - Al mover los platos, la ficha muestra el grupo nuevo.
  - Quitar otro grupo no la afecta.
  - Un plato nuevo conserva lo escrito.
  - Probado en escritorio y tablet.

### BUG-039 · Arrastrar una sección debajo de "Sin sección" no la mueve y deja un paso de deshacer vacío
- **Pasos:**
  1. En el admin, ir a Carta y quitar la sección "Tablas" (aparece "Sin sección" al final del árbol).
  2. Arrastrar con ⋮⋮ la sección "Promos" hasta debajo de "Sin sección" y soltar.
- **Pasa / debería pasar:**
  - Pasa: "Promos" vuelve a su lugar y queda un paso "ordenar secciones" sin cambios. Ctrl+Z dice "Deshecho: ordenar secciones" y no hace nada. Además se vacía rehacer.
  - Debería: quedar como última sección real, sin paso vacío.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:3617. El nodo "Sin sección" (`pseudo`, 1430) es hijo de la lista ordenable, así que `sortable` puede entregar como destino `D.groups.length`. `moveGroup` (1446) lo rechaza, pero `pushUndo` ya se ejecutó, y `addStep` (3318) además vacía `S.redo`.
  - Por el código, también ocurre con Alt + flecha abajo en la última sección real (1799-1801). Sin probar en la app.
  - La barra de pestañas y "Todas" no se ven afectadas: excluyen "Sin sección" porque no tiene asa (3785, 3829).
  - public/admin.html:3611 (ordenar grupos) crea el paso de la misma forma, pero la lista solo contiene los grupos de la sección y `moveCat` no puede rechazar el destino. No se encontró cómo reproducirlo ahí.
- **Mejor solución:** en 3617, antes de `pushUndo`, limitar el destino con `t = Math.min(t, D.groups.length - 1)` y salir si `f === t`. Deja la sección como última real y cubre arrastre y teclado en una línea.
- **Descartadas:**
  - Llamar a `pushUndo` solo si `moveGroup` devuelve true: el paso debe guardar la carta antes de moverla, y la sección seguiría sin moverse.
  - Que `moveGroup` limite el destino: el paso vacío quedaría cuando la sección ya es la última, y cambia la función para la barra y "Todas".
  - Sacar "Sin sección" de la lista ordenable: obliga a cambiar la estructura del árbol y sus estilos.
- **Riesgo y cómo probarlo:** riesgo bajo, solo afecta al orden de secciones en el árbol. Probar:
  - Los pasos de arriba: "Promos" queda última, antes de "Sin sección", y Ctrl+Z la devuelve.
  - Con la última sección real, arrastrarla debajo de "Sin sección" y usar Alt + flecha abajo: no se crea ningún paso y rehacer se conserva.
  - Ordenar entre secciones reales, con y sin "Sin sección".
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la propuesta. No se pierden datos de la carta.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html (~3638), el destino se limita a la última sección real y no se crea paso si no hay movimiento.
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript (clics y eventos simulados). Se reprodujo antes de cambiar; sin errores en consola.
  - Arrastre simulado de "Promos" bajo "Sin sección": queda última y deshacer la devuelve.
  - Con la última sección, arrastrarla o usar Alt + flecha abajo no crea paso ni vacía rehacer.

### BUG-040 · Agotar, Reponer o Mover en bloque no actualiza la ficha abierta
- **Pasos:**
  1. En el admin, ir a Carta > Tragos > Sin alcohol y abrir la ficha de "Piña Colada sin Alcohol".
  2. Marcar su casilla en la lista.
  3. En la barra inferior, Agotar > "4 horas".
- **Pasa / debería pasar:**
  - Pasa: la lista muestra "Agotado hasta hoy 13:22" con el interruptor apagado, pero la ficha mantiene "Disponible" encendido. Pulsarlo ahí lo "apaga" otra vez.
  - Debería: la ficha refleja que está agotado.
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
  - Visto en el código, sin probar: con Reponer en bloque la ficha sigue apagada, y con Mover en bloque el campo "Grupo" conserva el grupo anterior.
- **Causa raíz:** public/admin.html:3180 (`ctBulkOff`), 3185 (`ctBulkOn`) y 3173 (`ctBulkMove`). Cambian los platos y redibujan la lista (y el árbol al mover), pero no la ficha. Las acciones equivalentes de un solo plato sí lo hacen: `redraw` (2850) llama a `syncEditor` y `ctMoveItem` (3432) a `renderAside`. En bloque, `ctPriceDialog` (3223) también actualiza la ficha.
- **Mejor solución:** en las tres funciones, después de redibujar, actualizar la ficha solo si su plato está entre los elegidos:
  - `ctBulkOff` y `ctBulkOn`: `const open = its.find(i => i._k === S.selK); if (open) syncEditor(open);`.
  - `ctBulkMove`: `if (its.some(i => i._k === S.selK)) renderAside();`, igual que `ctMoveItem`. `syncEditor` no actualiza el campo "Grupo".
- **Descartadas:**
  - Llamar a `syncEditor` o `renderAside` dentro de `drawTable` o `ctRefreshAll`: las usan muchas acciones, incluso mientras se escribe, y el cambio tendría más alcance.
  - Llamar a `renderAside` en las tres: funciona, pero reconstruye la ficha al agotar o reponer, cuando basta con sincronizar el interruptor.
- **Riesgo y cómo probarlo:** riesgo bajo, solo redibuja la ficha. Probar:
  - Los pasos de arriba: la ficha queda apagada (en tablet, también la etiqueta "Agotado").
  - Reponer en bloque: la ficha vuelve a encendido.
  - Mover en bloque a otro grupo: el campo "Grupo" muestra el nuevo.
  - Con la ficha de un plato no marcado, repetir las tres acciones: no cambia.
- **Nota de texto, misma barra:** public/admin.html:3178 arma "1 plato agotados: ¿hasta cuándo?". Con `plural(its.length, 'plato agotado', 'platos agotados') + ': ¿hasta cuándo?'` queda bien en singular y plural.
- **Misma causa que:** Ninguno. Relacionado con BUG-037 (mismo interruptor de la ficha, por el plazo) y BUG-038 (la ficha tampoco se actualiza al quitar un grupo), que se arreglan en otras funciones
- **Gravedad:** Bajo, igual que la propuesta. La lista muestra el estado correcto y pulsar el interruptor desactualizado no cambia el plazo.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `ctBulkMove`, `ctBulkOff` y `ctBulkOn` (~3188-3200) actualizan la ficha si su plato está entre los elegidos. El título quedó "1 plato agotado: ¿hasta cuándo?".
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript (clics y eventos simulados). Se reprodujo antes de cambiar; sin errores en consola.
  - Agotar, reponer y mover en bloque actualizan la ficha.
  - Con un plato no marcado, la ficha no cambia.

### BUG-041 · Con un solo cambio, el aviso de descartar dice "Se perderán 1 cambio"
- **Pasos:**
  1. Entrar al admin en celular (375 px).
  2. Cambiar un precio.
  3. Pulsar "Descartar" en la barra inferior.
- **Pasa / debería pasar:**
  - Pasa: "Se perderán 1 cambio que no has guardado."
  - Debería: "Se perderá 1 cambio que no has guardado."
  - Confirmado en la app por quien reporta (navegador integrado, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:1673 (`discard`). `plural()` (línea 1077) concuerda el número con el sustantivo, pero el verbo "Se perderán" está fijo en plural.
- **Mejor solución:** en esa línea, cambiar `'Se perderán '` por `(S.changes === 1 ? 'Se perderá ' : 'Se perderán ')`. El resto de la frase sirve para ambos casos.
- **Descartadas:**
  - Escribir las dos frases completas dentro de `plural()`: la función antepone el número, así que no sirve para el verbo que va antes.
  - Redactar sin verbo concordado ("Cambios sin guardar que se perderán: 1"): suena peor y cambia un texto que en plural está bien.
- **Riesgo y cómo probarlo:** riesgo muy bajo, solo cambia el texto. Probar "Descartar" con 1 cambio y con 2.
- **Otros casos de concordancia:** el de "1 plato agotados" (línea 3178) está en BUG-040. Vistos en el código y sin probar: el aviso al quitar un grupo con un solo plato diría "y sus 1 platos" (línea 3467), y al moverlo, "moviste 1 platos" (línea 3470).
- **Misma causa que:** BUG-042 y BUG-049 (texto fijo en plural)
- **Gravedad:** Bajo, igual que la propuesta. Es solo de redacción.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `discard` (~1682) dice "Se perderá 1 cambio" o "Se perderán 2 cambios". También se corrigieron los avisos al quitar un grupo: "y su plato" y "moviste 1 plato".
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript (clics y eventos simulados). Se reprodujo antes de cambiar; probado con 1 y con 2; sin errores en consola.
- **Visto sin arreglar:** con 1 plato, el selector al quitar un grupo aún dice "¿Qué hacemos con ellos?" y "Quitar el grupo y sus platos". Registrado después como BUG-042.

### BUG-042 · Al quitar un grupo con 1 plato, el selector habla en plural
- **Pasos:**
  1. En el admin (computador), ir a Carta y crear un grupo con 1 plato.
  2. Menú ⋯ del grupo > Quitar….
- **Pasa / debería pasar:**
  - Pasa: "«Grupo Uno» tiene 1 plato. ¿Qué hacemos con ellos?" y la opción "Quitar el grupo y sus platos".
  - Debería: "¿Qué hacemos con él?" y "Quitar el grupo y su plato".
  - Confirmado en la app por quien reporta (Chrome, 127.0.0.1:3100).
- **Causa raíz:** public/admin.html:3491 (`ctRemoveCat`). `plural()` (línea 1077) concuerda "1 plato", pero "¿Qué hacemos con ellos?" y "Quitar el grupo y sus platos" están fijos en plural.
- **Mejor solución:** en esa línea, según `its.length === 1`, usar "con él" o "con ellos" y "y su plato" o "y sus platos". Es el mismo criterio que ya usa el aviso posterior (línea 3487).
- **Descartadas:**
  - Redactar sin número ("¿Qué hacemos con su contenido?" y "Quitar el grupo y su contenido"): una sola frase, pero menos clara y cambia un texto que en plural está bien.
  - Crear una función de concordancia para estas frases: sobra para un solo lugar.
- **Riesgo y cómo probarlo:** riesgo muy bajo, solo cambia el texto. Probar Quitar… con un grupo de 1 plato y con uno de 2. Un grupo vacío se quita sin abrir el selector.
- **Otros casos, vistos en el código y sin probar:** "Duplicar con sus platos" (línea 3518) y el aviso "Duplicaste el grupo «…» con sus platos" (línea 3471) también van fijos en plural.
- **Misma causa que:** BUG-041 y BUG-049 (texto fijo en plural). Es un resto que quedó anotado en la ficha de BUG-041, no una regresión
- **Gravedad:** Bajo, igual que la propuesta. Es solo de redacción.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `ctRemoveCat` (~3491) pregunta "¿Qué hacemos con él?" y ofrece "Quitar el grupo y su plato" cuando el grupo tiene 1 plato; con 2 o más sigue el plural de siempre. "Duplicar con sus platos" y su aviso no se tocaron.
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript. Se reprodujo antes de cambiar; probado con 1 y con 2 platos.

### BUG-043 · El buscador de Inicio muestra tachado un plato cuyo plazo de agotado ya venció
- **Pasos:**
  1. Con el panel abierto, tener un plato agotado con plazo y dejar que venza.
  2. Buscarlo en Resumen (Inicio en celular).
- **Pasa / debería pasar:**
  - Pasa: la fila sale con la clase `off` (nombre tachado y gris), con el interruptor encendido y "Agotados ahora" en 0.
  - Debería: verse disponible.
  - Comprobado en la app por quien reporta. El vencimiento se simuló poniendo `it.until` un minuto atrás con JavaScript; no se esperó el plazo real.
- **Causa raíz:** public/admin.html:2308. La clase inicial de la fila usa `it.off`, que sigue en 1 después de vencer el plazo. El interruptor (2311), la función `sync` (2305) y el contador usan `offNow` (3115). Al recargar no ocurre, porque la carga limpia los plazos vencidos (1423).
  - Mismo uso en `pvGroups` (2102), que filtra con `!i.off`: la vista previa ocultaría el plato ya disponible. Visto en el código, sin probar.
- **Mejor solución:** en public/admin.html, usar `offNow(it)` en 2308 y `!offNow(i)` en 2102. Son dos líneas y siguen el criterio del resto del panel.
- **Descartadas:**
  - Limpiar los plazos vencidos con un temporizador, como al cargar: cambia datos en memoria y obliga a redibujar, más alcance para un detalle visual.
  - Corregir solo 2308: la vista previa seguiría ocultando el plato.
- **Riesgo y cómo probarlo:** riesgo muy bajo. Con un plazo vencido, buscar el plato (sin tachar) y revisar que sale en la vista previa. Un agotado vigente o sin plazo debe seguir tachado y fuera de la vista previa.
- **Misma causa que:** Ninguno. Es un resto anotado en la ficha de BUG-037, no una regresión
- **Gravedad:** Bajo, igual que la propuesta. Es visual y se corrige al recargar.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit ni publicado en el servidor. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `pvGroups` (~2102) y el buscador de Inicio (~2308) usan `offNow`.
- **Prueba:** copia en 127.0.0.1:3100, manejando la interfaz con JavaScript. Se reprodujo antes de cambiar. Con el plazo vencido (simulado poniendo `until` un minuto atrás) la fila sale sin tachar y el plato entra en la vista previa; los agotados vigentes y sin plazo siguen tachados y fuera de ella.

### BUG-044 · El panel abierto sigue mostrando agotado un plato cuyo plazo ya venció
- **Pasos:**
  1. Entrar al admin en computador, ir a Carta > Promos y marcar 2 platos.
  2. Agotar > "Elegir fecha y hora…" con 2 minutos de adelanto, y Publicar.
  3. Esperar a que pase la hora sin tocar nada.
- **Pasa / debería pasar:**
  - Pasa: a las 10:29:30 (plazo 10:29) las filas siguen tachadas, con el interruptor apagado y el texto "Agotado hasta hoy 10:29". La carta pública ya los muestra disponibles.
  - Debería: verse disponibles sin recargar.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:3115. `offNow` es correcta, pero solo se evalúa al dibujar y nada redibuja al vencer el plazo. El único `setInterval` del panel (4284) actualiza el texto de "último cambio". La limpieza de plazos vencidos (1423) ocurre solo al cargar la carta. La carta pública sí se refresca sola (public/index.html:728 y 748).
- **Otros lugares con el mismo error:** visto en el código, sin probar. Todo lo que usa `offNow` queda igual hasta el siguiente redibujado:
  - Lista de computador y tablet, ficha del plato y botón "Reponer" de la barra de elegidos.
  - Tarjetas de Carta en celular y su pantalla de edición.
  - Inicio: contador y lista "Agotados ahora", y resultados del buscador.
  - Vista previa de la carta.
- **Mejor solución:** en public/admin.html, un temporizador (cada 15 s, y también al volver a la pestaña con `visibilitychange`) que busque platos con `off` y `until` vencido que aún no haya repintado. Si hay alguno, repintar solo lo visible, sin modificar `it.off` ni `it.until`:
  - Lista y ficha: `syncRows(it)` y `syncEditor(it)`; además `ctSyncSel()` y `renderPreview()`. `paintPrice` (1392) no pisa el campo que tiene el foco.
  - `syncEditor` solo actúa si el plato es `S.selK`, que en celular no se fija al abrir `#editar`: ahí actualizar `#edOn` según el plato de la dirección.
  - Carta en celular: `drawDishes()`, dejándolo para la vuelta siguiente si hay un precio en edición (`.p-edit`) o un arrastre (`.dragging`).
  - Inicio: `drawAgot` y `drawRes` son locales de `scrHome`; hay que dejarlas accesibles (por ejemplo, en `S`) para llamarlas desde el temporizador. Así no se pierde lo escrito en el buscador.
- **Descartadas:**
  - Llamar a `render({ keep: true })` al vencer: son pocas líneas, pero reconstruye la pantalla, borra lo escrito en el buscador de Inicio, vuelve a pedir las estadísticas y puede interrumpir una edición.
  - Poner `off = 0` y borrar `until` con el temporizador, como en 1423: cambia los datos frente a lo publicado (`iSig`, 1464) y puede marcar cambios sin guardar que nadie hizo. Tampoco redibuja por sí solo.
- **Riesgo y cómo probarlo:** riesgo bajo a medio, porque repinta mientras alguien puede estar usando el panel. Probar con un plazo de 2 minutos:
  - Lista, ficha, Inicio, vista previa y celular pasan a disponible sin recargar.
  - No aparece "cambios sin guardar".
  - Con un precio a medio escribir o texto en el buscador de Inicio, no se pierde nada.
  - Los agotados vigentes y sin plazo siguen igual.
- **Misma causa que:** Ninguno. No es repetición ni regresión de BUG-043 (ahí el buscador usaba `it.off` al construir la fila) ni de BUG-037 (interruptor de la ficha).
- **Gravedad:** Bajo, igual que la propuesta. La carta que ve el cliente es correcta y al recargar el panel se corrige.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `paintExpired()` corre cada 15 s y en `visibilitychange` (final del script) y repinta lo que muestra disponibilidad, sin tocar `it.off` ni `it.until`. `scrHome` deja su redibujado en `S.homeRedraw`.
- **Prueba:** copia en 127.0.0.1:3100, con JavaScript sobre la interfaz, sin errores de consola.
  - Lista y ficha con el temporizador real.
  - Buscador de Inicio sin perder lo escrito.
  - Ficha y tarjetas en celular.
  - Un agotado vigente no cambia y no se marcan cambios.
- **No probado:** que el repintado se aplace con un precio a medio escribir o durante un arrastre.

### BUG-045 · "Fijar el mismo precio" redondea a $50 por defecto y cambia el precio escrito
- **Pasos:**
  1. En el admin (computador), ir a Carta y marcar 3 platos.
  2. Precios > "Fijar el mismo precio" > escribir 4990.
- **Pasa / debería pasar:**
  - Pasa: la vista previa muestra $4.500 → $5.000 y al aplicar quedan en $5.000.
  - Debería: quedar en $4.990. El redondeo tiene sentido en porcentajes.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:3215, el selector de redondeo parte en '50' para todos los tipos de cambio, y `calc` (3221) lo aplica también a 'set'.
  - Mismo error en "Sumar un monto" y "Restar un monto" ($4.500 + 490 da $5.000 en vez de $4.990). Visto en el código, sin probar.
  - No se encontraron otros lugares: `ctPriceDialog` es el único cambio de precios en bloque.
- **Mejor solución:** en public/admin.html, redondear solo en los porcentajes: en `calc`, `const r = isPct() ? +rnd.value : 0;`, y en `draw`, `rnd.hidden = !isPct();`. Así el precio fijado o el monto escrito se respetan y no se muestra una opción sin efecto.
- **Descartadas:**
  - Cambiar a "Sin redondear" al elegir un tipo que no es porcentaje: pisa la elección del usuario, hay que restaurarla al volver y permite redondear el precio escrito.
  - Partir en "Sin redondear" para todos: deja precios poco limpios en los porcentajes.
  - Quitar el redondeo solo en 'set': sumar y restar montos seguirían alterando lo escrito.
- **Riesgo y cómo probarlo:** riesgo bajo; solo afecta a esta ventana. Sumar o restar ya no permitirá redondear. Probar 4990 al fijar, 490 al sumar y restar, un porcentaje con cada redondeo, cambiar de tipo y volver, y platos con variantes.
- **Misma causa que:** Ninguno. BUG-032 es la misma ventana, pero otro error
- **Gravedad:** Medio, igual que la propuesta. Puede publicar un precio distinto al escrito; la vista previa lo muestra antes de aplicar.
- **Confianza:** Alta
- **Arreglado (2026-12-22):** en `ctPriceDialog` (public/admin.html:3224-3226) el redondeo solo aplica a porcentajes y el selector se oculta en los demás tipos. Probado en una copia en 127.0.0.1:3100, con JavaScript sobre la interfaz: fijar 4990 queda en $4.990; sumar y restar 490 dan el monto exacto; el porcentaje con cada redondeo; cambiar de tipo y volver.

### BUG-046 · En "Cambiar precios", las flechas sobre un selector mueven el foco a los botones en vez de cambiar la opción
- **Pasos:**
  1. En el admin (computador), ir a Carta y marcar platos.
  2. Precios > escribir 5 > Shift+Tab (foco en "Tipo de cambio") > flecha abajo.
- **Pasa / debería pasar:**
  - Pasa: la opción no cambia y el foco salta a "Cancelar"; con otra flecha, a "Aplicar", y un Enter aplicaría el cambio.
  - Debería: las flechas cambian la opción del selector.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:3387-3393, `ctPopKey` escucha en `document` en fase de captura y, con ArrowUp o ArrowDown, anula la acción normal y mueve el foco entre los botones, sin mirar qué elemento tiene el foco.
  - Visto en el código, sin probar: pasa igual en "Redondeo", en el campo "Valor" y en el `datetime-local` de "Elegir fecha y hora" (3133), donde las flechas deberían cambiar el día o la hora.
- **Mejor solución:** dentro del `if` de las flechas en `ctPopKey`, antes de buscar los botones: `if (e.target.matches && e.target.matches('select,input:not([type=search])')) return;`. Cubre los tres casos y conserva las flechas en los menús y en el buscador de destinos (3432).
- **Descartadas:**
  - Exceptuar solo `select`: deja el fallo en la fecha y hora.
  - Manejar las flechas solo si el foco ya está en un botón: rompe bajar del buscador a la lista con la flecha.
  - Activarlas solo en las ventanas de menú y selector de destino: más cambios para el mismo resultado.
- **Riesgo y cómo probarlo:** riesgo bajo; en "Valor" las flechas dejan de saltar a los botones (se llega con Tab). Probar flechas en ambos selectores, en "Valor" y en fecha y hora; en los menús y en "Mover a" (desde el buscador y entre opciones); Escape sigue cerrando.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la propuesta. Solo afecta al teclado y aplicar exige un Enter más, con "Deshacer" disponible.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `ctPopKey` deja pasar las flechas en selectores y en campos que no son de búsqueda.
- **Prueba:** copia en 127.0.0.1:3100, con JavaScript sobre la interfaz, sin errores de consola. Las flechas ya no se anulan y el buscador de destinos sigue igual.
- **No probado:** con una tecla real.

### BUG-047 · Sin conexión o con el servidor caído, el panel avisa "Failed to fetch"
- **Pasos:**
  1. En el admin, ir a Carta y cambiar un precio.
  2. Con el servidor inaccesible (simulado haciendo que `fetch` rechace con TypeError, como Chrome), pulsar Publicar.
- **Pasa / debería pasar:**
  - Pasa: aviso "No se pudo guardar: Failed to fetch", que desaparece a los pocos segundos. El cambio queda como borrador.
  - Debería: "No se pudo guardar: sin conexión con el servidor. Tus cambios siguen en este equipo."
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:1047-1057, `api()` y `fetchMenu()` no capturan el rechazo de `fetch`; `save()` (1677) muestra `e.message` tal cual.
  - Visto en el código, sin probar: igual en las fotos (`uploadBlob`, 1098; avisos en 1122 y 1148), el respaldo (1292), la restauración (1312) y los demás avisos que muestran `e.message` de `api()`, incluido el del acceso (1720, 1734). `uploadModel` (1180) ya lo trata bien.
- **Mejor solución:** una función común que llame a `fetch` y convierta el rechazo en un error "Sin conexión con el servidor." con `status: 0`, como `uploadModel`, usada en `api`, `fetchMenu`, `uploadBlob`, respaldo y restauración. En `save()`, con `status` 0, mostrar el texto esperado y dar más tiempo al aviso.
- **Descartadas:**
  - Cambiar solo el `catch` de `save()`: las fotos, el acceso y las demás acciones seguirían en inglés.
  - Comprobar `navigator.onLine`: no detecta un servidor caído con la red activa.
- **Riesgo y cómo probarlo:** riesgo bajo; los que miran `status` 401 no cambian. Si la publicación llega a guardarse y falla la relectura (1665), el aviso no debe decir "No se pudo guardar": distinguir ese caso. Probar Publicar, subir foto, respaldo y acceso con `fetch` rechazando, y luego con conexión. Un servidor intermedio que responda 502 o 503 seguirá mostrando "Error 502" o "Error 503".
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la propuesta. No se pierden datos; el problema es el texto del aviso.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, la función `net()` se usa en `api`, `fetchMenu`, `uploadBlob`, respaldo y restauración. `save()` tiene un mensaje propio sin conexión y, si falla la relectura, avisa "Se publicó, pero no se pudo volver a leer la carta". `uploadModel` (3D) no se tocó.
- **Prueba:** copia en 127.0.0.1:3100, con `fetch` simulado, sin errores de consola.
- **No probado:** respaldo, restauración y acceso.

### BUG-048 · En el cuadro rojo del grupo, una opción con precio y sin nombre se descarta sin aviso
- **Pasos:**
  1. En el admin, ir a Carta, menú del grupo > Ajustes del grupo > + Agregar opción.
  2. Dejar el nombre vacío y escribir precio 500.
  3. (a) Sin otros cambios, pulsar Escape. (b) Escribir además una descripción y pulsar Guardar.
- **Pasa / debería pasar:**
  - Pasa: (a) "Guardar" queda desactivado y Escape cierra sin avisar. (b) Sale "Grupo guardado" y la opción desaparece (`c.ex = []`).
  - Debería: avisar y pedir el nombre.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:3981 (`csState`) y 4016 (submit de `csForm`) descartan toda fila sin nombre, aunque tenga precio. Por eso no cuenta como cambio ni se conserva. `exOf` (store.js:60) también filtra por nombre.
- **Mejor solución:** en `csState`, incluir las filas con nombre o precio. En el submit, si una fila tiene precio y no nombre, no guardar, escribir en `#csWarn` "Escribe el nombre de la opción." y enfocar ese campo. Las filas totalmente vacías se siguen descartando.
- **Descartadas:**
  - Guardar la opción sin nombre: `exOf` la borra al publicar y habría que mostrar en la carta una opción sin texto.
  - Cambiar solo `csState`: avisaría al cerrar, pero Guardar seguiría descartando la opción.
- **Riesgo y cómo probarlo:** riesgo bajo; `csState` y el submit solo se usan en esta ventana. Probar (a) y (b), una fila totalmente vacía (se descarta sin aviso), completar el nombre y guardar, y quitar la fila con ✕.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la propuesta. Se pierde poco texto y se puede volver a escribir.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `csState` cuenta las filas con precio y, al guardar una sin nombre, sale "Escribe el nombre de la opción." y se enfoca el campo.
- **Prueba:** copia en 127.0.0.1:3100, con JavaScript sobre la interfaz, sin errores de consola. Probados los casos (a), (b) y la fila vacía.

### BUG-049 · Con 1 plato, duplicar el grupo y quitarlo desde "Ajustes del grupo" usan plural
- **Pasos:**
  1. En el admin, ir a Carta, en un grupo con 1 plato.
  2. Abrir el menú del grupo y elegir "Duplicar con sus platos".
  3. En "Ajustes del grupo", pulsar Quitar.
- **Pasa / debería pasar:**
  - Pasa: la opción dice "Duplicar con sus platos", el aviso "Duplicaste el grupo «Grupo Uno» con sus platos" y la confirmación "También se quitarán sus 1 plato."
  - Debería: "con su plato" y "También se quitará su plato."
  - Confirmado en la app por quien reporta.
- **Causa raíz:** texto fijo en plural en public/admin.html:3518 (`ctCatMenu`) y 3471 (`ctDupCat`). En 4024 (`csDel`) solo concuerda "plato"; "quitarán sus 1" queda fijo.
  - No se encontraron otros casos en la búsqueda de estas frases en public/admin.html.
- **Mejor solución:** en esas tres líneas, según `itemsOf(c.id).length === 1`, usar "con su plato"; en 4024, `n === 1 ? 'También se quitará su plato.' : 'También se quitarán sus ' + n + ' platos.'`. Mismo criterio que BUG-042; el texto para 0 platos no cambia.
- **Descartadas:**
  - Redactar sin número ("Duplicar con su contenido"): menos claro y cambia textos que en plural están bien.
  - Crear una función de concordancia: sobra para tres frases distintas.
- **Riesgo y cómo probarlo:** riesgo muy bajo, solo texto. Probar menú, aviso y Quitar con 1 y con 2 platos, y Quitar con un grupo vacío.
- **Misma causa que:** BUG-041 y BUG-042 (texto fijo en plural, ya arreglados en otros lugares). Una sola corrección en las tres líneas cierra lo pendiente.
- **Gravedad:** Bajo, igual que la propuesta. Es solo de redacción.
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, los tres textos van en singular cuando el grupo tiene 1 plato.
- **Prueba:** copia en 127.0.0.1:3100, con JavaScript sobre la interfaz, sin errores de consola. Probado con 0, 1 y 2 platos.

### BUG-050 · La ficha del plato ya no tiene dónde subir, ajustar ni quitar el modelo 3D
- **Pasos:** en el admin (computador), ir a Carta, abrir un plato y bajar hasta el final de la ficha.
- **Pasa / debería pasar:**
  - Pasa: hay foto, nombre, precios, disponible, veggie, descripción, notas y grupo; nada de modelo 3D.
  - Debería: estar la tarjeta "Mi modelo 3D". La carta pública (public/index.html:804) y el servidor siguen soportando .glb.
  - Confirmado en la app por quien reporta (computador). En celular y tablet, visto en el código: usan la misma `editorFields`.
- **A confirmar con el dueño:** quitarla puede haber sido una decisión del rediseño.
- **Causa raíz:** public/admin.html:1190. `modelField()` no tiene ninguna llamada y `editorFields` (2613-2639) no la incluye. Es la única interfaz que usa `uploadModel` y `model-rescale`.
  - Según quien reporta, existía antes del commit 2a9d218 (en 2a9d218~1 se llamaba en la línea 1643). El historial no se comprobó en este análisis.
- **Mejor solución:** si no fue a propósito, en `editorFields` agregar al final, tras "Grupo", un bloque con el título "Mi modelo 3D" y `modelField(it, touch).el`. La tarjeta no trae título propio. Cubre computador, tablet y celular, y el plato nuevo ya conserva `glb` y `md` (`commitNew`, 2653).
- **Descartadas:**
  - Ponerla solo en la ficha de computador (`editorPanel`): deja sin ella al celular.
  - Rehacer la tarjeta para el diseño nuevo: más cambio, y la función actual sigue en el código.
- **Riesgo y cómo probarlo:** riesgo bajo. Revisar el aspecto de la tarjeta con el diseño actual. Probar subir un .glb, ver la vista previa, "Aplicar medida" y "Quitar modelo", en un plato existente y en uno nuevo; publicar y ver el modelo en la carta. Computador, tablet y celular.
- **Misma causa que:** Ninguno
- **Gravedad:** Medio, igual que la propuesta. El dueño no puede gestionar los modelos desde la ficha; la carta sigue mostrando los ya publicados.
- **Confianza:** Alta en que falta la llamada; Baja en si fue a propósito.
- **Descartado (2026-12-22):** no es un bug, a pedido del usuario: "la opción de 3d no quiero que este disponible". Reemplaza lo anotado en "Debería", "A confirmar con el dueño" y "Mejor solución".
  - La tarjeta no se volvió a poner: se agregó en el árbol de trabajo y se quitó antes de cualquier commit. No se borró código 3D.
  - Historial: la llamada a `modelField` desapareció en el commit 2a9d218 (rediseño), cuyo mensaje no menciona quitarla; al día siguiente, 5befede actualizó el README con "sin 3D".
  - Sigue visible: la carta pública muestra la etiqueta "3D", "Realidad aumentada" y el botón "Ver en tu mesa" solo en platos que ya tengan un .glb publicado (el seed no trae ninguno). En el panel, el texto de respaldo "Menú, fotos y modelos 3D en un archivo" (public/admin.html, cerca de la línea 1322).

### BUG-051 · En celular, al guardar un plato nuevo sin nombre el aviso queda fuera de la pantalla
- **Pasos:** panel en celular (375x812), Carta > + Plato > pulsar "Guardar plato" sin nombre.
- **Pasa / debería pasar:**
  - Pasa: solo se enfoca "Nombre"; "El nombre es obligatorio." queda en y=1119 con pantalla de 812. No se publica nada.
  - Debería: verse el aviso junto al campo Nombre.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:2650. `commitNew` escribe el motivo solo en `err`, que `editorM` coloca después de todos los campos (2669).
  - Mismo recurso en 2651 con "Elige un grupo.". Visto en el código, sin probar.
- **Mejor solución:** en 2650 y 2651, llamar además a `toast()` (1059) con el mismo texto. El aviso flotante se ve sin desplazar la pantalla y el foco sigue yendo a Nombre. No queda pegado al campo, pero es el cambio menor.
- **Descartadas:**
  - Mover `err` junto al campo Nombre: toca `editorFields`, que comparten celular, tablet y computador.
  - Desplazar la pantalla hasta `err`: aleja el campo que hay que corregir.
  - Usar `goName`: su texto habla de "eliminar el plato", que no aplica a uno sin agregar.
- **Riesgo y cómo probarlo:** riesgo muy bajo; en tablet y computador también saldrá el aviso flotante. A 375x812, guardar sin nombre: se ve el aviso, el foco queda en Nombre y no se envía nada. Con nombre, se agrega igual que antes.
- **Misma causa que:** BUG-036 (el aviso quedaba al final del formulario; su segundo arreglo cubrió solo el plato existente y dejó este pendiente)
- **Confianza:** Alta
- **Estado:** Arreglado el 2026-12-22, probado en la app. Cambio aún sin commit. Las líneas citadas en los puntos anteriores y en la tabla son las de antes del arreglo.
- **Arreglo aplicado:** en public/admin.html, `commitNew` muestra además el aviso con `toast()`.
- **Prueba:** copia en 127.0.0.1:3100, con JavaScript sobre la interfaz, a 375x812 y en escritorio, sin errores de consola.

### BUG-052 · Apagar "Disponible" en la ficha agota el plato sin preguntar hasta cuándo
- **Pasos:** panel en tablet (768x1024), Carta > tocar un plato > apagar "Disponible".
- **Pasa / debería pasar:**
  - Pasa: queda `off=1` sin plazo, sin ventana "¿hasta cuándo?". Puede quedar agotado indefinidamente sin que se note.
  - Debería: preguntar el plazo, como la fila en computador y la tarjeta en celular.
  - Confirmado en la app por quien reporta (tablet). La ficha de computador y celular usa la misma función (visto en código).
  - La lista de Carta en tablet no tiene interruptor. El reporte dice que no hay otra vía, pero por el código el buscador de Resumen sí pregunta el plazo (2311 y 4084). Sin probar en la app.
- **Causa raíz:** public/admin.html:2628. El interruptor de `editorFields` cambia `it.off` y borra `it.until` sin pasar por `ctAskOff` (3140), que sí usa `ctSetOff` (3151).
  - La guía del panel promete lo contrario: "Abre un plato y apaga «Disponible». Eliges hasta cuándo" (3254). Desde la ficha tampoco se llama a `guideDone('agotar')`.
- **Mejor solución:** en 2628, al encender dejar lo de hoy. Al apagar, llamar a `ctAskOff`; al elegir, `applyOff([it], plazo)`, `guideDone('agotar')` y `touch()`; al cancelar, devolver el interruptor a encendido.
  - En `commitNew` (2653), copiar también `until`: hoy solo pasa `off`, y el plazo de un plato nuevo se perdería.
- **Descartadas:**
  - Llamar a `ctSetOff` desde la ficha: crea un paso de deshacer y marca cambios también en un plato nuevo, todavía sin agregar.
  - Agregar un interruptor a la lista de tablet: la ficha seguiría sin preguntar.
  - Solo mostrar en la ficha "Agotado hasta que lo repongas": avisa, pero no deja elegir el plazo.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar en computador, tablet y celular, con plato existente y nuevo: cada plazo; cancelar con Escape y clic fuera (sigue disponible y sin cambios); encender; Ctrl+Z; publicar y recargar. La ventana debe verse entera sobre la ficha.
- **Misma causa que:** Ninguno. Relacionado con BUG-037: su arreglo dejó el interruptor de la ficha sin plazo y descartó preguntarlo. No es una regresión.
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Arreglado (2026-12-22):** en `editorFields` (public/admin.html, cerca de la línea 2628), al apagar "Disponible" se pregunta hasta cuándo con `ctAskOff`; cancelar deja el plato disponible. `commitNew` (cerca de la línea 2656) guarda `until` en el plato nuevo. Probado en una copia en 127.0.0.1:3100, con JavaScript sobre la interfaz: cierre, 4 h, 1 semana, sin fecha, cancelar con Escape y con clic fuera, Ctrl+Z, publicar, plato nuevo, celular y tablet. No rompe BUG-037 (encender borra el plazo).

### BUG-053 · En tablet, la guía rápida no señala nada y describe el panel de computador
- **Pasos:**
  1. Ventana de 768x1024 (modo `t`, de 700 a 1099 px de ancho).
  2. Entrar por primera vez, o pulsar "Ver la guía".
  3. Pulsar cada uno de los 5 pasos.
- **Pasa / debería pasar:**
  - Pasa: los 5 recorridos oscurecen toda la pantalla sin recuadro (`.gt.nohole`). Los textos son los de computador: cambiar el precio "en la misma fila", marcar casillas que no existen, y «Publicar» y Ctrl+Z cuando el botón dice «Guardar».
  - Debería: resaltar el elemento real, con textos de tablet, y no ofrecer pasos imposibles.
  - Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:3306, 3308 y 3315. La guía solo distingue celular (`MODE() === 'm'`); tablet cae en la variante de computador.
  - public/admin.html:3261-3271: `#deskTable`, `#prCards` y `.dtop` solo se crean en `shellD` y `scrPromoD`. Tablet usa `.tb`, `#liList .li` y `.promo-row`.
  - public/admin.html:3274: el filtro `MODE() !== 'm'` deja en tablet el paso de las casillas.
  - public/admin.html:3310: al no encontrar el elemento, espera unos 3 segundos (25 intentos de 120 ms) antes de mostrar el aviso sin recuadro (visto en código).
- **Mejor solución:** en `GUIDE_TASKS`, agregar selector, título y texto de tablet, y que `startTour` elija entre los tres modos. En `guideTasks`, ofrecer los pasos `desk` solo con `MODE() === 'd'` (quedan 4 en tablet). Corrige la causa en un solo archivo y no cambia celular ni computador.
  - Precio: `#liList .li`. "Toca un plato": su ficha se abre a la derecha y ahí se escribe el precio.
  - Agotar: `#liList .li`. Tocar un plato y apagar «Disponible» en su ficha; se elige hasta cuándo.
  - Promociones: `.promo-row`, con el texto de celular.
  - Publicar: `.tb`. «Guardar» aparece arriba a la derecha cuando hay cambios, y «Descartar» los deshace. El texto de celular no sirve: dice "abajo".
- **Descartadas:**
  - Tratar tablet como celular (`MODE() !== 'd'`): `.dish` y `.tabbar` tampoco existen en tablet, y los textos hablan de − y + y de botones abajo.
  - Abrir un plato automáticamente para señalar el campo de precio y el interruptor: más preciso, pero cambia la selección y la dirección y necesita más código.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Probar en 768x1024, 1099 y 1100 px de ancho y en celular:
  - Cada paso muestra el recuadro sobre el elemento, sin la espera de 3 segundos.
  - Tablet muestra "Empieza en 4 pasos" y la barra llega a completo.
  - Iniciar la guía desde Ajustes y desde Carta.
  - Casos sin elemento, vistos en código y sin probar en la app: sin promociones, o con una promoción abierta (`#promo/...`), no hay `.promo-row`; un grupo vacío no tiene `.li`.
- **Observación aparte (visto en código):** el paso del precio solo se marca solo con `input.tp` o `.p-minus`/`.p-plus` (3332-3333). El campo de la ficha no usa esas clases, así que en tablet se marca únicamente con "Entendido". Conviene incluir `#edPrice` en el mismo arreglo.
- **Misma causa que:** Ninguno
- **Gravedad:** Medio, distinta de la propuesta (Alto). La ayuda confunde en el primer uso, pero no se pierden datos ni se bloquea ninguna tarea: la guía se puede cerrar y el panel funciona. BUG-034 fue Alto porque tapaba el acceso.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** cada paso tiene `selT`, título y texto de tablet (`#liList .li`, `.promo-row`, `.tb`) y el de las casillas solo se ofrece en computador (public/admin.html:3261-3280). Antes, en tablet, 5 pasos sin recuadro y unos 3,7 s de espera; después, 4 pasos, todos con recuadro (unos 0,8 s) y la barra llega a 100%. Probado en la copia 127.0.0.1:3100 con el navegador integrado a 1280x800, 768x1024 y 375x812; se reprodujo antes del cambio.

### BUG-054 · Cambiar el precio en la ficha del plato no marca el paso "Cambia el precio" de la guía
- **Pasos:** borrar `krGuideDone`; en computador (1280x800) o tablet (768x1024), Carta > abrir la ficha de un plato, cambiar el precio y salir del campo.
- **Pasa / debería pasar:** el precio cambia (1 cambio), pero el paso queda sin marcar. Cualquier cambio de precio debería marcarlo. Confirmado en la app por quien reporta (computador y tablet).
- **Causa raíz:** public/admin.html:3332-3333. El paso se marca según el elemento tocado (`input.tp` de la fila o `.p-minus`/`.p-plus`), no según el cambio de precio. Los campos de la ficha usan la clase `num` (2597 y 2609).
  - Mismo error, visto en el código y sin probar: el precio escrito a mano en celular (`.p-edit`, 2508-2515) y "Cambiar precios" en bloque (3248).
- **Mejor solución:** llamar a `guideDone('precio')` donde se aplica un precio válido y distinto del anterior: en el evento `input` de `priceInput` (1400, cubre fila y ficha), en `done()` de la edición de celular (2512) y al aplicar precios en bloque (3248). Quitar la línea 3332 y conservar la 3333 para los botones − y +.
- **Descartadas:**
  - Agregar `#edPrice` o la clase `tp` en la línea 3332: `#edPrice` no cubre las variantes, `tp` arrastra estilos de la fila, y siguen fuera celular escrito y bloque.
  - Marcarlo dentro de `priceOk()`: en celular se llama aunque el precio no cambie o se cancele.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. `priceInput` también sirve a las opciones del cuadro rojo del grupo (4007), que marcarán el paso. Probar, borrando `krGuideDone` cada vez: fila, ficha (precio principal y variante), celular escrito y con − y +, y bloque. Con letras o el mismo precio no debe marcarse.
- **Misma causa que:** Ninguno. Relacionado con BUG-053 (su "Observación aparte" es este bug): el arreglo de BUG-053 no necesita incluirlo.
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** el paso se marca al aplicar un precio distinto: al salir del campo de `priceInput` (public/admin.html:1407), en el precio escrito en celular (2514) y en precios en bloque (3250); se quitó el oyente de `input.tp`. Probado en la copia 127.0.0.1:3100: ficha, variante, fila, bloque, celular escrito y − y + marcan; sin cambio, letras, mismo precio y Escape no marcan. Se reprodujo antes del cambio.

### BUG-055 · En el recorrido de la guía, Enter sobre "Salir" marca el paso como hecho
- **Pasos:** abrir la guía, pulsar un paso, Shift+Tab hasta "Salir" y Enter.
- **Pasa / debería pasar:** el paso queda marcado y se guarda en `krGuideDone`. Salir por teclado no debería marcar, igual que con el mouse o Esc. Confirmado en la app (2 veces) por quien reporta.
- **Causa raíz:** public/admin.html:3314. El manejador `key`, puesto en `document` en fase de captura (3329), trata todo Enter como "Entendido": anula el clic del botón con foco y llama a `end(true)`.
- **Mejor solución:** cambiar la condición a `e.key === 'Enter' && !layer.contains(e.target)`. En "Salir" y "Entendido" actúa el clic nativo de cada botón; con el foco fuera del recuadro, Enter sigue como hoy.
- **Descartadas:**
  - Quitar la rama de Enter: con el foco fuera del recuadro, Enter llegaría al panel que está detrás.
  - Comparar el texto o añadir un id a "Salir": solo cubre ese botón.
- **Riesgo y cómo probarlo:** riesgo bajo; una línea que solo afecta la guía. Borrando `krGuideDone` cada vez: Enter y Espacio en "Salir" no marcan; en "Entendido" sí marcan; Esc no marca; el mouse sigue igual.
- **Misma causa que:** Ninguno
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** Enter solo se intercepta si el foco está fuera del recuadro (public/admin.html:3328). Probado en la copia 127.0.0.1:3100: Enter y Espacio en "Salir" y Esc no marcan; Enter en "Entendido" marca. Se reprodujo antes del cambio.

### BUG-056 · Con la guía abierta, el foco se escapa al panel de atrás y Esc deja de cerrarla
- **Pasos:** entrar por primera vez y pulsar Tab 2 veces (el foco queda en "Resumen", detrás); Esc y Enter. Variante: clic en una zona vacía de la tarjeta y Esc. En el recorrido, Shift+Tab.
- **Pasa / debería pasar:** Esc no cierra y Enter navega detrás del velo; en el recorrido el foco también sale. El foco debería quedar dentro del diálogo y Esc cerrarlo siempre. Confirmado en la app (2 veces) por quien reporta.
- **Causa raíz:** public/admin.html:3299 y 3311 declaran `aria-modal="true"`, que no retiene el foco, y nada más lo hace. El Esc de la guía es `ov.onkeydown` (3285): solo llega si el foco está dentro. El recorrido escucha Esc en `document` (3314), así que ahí solo falla la retención. `modalOpen()` (3031) solo ve `dialog[open]`, por lo que los atajos del panel tampoco saben que la guía está abierta.
- **Mejor solución:** un único `keydown` en `document`, en fase de captura, que actúe solo si existe `.gt` o `#guide` y no hay `modalOpen()`: Tab y Shift+Tab dan la vuelta entre los botones del recuadro (y traen el foco si estaba fuera); en la guía, Esc llama al cierre, con `preventDefault` y `stopPropagation`. Reemplaza `ov.onkeydown`; el Esc del recorrido queda igual. Cubre las dos capas y no hay que quitarlo al cerrar.
- **Descartadas:**
  - `<dialog>` con `showModal()`: retiene el foco solo, pero obliga a rehacer los estilos y el cierre de ambas capas.
  - `inert` en el panel: hay que ponerlo y quitarlo en cada salida, y el Esc con el foco en `body` seguiría sin cerrar.
- **Riesgo y cómo probarlo:** riesgo bajo. En la guía y el recorrido: Tab y Shift+Tab varias veces; clic en zona vacía y Esc; Enter y Espacio en cada botón. Al cerrar, Tab y Esc deben funcionar como antes en el panel.
- **Misma causa que:** Ninguno. BUG-015 (arreglado) es el mismo tipo de error en la carta, con otro código: no es regresión. BUG-055 toca el manejador de la línea 3314; conviene arreglarlos juntos.
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** un `keydown` en `document`, en captura, retiene Tab y Shift+Tab en la guía y el recorrido y cierra la guía con Esc (public/admin.html:3308-3313); se quitó `ov.onkeydown`. Probado con teclado real en la copia 127.0.0.1:3100; al cerrar, Tab funciona en el panel. Se reprodujo antes del cambio.

### BUG-057 · El recorrido de la guía pide tocar un elemento, pero bloquea el clic sobre él
- **Pasos:** en computador, abrir la guía, pulsar "Cambia el precio de un plato" y hacer clic en el precio resaltado.
- **Pasa / debería pasar:** no ocurre nada, aunque el texto dice "Haz clic en el precio". Lo mismo con "Apaga el interruptor", "Usa la casilla" y "Toca un plato". El clic en el hueco debería llegar al elemento y cerrar o avanzar el recorrido. Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:876-877. La capa `.gt` cubre toda la pantalla y recibe los clics. El hueco es solo dibujo (la sombra de `.gt-hole`); su `pointer-events:none` deja pasar el clic a `.gt`, no al panel. `startTour` (3311-3317) no trata ese clic. El paso de promociones ("Pulsa una", "Tócala") tiene el mismo problema.
- **Mejor solución:** en `startTour`, atender el clic sobre la capa que caiga dentro del recuadro de `el`: detener ese clic, cerrar el recorrido marcando el paso, sin reabrir la guía (`end` necesita esa opción, porque `showGuide()` taparía el elemento), y aplicar `focus()` y `click()` a lo que esté en ese punto. Arregla todos los pasos en un solo lugar y conserva los textos.
- **Descartadas:**
  - Cambiar los textos para no pedir el clic: es más simple, pero la guía deja de dejar probar lo que señala.
  - `pointer-events:none` en `.gt`: dejaría activo todo el panel, también fuera del hueco.
  - Recortar la capa con `clip-path` o usar cuatro bloques alrededor: más cambios de estilo y de posición.
- **Riesgo y cómo probarlo:** riesgo bajo a medio, porque el clic reenviado puede no abrir el menú de plazo del interruptor o cerrarlo al instante. Probar cada paso en computador y celular: clic en el hueco (precio con cursor listo para escribir, menú de plazo abierto, casilla marcada, ficha o promo abierta), clic fuera (no pasa nada), "Entendido" y "Salir" (vuelven a la guía).
- **Misma causa que:** Ninguno. BUG-055 toca el mismo `end` y BUG-053 los mismos pasos en tablet; conviene revisarlos juntos.
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** el clic sobre lo resaltado cierra el recorrido, marca el paso y pasa el clic (public/admin.html:3336-3343); fuera del recuadro no hace nada. A diferencia de la solución propuesta, en "publicar" no se pasa el clic, para no publicar sin querer. Probado en la copia 127.0.0.1:3100: computador (precio, agotar, varios, promo, publicar), tablet (precio, promo) y celular (precio, agotar, promo). Se reprodujo antes del cambio.

### BUG-058 · "Atrás" del navegador durante el recorrido lo deja encima de otra pantalla
- **Pasos:** en Ajustes, abrir la guía, pulsar "Mira tus promociones" y pulsar Atrás. Confirmado en la app 2 veces por quien reporta.
- **Pasa / debería pasar:** la pantalla vuelve a Ajustes, pero sigue el aviso de promociones, con el hueco en una posición vieja o sin hueco, y "Entendido" marca el paso. Atrás debería cerrar el recorrido y volver a la lista sin marcar.
- **Causa raíz:** public/admin.html:3304-3330. La capa `.gt` se agrega a `body` y `startTour` solo escucha `resize` y `keydown`. El `hashchange` global (4152) redibuja el panel y no toca la capa.
- **Mejor solución:** en `startTour`, escuchar `hashchange` y llamar a `end(false)`, quitando ese oyente dentro de `end`. Registrarlo después de la primera espera del bucle (3310), para que no lo dispare la propia navegación del recorrido (3307). Si Atrás se pulsa mientras aún busca el elemento, no crear la capa y volver a la lista.
- **Descartadas:**
  - Cerrar la capa desde el `hashchange` global: `end` y sus oyentes son locales de `startTour` y quedarían activos (Enter seguiría marcando el paso).
  - Agregar una entrada de historial propia para el recorrido: más cambios y choca con la navegación que ya hace el recorrido.
  - Reubicar el hueco tras cada cambio: el recorrido seguiría sobre una pantalla que no corresponde.
- **Riesgo y cómo probarlo:** riesgo bajo. Repetir los pasos con Atrás y Adelante, también con Atrás justo al pulsar el paso; la lista debe aparecer sin marca. Comprobar que cada paso, incluidos los que cambian de pantalla, sigue abriendo su recorrido.
- **Misma causa que:** Ninguno. BUG-055, BUG-056 y BUG-057 tocan la misma función; conviene arreglarlos juntos.
- **Gravedad:** Medio, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `hashchange` cierra el recorrido sin marcar, también si "Atrás" se pulsa mientras busca el elemento (public/admin.html:3324-3334). Probado en la copia 127.0.0.1:3100: Atrás y Adelante en los 5 pasos y Atrás inmediato. Se reprodujo antes del cambio.

### BUG-059 · Abrir una promoción no marca el paso "Mira tus promociones" de la guía
- **Pasos:** borrar `krGuideDone`, ir a Promociones, abrir una promoción existente y reabrir la guía.
- **Pasa / debería pasar:** el paso sigue sin marcar; solo se marca al crear una promo o con "Entendido". Debería marcarse al abrir una promoción. Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:1453. `guideDone('promo')` solo está en `addPromo()`; abrir una promo (2898 en celular y tablet, 2949 en computador) no lo llama.
- **Mejor solución:** llamar a `guideDone('promo')` al inicio de `promoFields(p)` (1921). Las dos vistas lo usan solo al mostrar una promo abierta, así que cubre clic, teclado y enlaces directos. Se puede dejar la llamada de `addPromo()`.
- **Descartadas:**
  - Llamarlo en `toggle()` (2934) y en la ruta de celular y tablet: dos lugares, y en computador faltarían los enlaces directos a una promo.
  - Marcarlo al entrar en `#promo`: el pedido es marcar al abrir una promoción, no al ver la lista.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Borrando `krGuideDone` cada vez: abrir una promo en computador, tablet y celular (marca); entrar a la lista sin abrir ninguna (no marca).
- **Misma causa que:** Ninguno. Relacionado con BUG-054 (otro paso de la guía que no se marca), con causa distinta.
- **Gravedad:** Bajo, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `promoFields` llama a `guideDone('promo')` (public/admin.html:1923). Probado en la copia 127.0.0.1:3100: marca al abrir en computador (clic y enlace directo), tablet y celular; ver la lista no marca. Se reprodujo antes del cambio.

### BUG-060 · Cambiar el tamaño de la ventana durante el recorrido pierde el resaltado y deja el texto del otro modo
- **Pasos:** a 375x812, abrir la guía y pulsar "Cambia el precio"; con el aviso abierto, pasar a 1280x800.
- **Pasa / debería pasar:** desaparece el hueco y en PC queda "Toca un plato... con − y +". Debería volver a buscar el elemento y usar el texto del modo actual. Confirmado en la app (1 vez) por quien reporta.
- **Causa raíz:** public/admin.html:3306-3310 calcula el modo, el texto y el elemento una sola vez al abrir. Al cambiar de modo, el panel se redibuja (4150-4151), pero `place` (3321) solo atiende `resize` y sigue con el elemento anterior.
  - Visto en el código, sin probar: pasa entre cualquier par de modos, y la lista `#guide` abierta tampoco se actualiza (el paso de las casillas depende del modo).
- **Mejor solución:** en `startTour`, escuchar el cambio de `mqT` y `mqD` (se ejecuta después del redibujado) y rehacer el recorrido del mismo paso sin marcarlo. Si el paso no existe en el modo nuevo, volver a la lista. Quitar esos oyentes en `end`.
- **Descartadas:**
  - Buscar de nuevo el elemento dentro de `place`: corre antes del redibujado y no cambia el texto.
  - Cerrar el recorrido al cambiar de modo: más simple, pero no hace lo que se espera.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Pasar de celular a PC y al revés con cada paso abierto: recuadro y texto del modo actual, una sola capa y nada marcado. En tablet depende de BUG-053.
- **Misma causa que:** Ninguno. BUG-053 y BUG-058 tocan la misma función; conviene arreglarlos juntos.
- **Gravedad:** Bajo, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** al cambiar de modo se rehace el recorrido del mismo paso, o vuelve a la lista si no existe en ese modo, y la lista abierta se redibuja (public/admin.html:3314 y 3330). Probado en la copia 127.0.0.1:3100 entre celular, computador y tablet: una sola capa y nada marcado. Se reprodujo antes del cambio.

### BUG-061 · La tarjeta "Guía rápida" de Ajustes promete enseñar a ordenar la carta y no hay ese paso
- **Pasos:** en PC o tablet, ir a Ajustes, leer la tarjeta "Guía rápida" y abrir la guía.
- **Pasa / debería pasar:** dice "Te muestra cómo ordenar la carta, cambiar precios, agotar platos y publicar", pero los pasos son precio, agotar, varios, promociones y publicar. El texto debería describir los pasos reales. Confirmado en la app por quien reporta.
- **Causa raíz:** public/admin.html:2017 es un texto fijo que no coincide con `GUIDE_TASKS` (3259-3273), donde ningún paso enseña a ordenar. El paso "varios" solo menciona mover los marcados.
- **Mejor solución:** cambiar la frase por "Te muestra cómo cambiar precios, agotar platos, ver tus promociones y publicar." Una línea; no nombra las casillas, que dependen del modo (BUG-053).
- **Descartadas:** añadir un paso de ordenar: pide selector y texto por modo y agrega una función que no hace falta para corregir la promesa.
- **Riesgo y cómo probarlo:** sin riesgo funcional; solo texto. Abrir Ajustes en PC y tablet y comparar la frase con los pasos.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la propuesta.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** la tarjeta dice "Te muestra cómo cambiar precios, agotar platos, ver tus promociones y publicar." (public/admin.html:2019). Probado en la copia 127.0.0.1:3100; se reprodujo antes del cambio.

### BUG-062 · En celular y tablet, con una promoción abierta, el paso "Mira tus promociones" de la guía no va a la lista y sale sin recuadro
- **Pasos:** en celular o tablet, abrir una promoción (`#promo/<id>`), recargar en primera vez (sale la guía) y pulsar "Mira tus promociones". Reproducido en la app a 375x812.
- **Pasa / debería pasar:** se queda en la promoción y, tras buscar unos segundos, muestra el texto sin recuadro. Debería ir a la lista y resaltar una promoción.
- **Causa raíz:** public/admin.html:3319. `startTour` solo compara la primera parte de la dirección (`#promo`), así que `#promo/<id>` cuenta como ya estar en destino. En celular y tablet esa ruta muestra solo la ficha (`scrPromo`, 2912-2914), donde no existe `.promo-row`.
- **Mejor solución:** en la línea 3319, navegar a `task.route` también cuando la ruta es `#promo` y el modo no es computador. Una línea; computador no cambia, porque las tarjetas siguen visibles con una promo abierta.
- **Descartadas:**
  - Comparar la dirección completa en todos los pasos: cambiaría el grupo o el plato que se está viendo en los pasos de la Carta, y en computador cerraría la promo abierta.
  - Señalar un elemento de la ficha de la promo: pide otro selector y texto, y el paso trata de ver la lista.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. En celular y tablet, con una promo abierta y desde la lista: recuadro sobre una promoción. En computador, con una promo abierta: sigue abierta. "Atrás" durante el recorrido lo cierra sin marcar.
- **Misma causa que:** Ninguno. Relacionado con BUG-053 (anotó este caso como sin probar).
- **Gravedad:** Bajo: solo afecta la guía y no impide usar el panel.
- **Reproducido (2026-12-22):** confirmado en la app a 375x812. Con una promoción abierta (`#promo/<id>`), se recargó en primera vez (sale la guía) y se pulsó "Mira tus promociones": la dirección no cambió, salió `.gt nohole` con el texto "Cada promoción tiene su interruptor" y no existía `.promo-row`.
- **Confianza:** Alta (reproducido en la app)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `startTour` navega a `#promo` también cuando ya se está en `#promo/<id>` y el modo no es computador (public/admin.html:3319). Probado en la copia 127.0.0.1:3100, navegador integrado: antes, a 375x812, quedaba en `#promo/<id>` sin recuadro y sin `.promo-row`; después, a 375x812 y 768x1024, desde la lista y desde una promo abierta va a `#promo` con recuadro, y "Atrás" cierra el recorrido. A 1280x800 la promo abierta sigue abierta y con recuadro.

### BUG-063 · Al tocar lo resaltado en la guía, la guía se cierra, da el paso por hecho y no vuelve sola
- **Pasos:** abrir la guía, elegir el primer paso ("Cambia el precio de un plato") y tocar lo resaltado. Reporte del usuario: "se salió la guía".
- **Pasa / debería pasar:** la guía desaparecía y no volvía sola. Debería esperar a que se haga la acción y volver a la lista (opción elegida por el usuario: "que espere y vuelva").
- **Causa raíz:** el arreglo de BUG-057 (clic sobre la capa en `startTour`, public/admin.html:3370-3376) cerraba el recorrido marcando el paso al primer toque y sin reabrir la lista. No había nada que esperara la acción real. Es una mejora de BUG-057, no una regresión: el toque sí llegaba al elemento.
- **Mejor solución:** al tocar lo resaltado, quitar la sombra y pasar el toque sin marcar todavía, y dejar un aviso no bloqueante que espere la acción. Mantiene el panel utilizable y el cambio queda en un solo archivo.
- **Descartadas:**
  - Mantener la sombra hasta terminar la acción: bloquearía los menús y campos necesarios para completarla.
  - Reabrir la lista justo tras el toque: taparía el elemento antes de usarlo.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Probar cada paso en computador, tablet y celular: tocar lo resaltado, completar la acción, "Volver a la guía" y salir de la pantalla a medias.
- **Misma causa que:** Ninguno. Mejora de BUG-057.
- **Gravedad:** Medio, igual que la sugerida.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** tocar lo resaltado quita la sombra, el toque llega al elemento y el paso no se marca todavía; queda un aviso con lo que falta y el botón "Volver a la guía" (`waitFor`, public/admin.html:3311-3333; clic en 3373; textos `wait` en `GUIDE_TASKS`, 3270-3283; estilo `.gw`, 884-886). El paso se marca cuando la acción ocurre y la lista vuelve sola tras una pausa sin actividad, sin menús abiertos ni campo de texto con foco. En celular, precio y agotar con cambios pendientes esperan a "Guardar". Abrir otra vez una tarjeta de promo ya armada también marca (public/admin.html:2959). "Publica tus cambios" y "Entendido" no cambian. Al salir de la pantalla, el aviso se quita sin marcar.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado, clics reales. 1280x800: precio, agotar, varios, promo (también ya abierta), salir de la pantalla y "Volver a la guía". 768x1024: precio, agotar y promo. 375x812: precio con +, "Guardar", agotar y promo. Sin errores de JavaScript capturados.

### BUG-064 · En celular, el aviso de la guía tapa la cabecera y la flecha de volver en Editar plato y en la promoción
- **Pasos:** a 375x812, Ajustes > "Ver la guía" > "Cambia el precio", tocar el plato resaltado y tocar "Editar". También "Mira tus promociones" y abrir una promo.
- **Pasa / debería pasar:** el aviso fijo arriba (8 a 71 px) cubre toda la cabecera y tocar donde está la flecha no hace nada; en Editar sigue hasta completar la acción. No debería tapar la cabecera ni la flecha.
- **Causa raíz:** `.mode-m .gw` fija el aviso arriba con `top:calc(8px + env(safe-area-inset-top))` y z-index 80, justo sobre las cabeceras (public/admin.html:884-885). `waitFor` lo agrega a `body` y lo mantiene al pasar a "editar" y dentro de una promo (public/admin.html:3313-3333). Surge del arreglo de BUG-063.
- **Mejor solución:** en `.mode-m .gw`, cambiar `top` por `top:auto` y `bottom:calc(160px + var(--sb))`, para que quede sobre la barra de pestañas y la de Guardar. Es solo CSS. Las hojas inferiores (`.ctpop`, z-index 96) siguen quedando por encima.
- **Descartadas:**
  - Bajarlo justo debajo de la cabecera: sigue tapando el buscador, los filtros o el inicio del contenido, y el alto de la cabecera cambia según la pantalla.
  - Insertarlo en el flujo para empujar el contenido: no tapa nada, pero hay que reponerlo en cada redibujado; más cambio y riesgo.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia el celular. Abajo puede tapar contenido o cruzarse con un toast. A 375x812, probar precio, agotar y promo en la lista, en Editar y en la promo, con y sin la barra de Guardar, comprobando que la flecha responde y que los controles bajo el aviso se pueden alcanzar.
- **Misma causa que:** BUG-065 (el aviso fijo tapa controles). Relacionado con BUG-063. Un mismo cambio en el CSS de `.gw` cierra ambos: la regla de celular de esta ficha y la de PC de BUG-065.
- **Gravedad:** Medio, igual que la sugerida.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** en celular el aviso va abajo, con `bottom:calc(160px + var(--sb))` (`.mode-m .gw`, public/admin.html:887). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado, a 375x812: la flecha de volver responde en Editar y en la promo, y "Guardar plato" queda libre. Sin errores de JavaScript capturados.
- **Límite conocido:** el aviso puede tapar contenido desplazable.
- **Ajuste (2026-12-22):** en celular, al abrir el plato desde el paso de precio, si el aviso tapa los botones − y +, la lista se desplaza para dejarlos libres (`waitFor`, public/admin.html:3343-3346).
- **Probado el ajuste (según quien reporta):** con la pantalla normal quedan libres. Con varios banners de borrador apilados, la lista no se desplazó en la prueba.

### BUG-065 · En PC, el aviso de la guía tapa los botones Ver carta y Cerrar sesión
- **Pasos:** en PC, abrir la guía desde Ajustes, elegir un paso, tocar lo resaltado e intentar cerrar sesión.
- **Pasa / debería pasar:** el aviso abajo a la izquierda cubre "Ver carta" y "Cerrar sesión", y el clic cae en "Volver a la guía". No debería tapar los botones del menú lateral.
- **Causa raíz:** `.gw` se fija en `left:12px; bottom:12px` con z-index 80 (public/admin.html:884), justo sobre el pie del menú lateral donde están ambos botones (public/admin.html:4175-4176). Surge del arreglo de BUG-063.
- **Mejor solución:** añadir `.mode-d .gw{left:244px}` y, con `max-width:1279px`, `left:212px` (ancho del menú, 232 o 200 px, más 12). Es solo CSS; `--sbw` se define en `.dsk` y el aviso cuelga de `body`, por eso van los valores fijos.
- **Descartadas:**
  - Pasarlo abajo a la derecha: puede tapar los controles del panel de edición.
  - Subirlo por encima del pie del menú: depende del alto del pie y tapa la navegación.
- **Riesgo y cómo probarlo:** riesgo bajo; puede tapar la parte baja de la primera columna de contenido. En PC, a más y menos de 1280 px de ancho, comprobar que ambos botones responden con el aviso visible y que la lista se puede desplazar.
- **Misma causa que:** BUG-064
- **Gravedad:** Bajo, igual que la sugerida; "Volver a la guía" quita el aviso y libera los botones.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `.mode-d .gw` usa `left:244px`, y `212px` con `max-width:1279px` (public/admin.html:885-886). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado: "Ver carta" y "Cerrar sesión" responden a 1280 y 1100 px. Sin errores de JavaScript capturados.

### BUG-066 · La guía señala siempre el primer plato, aunque esté agotado o ya abierto
- **Pasos:** (a) con el primer plato agotado, elegir "Agota un plato" en la guía. (b) en celular, justo después del paso de precio (el plato queda abierto), elegir "Agota un plato" y tocar lo resaltado.
- **Pasa / debería pasar:** (a) resalta un interruptor ya apagado y tocarlo repone el plato. (b) el plato se cierra. Debería resaltar un plato disponible y no cerrar el que está abierto.
- **Causa raíz:** `startTour` toma la primera coincidencia del selector, `document.querySelector(sel)` (public/admin.html:3367), sin mirar si el plato está agotado o abierto. Los selectores de `GUIDE_TASKS` (public/admin.html:3267, 3269, 3272, 3274) tampoco lo filtran, y en celular `.dhead` alterna abrir y cerrar (public/admin.html:2480, 2501).
- **Mejor solución:** solo en `startTour`, para los pasos "precio" y "agotar": en celular, si hay un plato abierto y disponible, señalar sus controles (`.dish.open .dpanel`; en "agotar", su interruptor `.sw.avail`); si no, tomar la primera coincidencia cuyo `data-k` (del elemento o de su contenedor) sea un plato con `offNow` falso. Si no hay ninguno, queda el aviso sin recuadro, que ya existe. Los textos de celular deben servir también con el plato ya abierto.
- **Descartadas:**
  - Filtrar con CSS (`:not(.off)`): la fila de PC no se marca como agotada en el elemento señalado y no resuelve el plato abierto.
  - Cerrar o reponer el plato antes de señalar: cambia la vista o los datos sin que se pida.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Probar "precio" y "agotar" en PC, tablet y celular, con el primer plato agotado, con uno abierto en celular y con todo el grupo agotado.
- **Misma causa que:** Ninguno. Relacionado con BUG-057 y BUG-063.
- **Gravedad:** Bajo, igual que la sugerida.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `find()` en `startTour` (public/admin.html:3378-3382) elige un plato disponible y, en celular, los controles del plato abierto (`.dprices` o `.sw.avail`). Se ajustó el texto de celular del paso de precio. Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado: con el primer plato agotado, PC, tablet y celular señalan el segundo; también en celular con un plato abierto. Sin errores de JavaScript capturados.
- **No probado:** un grupo entero agotado.

### BUG-067 · El aviso de espera de la guía conserva el texto del otro modo al cambiar el tamaño
- **Pasos:** en PC (1280x800), elegir "Cambia el precio" en la guía, tocar el precio resaltado y, con el aviso abierto, pasar a tablet (768x1024).
- **Pasa / debería pasar:** sigue "Escribe el precio nuevo y haz clic fuera del campo" sin ningún campo de precio a la vista. Debería actualizar el texto al modo nuevo o volver a la guía.
- **Causa raíz:** el texto se fija al tocar lo resaltado, `of('wait')` (public/admin.html:3373), y `end` quita los oyentes de `mqT`/`mqD` del recorrido (public/admin.html:3359). `waitFor` no escucha el cambio de modo (public/admin.html:3313-3333). Surge del arreglo de BUG-063.
- **Mejor solución:** en `waitFor`, escuchar `change` de `mqT` y `mqD`, llamar a `showGuide()` (que ya quita el aviso) y quitar esos oyentes en `stop`. Desde la lista, el paso se repite con el elemento y el texto del modo nuevo.
- **Descartadas:**
  - Cambiar solo el texto: en el modo nuevo el plato o la ficha pueden no estar abiertos, y el paso de casillas no existe fuera de PC.
  - Relanzar el recorrido, como en BUG-060: vuelve a oscurecer la pantalla en medio de una acción ya empezada.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Cambiar de PC a tablet y celular, y al revés, con el aviso de cada paso abierto, antes y después de hacer la acción: el aviso se quita, aparece la lista y lo ya hecho sigue marcado.
- **Misma causa que:** Ninguno. Relacionado con BUG-060 (mismo efecto en el recorrido) y BUG-063. BUG-064 y BUG-065 tocan el mismo aviso.
- **Gravedad:** Bajo, igual que la sugerida.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `waitFor` escucha `mqT` y `mqD` y vuelve a la lista de la guía (public/admin.html:3328-3340). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado, de PC a tablet. Sin errores de JavaScript capturados.

### BUG-068 · En celular, agotar (o cambiar el precio) y luego Descartar deja el paso de la guía marcado
- **Pasos:** en celular, hacer desde la guía el paso de agotar (o el de precio) y, sin guardar, tocar "Descartar".
- **Pasa / debería pasar:** el cambio se descarta, pero el paso queda marcado como hecho. Debería quedar sin marcar.
- **Causa raíz:** `guideDone` guardaba la marca en `localStorage` (`krGuideDone`) al hacer la acción, antes de guardar, y `discard()` no la revertía (public/admin.html:3297-3303 y 1698).
- **Mejor solución:** recordar en `guideUnsaved` las marcas de precio y agotar hechas en celular sin guardar, y quitarlas con `guideDiscard()` desde `discard()`. Guardar las confirma. Es un cambio chico en un solo archivo.
- **Descartadas:**
  - Marcar el paso solo al guardar: la guía no reconocería la acción al hacerla.
  - Borrar todo el avance al descartar: quitaría pasos ya guardados o hechos antes.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. En celular, con precio y con agotar: Descartar deja el paso sin marcar y Guardar lo conserva; un paso marcado antes no se pierde. Probar también "Deshacer".
- **Misma causa que:** BUG-070. Relacionado con BUG-063.
- **Confianza:** Alta
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `guideUnsaved` y `guideDiscard()` (public/admin.html:3292-3303), llamada desde `discard()` (1698).
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado, en celular: agotar y Descartar deja el paso sin marcar. Sin errores de JavaScript capturados.
- **No probado:** precio y Descartar, ni "Deshacer".
- **Límite, visto en el código y sin probar:** `guideUnsaved` solo vive en memoria; si se recarga la página antes de descartar, la marca se conserva.

### BUG-069 · Con todo el grupo agotado, los pasos de precio y agotar de la guía no señalan nada y no dejan tocar
- **Pasos:** en PC, agotar todos los platos de "Shawarmas de la casa", ir a Ajustes > Ver la guía y elegir "Cambia el precio" (o "Agota un plato").
- **Pasa / debería pasar:** pantalla oscura sin recuadro que dice "Haz clic en el precio" y solo deja Salir o Entendido (que marca el paso sin hacerlo). En precio debería señalar un plato aunque esté agotado; en agotar, avisar que no hay platos disponibles.
- **Causa raíz:** `find()` en `startTour` exige un plato disponible (`free`) también para "precio", aunque el precio de un agotado se puede cambiar (public/admin.html:3380-3381). Sin elemento, el recorrido queda sin hueco (3399), no pasa el toque (3387) y conserva el texto normal (3393). Surge del arreglo de BUG-066.
- **Mejor solución:** en `find()`, para "precio", preferir un plato disponible y, si no hay, tomar la primera coincidencia (en celular, también el plato abierto aunque esté agotado). Para "agotar", si no se encuentra elemento, cambiar el texto del recuadro por uno como "No hay platos disponibles en este grupo".
- **Descartadas:**
  - Quitar el filtro de disponibles para los dos pasos: vuelve BUG-066 y en agotar un toque repondría el plato.
  - Cambiar a otro grupo con platos disponibles: mueve la vista sin que se pida y puede no haber ninguno.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. Probar los dos pasos en PC, tablet y celular con el grupo entero agotado, y repetir las pruebas de BUG-066 (primer plato agotado y plato abierto en celular).
- **Misma causa que:** Ninguno. Relacionado con BUG-066.
- **Gravedad:** Bajo, igual que la sugerida.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `find()` en `startTour` (public/admin.html:3383-3388): en precio prefiere un plato disponible y, si no hay, toma el primero (en celular, también el abierto aunque esté agotado). En agotar sin disponibles, el recuadro dice "No hay platos disponibles en este grupo." (3391 y 3400). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado: todo el grupo agotado a 375x812, 768x1024 y 1280x800, y primer plato agotado en celular. Sin errores de JavaScript.

### BUG-070 · En celular, agotar desde la guía y tocar "Deshacer" deja el paso marcado
- **Pasos:** a 375x812, guía > "Agota un plato", apagar "Disponible", elegir 4 horas y tocar "Deshacer" en el aviso inferior.
- **Pasa / debería pasar:** el cambio se revierte, pero el paso queda marcado y la guía vuelve como hecho. Debería quedar sin marcar, como con "Descartar".
- **Causa raíz:** `guideDiscard()` solo se llama desde `discard()`; `undo()` revierte los datos sin quitar las marcas pendientes (public/admin.html:3452-3455, 3293-3296 y 1698). El arreglo de BUG-068 no cubrió este camino.
- **Mejor solución:** en `undo()`, después de `restoreD`, llamar a `guideDiscard()` si `S.changes` queda en 0; en `guideDiscard()`, redibujar la lista si la guía está abierta. Cubre el "Deshacer" del aviso y el resto de usos de `undo()`, con pocas líneas.
- **Descartadas:**
  - Llamar a `guideDiscard()` solo desde el botón del aviso: `toastAct` es genérico y quitaría marcas aunque queden otros cambios sin guardar.
  - Guardar las marcas en cada paso de deshacer: es exacto, pero el paso se crea antes o después de `guideDone` según la acción, y es más frágil.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la guía. En celular, con agotar y con precio: "Deshacer" deja el paso sin marcar, Guardar lo conserva y un paso marcado antes no se pierde. Límite: si quedan otros cambios sin guardar, la marca se conserva hasta descartarlos. "Rehacer" no vuelve a marcar.
- **Misma causa que:** BUG-068
- **Gravedad:** Bajo, igual que la sugerida.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `undo()` llama a `guideDiscard()` si `S.changes` queda en 0 (public/admin.html:3461), y `guideDiscard()` redibuja la lista (3293-3297). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** copia 127.0.0.1:3100, navegador integrado, en celular: agotar y "Deshacer" deja el paso sin marcar. Sin errores de JavaScript.
- **No probado:** precio y "Deshacer".
- **Límite conocido:** si quedan otros cambios sin guardar, la marca se conserva.

### BUG-071 · Con la lista "Copiar notas de otro plato" abierta, Esc cierra el editor entero si el foco quedó fuera de la lista
- **Pasos:** (PC, panel > Carta) 1) abrir un plato; 2) abrir "Copiar notas de otro plato"; 3) hacer clic en un espacio vacío dentro de la lista (por ejemplo, junto a "Cancelar"), con lo que el foco pasa a body; 4) pulsar Esc.
- **Pasa / debería pasar:** se cierra todo el editor lateral y se pierden las casillas marcadas (repetido 2 veces, según quien reporta). Con el foco en un control de la lista se cierra solo la lista. Con la lista abierta, Esc debería cerrar solo la lista.
- **Causa raíz:** el único Esc que conoce la lista está en el contenedor `.npick` (public/admin.html:2703-2706), así que solo actúa si el foco está dentro. Con el foco en body, el evento llega al Esc global (public/admin.html:4060-4069), que no mira si la lista está abierta y llama a `closeEditor` (4067). Función nueva, sin commit.
  - Visto en el código y sin probar: debería pasar también con el foco en otro campo del editor (por ejemplo, la descripción) mientras la lista sigue abierta.
- **Mejor solución:** en el Esc global, antes de la línea que cierra el editor (4067), comprobar si `#edNotePick` existe y no está oculto. En ese caso, `preventDefault()`, cerrarla con un clic en su botón `.npick-btn` (que ya la cierra y le devuelve el foco) y salir. Son pocas líneas en un archivo, cubre cualquier lugar donde esté el foco y no cambia el Esc propio de la lista.
- **Descartadas:**
  - Poner `tabindex="-1"` en `.npick-box`: es aún más corto y arregla el clic en un espacio vacío, pero no el foco en otro campo del editor, y puede mostrar un borde de foco en la caja.
  - Escuchar Esc en `document` mientras la lista esté abierta: hay que quitar el oyente en cada cierre y también cuando el editor se redibuja o se cierra.
- **Riesgo y cómo probarlo:** riesgo bajo. Con la lista abierta, pulsar Esc con el foco en body, en el buscador, en una casilla y en la descripción: se cierra solo la lista. Un segundo Esc cierra el editor como ahora. Probar en un plato existente y en uno nuevo, y con la lista cerrada. Con platos marcados en la tabla y el foco en body, el primer Esc seguirá quitando la selección (public/admin.html:3552) y el siguiente cerrará la lista.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: se pierden solo las casillas marcadas y el editor se puede volver a abrir.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** un oyente global de Esc en fase de captura cierra solo la lista, esté donde esté el foco (public/admin.html:2710-2716, tras la función `notesPicker`). Se eligió en lugar de cambiar el Esc global descrito en "Mejor solución". Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** en la app, clic en un hueco de la lista y Esc cierra solo la lista, también con el foco en Descripción; un segundo Esc cierra el editor como antes.

### BUG-072 · En "Copiar notas de otro plato", las notas del último plato visible quedan bajo el borde de la lista
- **Pasos:** (probado a 768x1024 con "Lezzet", según quien reporta) 1) panel > Carta > abrir un plato; 2) abrir "Copiar notas de otro plato"; 3) tocar el plato que está al final de la parte visible de la lista.
- **Pasa / debería pasar:** la fila queda resaltada, pero sus casillas quedan bajo el borde (solo asoma un trozo) y parece que no pasó nada hasta desplazar la lista. La lista debería desplazarse para mostrar las notas del plato tocado.
- **Causa raíz:** public/admin.html:2678. Al tocar un plato, `draw()` vuelve a crear la lista y agrega las notas debajo de la fila (2682-2687). Después se restaura el `scrollTop` anterior y el foco usa `preventScroll: true`, así que nada desplaza hasta las notas. La lista tiene un alto máximo de 280 px (75). Función nueva, sin commit.
  - Visto en el código y sin probar: con otro plato ya desplegado más arriba, al tocar uno de abajo desaparecen las notas del primero y, con el mismo `scrollTop`, la fila tocada puede quedar sobre el borde superior.
- **Mejor solución:** en el mismo clic, después de restaurar `scrollTop`, ajustar solo `list.scrollTop` para que se vean las notas sin que la fila del plato salga por arriba. Con `b` como la fila tocada: tomar como `last` la última `.npick-note` que la sigue (o `b` si está cerrado), calcular `up` (borde superior de `b` menos el de la lista) y `over` (borde inferior de `last` menos el de la lista) con `getBoundingClientRect()`, y sumar `Math.min(up, Math.max(over, 0))`. Si las notas no caben enteras, la fila queda arriba y el resto se ve desplazando. Son pocas líneas en un archivo y cubre los dos bordes.
- **Descartadas:**
  - `scrollIntoView({ block: 'nearest' })` sobre la última nota: es más corto, pero también puede mover el editor y la página, y con muchas notas deja el nombre del plato fuera de la vista.
  - Llevar siempre la fila tocada al inicio de la lista: es simple, pero la lista salta aunque las notas ya se vean.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia la posición de la lista al tocar un plato. Probar el último plato visible y uno del medio (no debe moverse), un plato con más notas de las que caben, abrir uno con otro ya desplegado más arriba, cerrar el desplegado y usar el teclado (Enter en la fila). A 768x1024, en celular y en PC.
- **Misma causa que:** Ninguno. BUG-071 es de la misma función, pero con otra causa.
- **Gravedad:** Bajo, igual que la sugerida: no se pierden datos y las notas aparecen al desplazar la lista.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** función `reveal()` en `notesPicker`, llamada al desplegar un plato (public/admin.html:2681 y 2694-2701). Las líneas citadas en "Causa raíz" son las de antes del arreglo.
- **Probado (según quien reporta):** en PC, al tocar el último plato visible la lista se desplaza y se ven sus notas.

### BUG-073 · En celular con poca altura, al pasar el tope de 300 la casilla no se marca y el aviso queda fuera de la vista
- **Pasos:** (celular 375x812, con la altura reducida por avisos de borradores) 1) panel > Carta > abrir un plato con 270 caracteres en Notas; 2) abrir "Copiar notas de otro plato"; 3) desplegar un plato y tocar una nota que haga pasar de 300.
- **Pasa / debería pasar:** la casilla vuelve a quedar sin marcar y no se ve por qué: según quien reporta, el mensaje queda en y=765, bajo la barra de Guardar que empieza en y=746. El aviso debería verse al tocar.
- **Causa raíz:** public/admin.html:2668. `toggle` (en `notesPicker`) desmarca la casilla y escribe el motivo solo en `err`, que está debajo de la lista (2656 y 2659) y no se desplaza a la vista ni se repite en otro lugar. La lista mide hasta 280 px (75), así que con poca altura `err` queda tapado.
- **Mejor solución:** en esa rama, mostrar el mismo texto también con `toast()`, con más tiempo que los 3,5 s por defecto (por ejemplo, 6000 ms) porque es largo, y conservar `err`. El aviso flotante va por encima de la barra de Guardar en celular (492 y 528), no mueve la lista bajo el dedo y es el mismo recurso de BUG-036 y BUG-051. Guardar el texto en una variable y usarla en ambos. Son pocas líneas en un archivo.
- **Descartadas:**
  - `err.scrollIntoView({ block: 'nearest' })`: desplaza el editor y mueve la lista bajo el dedo, y puede dejar el mensaje igual bajo la barra de Guardar, que flota sobre el contenido, si no se agrega un margen de desplazamiento.
  - Mover `err` arriba de la lista: al tocar una nota baja en la lista puede seguir fuera de la vista, y la lista se corre al aparecer el texto.
- **Riesgo y cómo probarlo:** riesgo bajo; `toggle` solo lo usan las casillas de esta lista. A 375x812 con avisos de borradores: el aviso se lee sobre la barra de Guardar, la casilla queda sin marcar y el campo Notas no cambia. Una nota que sí cabe no debe mostrar aviso. Probar también en tablet y PC. El aviso reemplaza a otro que esté visible, incluido uno con "Deshacer".
- **Misma causa que:** Ninguno. BUG-036 y BUG-051 son el mismo tipo de fallo (mensaje fuera de la pantalla), pero en otro código.
- **Gravedad:** Bajo, igual que la sugerida: no se pierden datos y el tope se respeta.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado
- **Arreglado (2026-12-22):** `toggle` en `notesPicker` llama a `err.scrollIntoView({ block: 'center' })` (public/admin.html:2668). Se usó en lugar de `toast()`; al centrar el aviso, no queda bajo la barra de Guardar.
- **Probado (según quien reporta):** en la app a 375x812, al pasar el tope el aviso se desplaza a la vista.

### BUG-074 · Con la lista de notas y el menú "1 cambio" abiertos, un Esc cierra el menú, el editor y la lista de una vez
- **Pasos:** (PC, Carta) 1) abrir un plato; 2) abrir "Copiar notas de otro plato"; 3) marcar una nota; 4) abrir el menú "1 cambio" de arriba; 5) pulsar Esc.
- **Pasa / debería pasar:** se cierran el menú, el editor y la lista (repetido 2 veces, según quien reporta); el cambio sin publicar se conserva. Esc debería cerrar solo el menú.
- **Causa raíz:** public/admin.html:1589. `chKey` cierra el menú sin consumir la tecla. El evento sigue hasta el Esc global "Escape en Platos" (public/admin.html:4068-4075), que no ve `e.defaultPrevented` y llama a `closeEditor`; la lista se va con el editor.
  - El oyente de la lista (public/admin.html:2711-2716) no interviene: sale a propósito si hay `chPop`.
  - Sin la lista abierta, el menú y el editor ya se cerraban juntos.
  - Visto en el código y sin probar: con platos marcados en la tabla, ese Esc también quitaría la selección (public/admin.html:3560).
- **Mejor solución:** en `chKey`, cuando la tecla sea Esc y no haya un diálogo (`!modalOpen()`), llamar a `e.preventDefault()` y `e.stopImmediatePropagation()` antes de `closeChanges()`. Como escucha en captura, ningún otro Esc recibe la tecla. Son pocas líneas en un archivo y cubre el editor, la lista y la selección.
- **Descartadas:**
  - Solo `preventDefault()`: protege el editor, pero el Esc de la selección (3560) no mira `defaultPrevented`.
  - Comprobar `chPop` en el Esc global: cuando el evento llega allí, `chKey` ya lo puso en `null`.
- **Riesgo y cómo probarlo:** riesgo bajo; `chKey` solo está activo con el menú abierto. Con la lista abierta y el menú, un Esc cierra solo el menú, el segundo solo la lista y el tercero el editor. Probar también sin la lista, con platos marcados, y en tablet y celular que Esc siga cerrando el menú. Con un diálogo abierto sobre el menú, Esc debe seguir cerrando el diálogo.
- **Misma causa que:** Ninguno. Relacionado con BUG-071.
- **Gravedad:** Bajo, igual que la sugerida: el cambio se conserva y el editor se puede volver a abrir.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado

### BUG-075 · En tablet, Carta de la barra superior vuelve a abrir la última sección
- **Pasos:** (tablet, 768x1024) 1) panel > Carta > elegir "Para comer"; 2) tocar Inicio; 3) tocar Carta en la barra superior.
- **Pasa / debería pasar:** abre `#platos/comer/` con "Para comer" elegida (confirmado dos veces en la app, según quien reporta). Debería abrir `#platos` sin ninguna sección elegida.
- **Causa raíz:** public/admin.html:4280. En `topbarT`, el enlace Carta usa `curHash()`, que arma la dirección con la sección que quedó en `S.g` (2189-2191). Al ir a Inicio, `S.g` no se borra, y `applyRoute` solo deja Carta sin sección cuando la dirección es `#platos` (2196-2200). El menú lateral (4309) y la barra inferior (2269) ya apuntan a `#platos`.
- **Mejor solución:** en la línea 4280, cambiar `curHash()` por `'#platos'`. Es un solo valor y deja los tres menús iguales.
- **Descartadas:**
  - Borrar `S.g` y `S.c` al salir de Carta: toca el estado compartido y el enlace seguiría armado con la sección anterior hasta redibujar.
  - Cambiar `curHash()`: lo usan las vueltas desde el editor y `syncUrl`, que sí deben conservar la sección.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia ese enlace. Estando ya en Carta o en un plato, tocarlo también quitará la sección elegida, igual que el menú lateral y la barra inferior. Probar a 768x1024 los pasos de arriba, tocar Carta desde Carta con una sección abierta, desde un plato abierto y desde un plato nuevo a medio escribir, y que "Atrás" siga volviendo a la sección anterior.
- **Misma causa que:** Ninguno
- **Gravedad:** Alto, igual que la sugerida: incumple el cambio pedido (al entrar a Carta no debe haber sección abierta).
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado. El cambio que lo origina está sin commit, según quien reporta.

### BUG-076 · La guía rápida no tiene nada que señalar cuando Carta no tiene sección elegida
- **Pasos:** (PC, repetido dos veces, según quien reporta)
  - A) Ajustes > Guía rápida > paso 1 (Cambia el precio de un plato); tocar el precio señalado; mientras espera, tocar Carta en el menú lateral; "Volver a la guía" y elegir el paso 2 (Agota un plato por un rato).
  - B) Quitar la sección "Para comer" y abrir el paso 1.
- **Pasa / debería pasar:** no hay ninguna sección abierta y no se señala nada; el paso 2 dice "No hay platos disponibles en este grupo.". Debería abrir una sección con platos y señalar el control.
- **Causa raíz:** los pasos de la guía suponen que siempre habrá una sección abierta, y el cambio sin commit dejó de abrir la primera cuando no hay ninguna.
  - public/admin.html:2196-2200 y 2208: con `#platos`, o con una sección que no existe, `applyRoute` deja `S.g` en `null`. Según quien reporta, antes se abría la primera.
  - public/admin.html:3485 (A): `startTour` solo mira que la dirección empiece con `#platos`, así que con `#platos` sin sección no navega.
  - public/admin.html:3385, 3390 y 3395 (B): la ruta es fija, `#platos/comer/c0`. Sin la sección `comer` no lleva a ninguna.
  - public/admin.html:3503-3508: `find()` no encuentra filas y, en "agotar", se muestra el aviso de que no hay platos, que aquí no es cierto.
  - El paso 3, "Marca varios platos a la vez", usa la misma ruta: afectado según el código, sin probar en la app.
- **Mejor solución:** en public/admin.html, que `startTour` calcule el destino de los pasos de Carta (precio, agotar, varios). Conservar la sección elegida si tiene platos que sirvan; si no, la primera de `sections()` que los tenga, e ir con `platosHash(sección, grupo)`. En "agotar", preferir una con platos disponibles; en celular, indicar un grupo con platos, porque se muestra uno solo; en computador y tablet, grupo vacío ("Todas"). En `GUIDE_TASKS`, la ruta queda en `#platos`. Cubre los dos casos sin cambiar la forma de entrar a Carta.
- **Descartadas:**
  - Volver a abrir la primera sección en `applyRoute`: deshace el cambio pedido (al entrar a Carta no hay sección abierta).
  - Navegar a la ruta fija también cuando la dirección es `#platos`: es menor, pero solo arregla el caso A.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia a dónde navega la guía. Probar los pasos A y B en computador, tablet y celular; los pasos 1, 2 y 3 desde Ajustes; con otra sección abierta (debe conservarse); con solo grupos "Sin sección"; con la primera sección vacía; y con todos los platos agotados (ahí sí debe salir el aviso en "agotar", y "precio" debe señalar uno).
- **Misma causa que:** Ninguno. Relacionado con BUG-075: nace del mismo cambio, y al arreglarlo la barra superior de tablet también dejará Carta sin sección.
- **Gravedad:** Medio, igual que la sugerida: falla la guía, sin perder datos ni afectar la carta del cliente, y se sale tocando una sección y repitiendo el paso.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado. Es una regresión del cambio sin commit, según quien reporta; no corresponde a un bug anterior marcado como Arreglado.

### BUG-077 · En celular y tablet, "+ Plato" sin sección elegida preselecciona un grupo que no se ve
- **Pasos:** (375x812 o 768x1024) 1) panel > Carta, sin elegir sección; 2) tocar "+ Plato"; 3) escribir el nombre y "Guardar plato" sin mirar el campo Grupo, que está al final del formulario.
- **Pasa / debería pasar:** el plato se guarda y publica en Para comer > Shawarmas de la casa (`D.cats[0]`) sin que el usuario lo eligiera. Debería pedir el grupo ("Elige un grupo") o tener "+ Plato" desactivado, como en PC.
- **Causa raíz:** public/admin.html:2256. `newDraft` recurre a `D.cats[0]` cuando no encuentra grupo en la sección elegida (`S.g` en `null`). Así el campo nunca queda vacío y la validación "Elige un grupo." (2783) no actúa. Los botones de celular (2451) y tablet (4287) siempre están activos; el de PC se desactiva sin sección o sin grupos (3248).
  - Mismo recurso, visto en el código y sin probar: con una sección sin grupos también toma `D.cats[0]`, de otra sección; y al recargar en `#nuevo` (2234).
- **Mejor solución:** en public/admin.html, quitar `|| D.cats[0]` de `newDraft` y, en `editorFields` (2756), cuando el plato es nuevo y no tiene grupo, mostrar la opción vacía "Elige un grupo" en el campo Grupo. `commitNew` ya muestra ese aviso y no guarda. Corrige la causa en todas las entradas.
- **Descartadas:**
  - Desactivar "+ Plato" en celular y tablet como en PC: no cubre la recarga en `#nuevo` y obliga a elegir sección antes de empezar.
  - Subir el campo Grupo al inicio del formulario: se vería, pero seguiría preseleccionado un grupo que nadie eligió, y cambia también la ficha de edición.
- **Riesgo y cómo probarlo:** riesgo bajo; `commitNew` ya rechaza un grupo vacío (2783). Probar a 375x812 y 768x1024 los pasos de arriba (no debe guardar y debe avisar), elegir un grupo y guardar; con sección o grupo elegidos debe seguir preseleccionado; con una sección sin grupos; recargar en `#nuevo`; y "+ Plato" en PC.
- **Misma causa que:** Ninguno. Relacionado con BUG-075 y BUG-076 por el estado de Carta sin sección elegida.
- **Gravedad:** Bajo, igual que la sugerida: el plato se publica en un grupo no elegido, pero no se pierden datos y se puede mover.
- **Confianza:** Alta (confirmado según quien reporta, y en el código)
- **Estado:** Arreglado

### BUG-078 · En PC, volver a tocar Carta no pliega las secciones desplegadas con la flecha
- **Pasos:** (PC, repetido dos veces, según quien reporta) 1) panel > Carta; 2) desplegar una sección solo con la flecha, sin elegirla; 3) tocar Carta en el menú lateral.
- **Pasa / debería pasar:** la sección sigue desplegada. No debería quedar ninguna abierta. Entrando desde otra pantalla sí se pliegan.
- **Causa raíz:** public/admin.html:4309. El enlace apunta a `#platos`, la misma dirección actual, así que no hay `hashchange` ni se vuelve a llamar a `applyRoute`. La flecha solo cambia `S.exp` (3829).
  - public/admin.html:2199: aunque se redibujara, `S.exp` no se vaciaría, porque estando ya en Carta y sin sección elegida (`S.g` en `null`) no se cumple ninguna de las dos condiciones. Llamar solo a `render()` no basta.
- **Mejor solución:** en `buildSide` (4309), agregar al enlace Carta un clic que, si la dirección ya es `#platos`, haga `S.exp = {}` y `ctDrawTree()`. Toca solo el árbol y no cambia las demás entradas a Carta.
- **Descartadas:**
  - Quitar la condición de 2199 y llamar a `render()` desde el enlace: cualquier otro redibujado en `#platos` (guardar, cambiar el tamaño de la ventana) plegaría las secciones que el usuario abrió.
  - Forzar un `hashchange` cambiando la dirección: agrega entradas al historial y no cumple por sí solo la condición de 2199.
- **Riesgo y cómo probarlo:** riesgo bajo. Probar los pasos de arriba, con una y varias secciones desplegadas; que la flecha siga funcionando después; tocar Carta con una sección elegida, desde un plato abierto y desde otra pantalla; y que desplegar y luego guardar o cambiar el tamaño no pliegue nada. El árbol con flechas solo se arma en la vista de PC (`platosBody`).
- **Misma causa que:** Ninguno. Relacionado con BUG-075 por el enlace Carta, pero allí la dirección del enlace es la equivocada.
- **Gravedad:** Bajo, igual que la sugerida: es solo visual y se pliega con la misma flecha.
- **Confianza:** Alta (confirmado según quien reporta, y en el código)
- **Estado:** Arreglado. Confirmado, sin arreglar.

### BUG-079 · Al salir de la sección desde "Mi carta", la barra de platos elegidos se queda en pantalla
- **Pasos:** (PC, repetido dos veces, según quien reporta) 1) panel > Carta > Para comer; 2) marcar la casilla de un plato; 3) clic en el espacio vacío del cuadro de secciones.
- **Pasa / debería pasar:** queda "Ninguna abierta", pero la barra flotante sigue con "1 elegido" y Mover, Precios, Agotar y Quitar, aunque `S.sel` está vacío. Debería ocultarse.
- **Causa raíz:** public/admin.html:2938-2941. La barra está fuera de `#deskTable` (3889) y solo `ctSyncSel()` la muestra u oculta (3302). `ctNone()` (3792-3793) vacía `S.sel` y llama a `drawTable()`, que sin sección retorna antes de llegar a `ctSyncSel()`.
  - Mismo error, visto en el código y sin probar: la salida de "Esta sección todavía no tiene grupos" (2942-2946). Con un plato marcado, pasar a una sección sin grupos vacía `S.sel` en `ctSelect` (3784) y deja la barra.
  - La salida de una búsqueda sin resultados (2931) tampoco sincroniza, pero allí la selección se conserva.
- **Mejor solución:** en `drawTable` (public/admin.html:2924), llamar a `ctSyncSel()` justo después de `box.replaceChildren()`. Cubre todas las salidas anticipadas; las llamadas de 2933 y 2957 siguen haciendo falta para marcar las filas nuevas.
- **Descartadas:**
  - Llamar a `ctSyncSel()` en `ctNone()`: arregla los pasos reportados, pero no la sección sin grupos ni otros redibujados sin sección.
  - Ocultar `#bulkBar` a mano en la salida de 2938-2941: repite lo que ya hace `ctSyncSel` y hay que copiarlo en cada salida.
- **Riesgo y cómo probarlo:** riesgo bajo; `ctSyncSel` no hace nada si la barra no existe (3302). Probar los pasos de arriba; marcar un plato y pasar a una sección sin grupos; marcar y buscar algo sin resultados (la barra sigue con su número); y marcar en una sección normal, agotar y reponer en bloque.
- **Misma causa que:** Ninguno. BUG-028 es parecido (barra y selección desincronizadas), pero es otro camino y no es una regresión de aquel.
- **Gravedad:** Medio, igual que la sugerida.
- **Confianza:** Alta (confirmado en la app según quien reporta, y en el código)
- **Estado:** Arreglado. Confirmado, sin arreglar. El cambio que lo origina está sin commit, según quien reporta.

### BUG-080 · En "Mi carta", un clic que se desliza de una fila a otra sale de la sección y pliega todo
- **Pasos:** (PC, con Carta > Para comer; repetido con fila de grupo y con fila de sección, según quien reporta) 1) presionar el botón del mouse sobre una fila; 2) moverlo unos pocos píxeles hasta la fila vecina; 3) soltar.
- **Pasa / debería pasar:** queda sin sección elegida y con todo plegado; con un plato nuevo a medias pediría cancelarlo. No debería hacer nada: solo un clic iniciado y terminado en el espacio vacío debe salir.
- **Causa raíz:** public/admin.html:3796-3800. Si el botón se presiona en un elemento y se suelta en otro, el navegador entrega el `click` al contenedor común (según quien reporta, `DIV.ct-groups`). Ese contenedor no es fila, botón ni campo, así que el oyente lo toma por espacio vacío y llama a `ctNone()`. No comprueba dónde empezó ni dónde terminó el clic.
  - Mismo error, visto en el código y sin probar: presionar en el vacío y soltar sobre una fila, o presionar en un botón de una fila y soltar fuera de ella.
  - Arrastrar con el asa ⋮⋮ no tiene el problema, según quien reporta.
- **Mejor solución:** en public/admin.html, junto a ese oyente, anotar en `pointerdown` y en `pointerup` (en captura) si el puntero estaba en el espacio vacío de `#ctTree` (dentro del cuadro y fuera de `.ct-h`, `.ct-g`, `button`, `input` y `.ct-new`), y llamar a `ctNone()` solo si ambos lo estaban. Sigue la idea de `guardDialog` (4207-4213), que ya recuerda dónde empezó el clic.
- **Descartadas:**
  - Comprobar solo el `pointerdown`: arregla los pasos reportados, pero presionar en el vacío y soltar sobre una fila seguiría saliendo.
  - Ignorar el clic si el puntero se movió más de unos píxeles: un clic movido dentro del vacío dejaría de salir y uno corto entre dos filas pegadas seguiría saliendo.
  - Ignorar el clic cuando cae en `.ct-groups`, `.ct-sec` o `.ct-secs`: esos contenedores también pueden tener espacio vacío que sí debe salir.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia cuándo se llama a `ctNone()` desde el clic. Probar deslizar entre dos grupos, entre dos secciones y entre sección y grupo; vacío a fila y fila a vacío; un clic normal en el vacío (debe salir) y en una fila (debe elegir); arrastrar con ⋮⋮; Escape; y repetir con un plato nuevo a medias.
- **Misma causa que:** Ninguno. BUG-079 ocurre al salir por `ctNone()`, pero tiene otra causa.
- **Gravedad:** Medio, igual que la sugerida: se pierde la sección elegida con un gesto involuntario, sin perder datos sin aviso.
- **Confianza:** Alta (confirmado en la app según quien reporta, y coincide con el código)
- **Estado:** Arreglado. Confirmado, sin arreglar. El cambio que lo origina está sin commit, según quien reporta.

### BUG-081 · Login en teléfono horizontal con poca altura: el campo de contraseña queda cortado y no se puede desplazar hasta él
- **Pasos:** (viewport 812x200 o 844x200, como un teléfono horizontal con el teclado abierto) 1) abrir el panel sin sesión; 2) desplazar el login arriba del todo.
- **Pasa / debería pasar:** la etiqueta queda fuera de la pantalla y el campo empieza en y=-23 (-14 en 844) aun con `scrollTop=0`, así que no hay forma de verlo entero. Debería poder desplazarse y verse completo. Medidas de quien reporta, en emulación.
- **Causa raíz:** public/admin.html:477. Desde 760 px de ancho, `#login` es una fila y `#login form` toma el alto de la pantalla, con `justify-content:center`. Si el contenido es más alto, desborda por igual hacia arriba y hacia abajo, y lo que sale por arriba no se puede alcanzar con el desplazamiento.
  - El centrado es anterior al cambio actual del login. Las reglas nuevas (479-480) solo cubren `max-width:759px`, así que un teléfono horizontal ancho queda con el diseño de PC.
  - No encontré el mismo error en otro lugar: los demás `justify-content:center` que revisé en admin.html no son columnas desplazables de pantalla completa.
- **Mejor solución:** en la regla de la línea 477, quitar `justify-content:center` de `#login form` y centrar con márgenes automáticos: `margin-top:auto` en `#login form>.field` y `margin-bottom:auto` en `#login .lfoot` (conserva su `margin-top:24px`). Con espacio de sobra se ve igual de centrado; sin espacio, los márgenes quedan en 0 y el contenido empieza arriba. Es CSS de un solo archivo.
- **Descartadas:**
  - `justify-content:safe center`: es un cambio menor, pero los navegadores antiguos de teléfono pueden no admitirlo.
  - Ampliar las reglas de teléfono a los horizontales (por ejemplo, también con `max-height:520px`): cambia todo el diseño en esa franja y deja el desborde en pantallas aún más bajas.
- **Riesgo y cómo probarlo:** riesgo bajo; solo afecta el login desde 760 px. Probar 812x200 y 844x200 (la etiqueta se ve con `scrollTop=0` y se llega a "Ver menú"), con el mensaje de error visible, y en PC y tablet que el formulario siga centrado. Sin probar: el margen inferior al final del desplazamiento y el aspecto del panel oscuro de la izquierda a esa altura.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: requiere teléfono horizontal y muy poca altura, y en vertical se puede entrar.
- **Confianza:** Alta en la causa (coincide con el código). Reproducido solo en emulación, no en un teléfono real.
- **Estado:** Arreglado. Confirmado, sin arreglar.

### BUG-082 · En la carta, la barra de promo tapa la parte de abajo del último producto de la sección
- **Pasos:** 1) Carta en 375x812. 2) Promo activa solo para "Smoothie Sabores" (último producto de Postres, en "Bebidas y postres"). 3) Tocar la tarjeta de la promo, o bajar a mano hasta el final.
- **Pasa / debería pasar:** la página llega a su tope y el borde inferior del producto queda bajo la barra "Activa ahora · Ver". Según quien reporta: fila de 684 a 753 px y barra desde 740 px, es decir, 13 px tapados de 69. El producto debería verse completo sobre la barra.
- **Causa raíz:** public/index.html:152. `body{padding-bottom:calc(28px + env(safe-area-inset-bottom))}` tiene la misma especificidad que la regla de la línea 16 y viene después, así que anula `calc(var(--promoh,0px) + 20px + ...)`. La página no reserva el alto de la barra.
  - No es solo la última sección de la carta: se muestra una sección a la vez (líneas 36-37), así que puede pasar con el último producto de cualquier sección larga, y con el último resultado de una búsqueda. En las secciones cortas, el relleno de `fitEnd` (513-525) lo evita. Visto en el código, sin probar en la app.
  - El tramo tapado no crece con una descripción larga, porque la fila crece hacia arriba. Sí crece si la barra es más alta, por ejemplo con un título de dos líneas (calculado, sin probar).
  - Es anterior al salto directo de la promo (línea 693), que solo lo deja más a la vista.
  - No encontré otra regla que anule el relleno de `body`.
- **Mejor solución:** en public/index.html:
  1. Borrar la línea 152 y, en la línea 16, cambiar `20px` por `28px`. Queda una sola regla que suma el alto de la barra, y sin promo el espacio es el mismo de ahora.
  2. En `measurePromo` (501), llamar a `fitEnd()` después de fijar `--promoh`. `fitEnd` descuenta el relleno de `body` (521), que ahora cambiará cuando la barra aparezca o desaparezca; sin recalcular, una sección corta podría quedar con espacio de más o de menos.
- **Descartadas:**
  - Sumar `var(--promoh,0px)` en la línea 152: funciona, pero deja dos reglas para lo mismo y la de la línea 16 sin efecto.
  - Poner `scroll-margin-bottom` en las filas o ajustar el salto de la línea 693: la página ya está en su tope, y no cubre el desplazamiento a mano.
  - Un relleno fijo más grande: falla si la barra ocupa dos líneas y deja un hueco cuando no hay promo.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia el espacio al final de la carta. Probar a 375x812 y en computador (la barra también es fija ahí): último producto de una sección larga y de una corta, con título de promo de una y dos líneas, con búsqueda escrita, sin promo, y al empezar o terminar una promo con la carta abierta. Comprobar que cambiar de sección y los botones de grupo sigan quedando bajo la barra de arriba.
- **Misma causa que:** Ninguno. BUG-026 es de la misma barra, pero trata del teclado; no es una regresión
- **Gravedad:** Bajo, no Medio. Se tapan 13 px del borde de una fila, que sigue legible en nombre y precio y se puede tocar; no afecta precios ni datos. Si la fila tiene descripción, puede quedar oculta parte de su última línea.
- **Confianza:** Alta en la causa (coincide con el código y con las medidas de quien reporta)
- **Estado:** Arreglado el 2026-12-23, probado en la app. Las líneas citadas arriba son las de antes del arreglo.

### BUG-083 · Al tocar una promo de un producto, la pantalla queda a medias con un pedazo de las promos sobre la barra de secciones
- **Pasos:** 1) Carta en 375x812 (también en 1024x768). 2) Promo activa solo para "Cerveza Cristal Shop" (primer producto de su sección) o para "Menú 2". 3) Tocar la tarjeta.
- **Pasa / debería pasar:** el salto centra el producto y la barra de secciones no llega a pegarse arriba: queda a 50 px del borde en 375x812 (38 px en 1024x768 con la cerveza), con las tarjetas de promo cortadas encima (medidas de quien reporta). Debería quedar pegada arriba, igual que al tocar una pestaña.
- **Causa raíz:** public/index.html:693. Con un producto, `goPromo` usa `row.scrollIntoView({block:'center'})`, que no tiene un mínimo. Si el producto está cerca del inicio de la sección, centrarlo pide subir menos de lo necesario para pegar la barra. Ese mínimo (`stuck`) solo lo aplica `toTop` (570-575).
  - No encontré el mismo error en otros saltos: el primer grupo usa `toTop` (692), y los saltos con `block:'start'` (540, 606 y 693 sin producto) llevan `scroll-margin-top` (líneas 49 y 55). Revisado en el código, sin probar en la app.
- **Mejor solución:** en public/index.html, reutilizar `toTop`:
  1. Agregarle un tercer parámetro opcional con un destino mínimo: `toTop(from, now, at)` y `Math.max(0, at||0, stuck, ...)`.
  2. En la línea 693, cuando hay producto, llamar a `toTop(y0, VT, at)` con `at = row.getBoundingClientRect().top + scrollY - (innerHeight - row.offsetHeight)/2`, en vez de `scrollIntoView`. Sin producto, dejar `block:'start'` como está.
  - Se mantienen `lock` y `setCat(t.c.id)`. No hay que limpiar antes `minHeight`: lo hace `glideTo`. Las demás llamadas a `toTop` no cambian.
- **Descartadas:**
  - Usar siempre `block:'start'` en el producto: pega la barra, pero el producto deja de quedar centrado y se pierden el título de su grupo y el contexto.
  - Corregir la posición después de `scrollIntoView`: son dos movimientos y, con animación suave, hay que esperar a que termine el primero.
  - Aumentar `scroll-margin` en las filas: no afecta a `block:'center'` de forma que garantice el mínimo en todas las pantallas.
- **Riesgo y cómo probarlo:** riesgo bajo; solo cambia el salto desde una promo de producto. En 375x812 y 1024x768, probar el primer producto de una sección (cerveza), "Menú 2", uno del medio (queda centrado) y el último de una sección larga y de una corta. Repetir desde la tarjeta y desde la barra "Ver", y en un navegador sin View Transitions (desplazamiento animado), comprobando que no haya salto al final y que el grupo marcado no cambie.
- **Misma causa que:** Ninguno. BUG-082 ocurre en el mismo recorrido, pero es por el relleno de `body`; no es una regresión
- **Gravedad:** Bajo, igual que la sugerida: es visual, el producto se ve y se puede tocar.
- **Confianza:** Alta en la causa (coincide con el código y con las medidas de quien reporta). La solución está sin probar.
- **Estado:** Arreglado el 2026-12-23, probado en la app. Las líneas citadas arriba son las de antes del arreglo.

### BUG-084 · Tocar una promo sin destino en la carta borra lo que el cliente había buscado
- **Pasos:** 1) Carta, escribir "mojito" en el buscador (5 resultados). 2) Con una promo activa de todo el menú, tocar su tarjeta. 3) Se abre el detalle; cerrarlo.
- **Pasa / debería pasar:** el buscador queda vacío y la carta vuelve completa (179 filas), aunque no se navegó a ningún lado. Si solo se abre el detalle, la búsqueda debería conservarse. Es una regresión del cambio sin publicar (antes se conservaba), según quien reporta.
- **Causa raíz:** public/index.html:683-684. `goPromo` vacía `#q` y redibuja antes de saber si hay destino. Lo hace así porque `promoTarget` (673-681) busca en `VIEW`, que `render` (447-458) arma solo con los resultados de la búsqueda.
  - Por el código, ocurre igual desde la barra "Ver" (669, también llama a `goPromo`) y con una promo cuyo objetivo no está visible en la carta. No hay otro lugar con este error.
- **Mejor solución:** en public/index.html, saber el destino sin depender de la búsqueda y vaciarla solo si lo hay:
  1. En `promoTarget`, recorrer en vez de `VIEW` las secciones completas: `orderedGroups().map(g=>({id:g.id, cats:g.cats.filter(c=>ITEMS.some(i=>i.c===c.id))}))`. El filtro es necesario porque la línea 692 usa `t.g.cats[0]` como primer grupo visible.
  2. En `goPromo`, llamar primero a `promoTarget`; si no hay destino, `openPromo` sin tocar el buscador. Si lo hay, recién entonces vaciar `#q`, ocultar `#qx` y llamar a `render()`, antes de `xfade`.
- **Descartadas:**
  - Vaciar, buscar el destino y restaurar el texto si no hay: cambia menos, pero redibuja la carta dos veces para no hacer nada.
  - Abrir el detalle solo cuando el alcance es "Todo el menú": no cubre la promo cuyo objetivo no está visible.
- **Riesgo y cómo probarlo:** riesgo bajo; `promoTarget` solo lo usa `goPromo`. Con "mojito" escrito, tocar una promo de todo el menú, desde la tarjeta y desde "Ver": al cerrar, siguen los 5 resultados. Con una promo de producto, de grupo y de sección que no estén entre los resultados, el buscador se vacía y lleva al destino. Repetir sin búsqueda y con una sección cuyo primer grupo esté vacío.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: solo se pierde un texto de búsqueda que se puede volver a escribir.
- **Confianza:** Alta en la causa (coincide con el código y con la prueba de quien reporta). La solución está sin probar.
- **Estado:** Arreglado el 2026-12-23, probado en la app. Las líneas citadas arriba son las de antes del arreglo.

### BUG-085 · Un doble toque en la barra de promo activa "Ver productos" y cierra los detalles
- **Pasos:** 1) Carta en 375x812 con una promo activa (por ejemplo, de la sección "Bebidas y postres"). 2) Bajar hasta ver la barra roja. 3) Tocar dos veces seguidas la barra (probado por quien reporta con 176 ms entre clics).
- **Pasa / debería pasar:** el segundo toque cae en "Ver productos", la ventana se cierra y salta a la sección. La ventana de detalles debería quedar abierta: el dueño pidió que la barra muestre los detalles.
- **Causa raíz:** public/index.html:711-717 (`openPromo`). La ventana acepta clics desde el instante en que se quita `hidden`, mientras todavía está entrando (transición de .28 s, línea 226). Nada distingue el segundo toque del gesto que la abrió.
  - La ventana sale desde abajo, donde está la barra, y "Ver productos" es su último elemento (752-756). Según las medidas de quien reporta, el botón va de 745 a 792 px y la barra de 739 a 800 px.
  - Con la ventana centrada (desde 900 px, línea 252), el segundo clic sobre la barra caería en el fondo oscuro, que llama a `backPromo` (777) y también la cierra. Deducido del código, sin probar en la app.
  - El cambio aún no está publicado.
- **Mejor solución:** en public/index.html, ignorar los clics dentro de la ventana durante unos 400 ms después de abrirla:
  1. En `openPromo`, guardar la hora en `openP` (`openP = {p, t:Date.now()}`).
  2. Agregar en `psheet` un escucha de `click` en fase de captura que llame a `stopPropagation()` si `openP` existe y han pasado menos de 400 ms.
  - Cubre el botón, la X, las pestañas y el fondo, sin cambiar el diseño. Sigue el estilo de `lock` con `Date.now()` que ya usa `goPromo`.
- **Descartadas:**
  - `pointer-events:none` en la ventana mientras entra: el segundo toque pasaría a la barra, que volvería a llamar a `openPromo` y agregaría otra entrada al historial.
  - Revisar `e.detail > 1` en el clic: en teléfonos no es fiable para contar toques.
  - Desactivar solo "Ver productos" un momento: no cubre el cierre por el fondo y el botón podría perder el foco o verse parpadear.
  - Mover el botón o agregar espacio abajo: cambia el diseño elegido y depende del tamaño de pantalla.
- **Riesgo y cómo probarlo:** riesgo bajo; un toque intencional en los primeros 400 ms se ignora, también con Enter en un botón (Escape y "Atrás" no cambian). Probar doble toque en la barra a 375x812 y doble clic a 1024x768: la ventana queda abierta. Pasado medio segundo, "Ver productos", la X, las pestañas y el fondo deben responder. Repetir con una promo de todo el menú desde su tarjeta.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: requiere un doble toque, no se pierden datos y la ventana se puede volver a abrir.
- **Confianza:** Alta en la causa (coincide con el código y con la prueba de quien reporta).
- **Estado:** Arreglado el 2026-12-23, probado en la app. Se ignoran los clics durante 450 ms (public/index.html:779). En 375x812, un segundo clic real 249 ms después del primero cayó sobre "Ver productos" y se ignoró; la ventana quedó abierta. En 1024x768, con doble clic (segundo clic en el fondo) también quedó abierta. Pasado el primer medio segundo respondieron las pestañas, la X, el fondo y "Ver productos", y el teclado (Enter, Tab, Shift+Tab, Escape). Las líneas citadas arriba son las de antes del arreglo.

### BUG-086 · La ventana de promos dice "en Todo el menú", con mayúscula en medio de la frase
- **Pasos:** 1) Carta con una promo activa de todo el menú (`scopeG: '*'`, sin productos elegidos). 2) Abrir la ventana desde su tarjeta, o desde la barra y su pestaña.
- **Pasa / debería pasar:** bajo el nombre de la promo se lee "en Todo el menú". Debería leerse "en todo el menú". La tarjeta, que pone "Todo el menú" al inicio de línea, está bien. Confirmado en la app por quien reporta.
- **Causa raíz:** public/index.html:745. `paintPromo` antepone "en " al texto de `promoWhere`, que en la línea 630 devuelve "Todo el menú" con mayúscula porque también se usa al inicio de línea en la tarjeta (645 y 666).
  - Ocurre igual si la promo no tiene `scopeG`.
  - El cambio aún no está publicado.
  - No se repite en el panel: `promoSentence` ya escribe "en todo el menú" (public/admin.html:3078).
- **Mejor solución:** en la línea 745, usar `'en '+(where==='Todo el menú' ? 'todo el menú' : where)`. Cambia solo la frase de la ventana y deja igual la tarjeta.
- **Descartadas:**
  - Que `promoWhere` devuelva "todo el menú": la tarjeta empezaría con minúscula.
  - Pasar a minúscula la primera letra de `where`: cambiaría también nombres de productos, secciones y grupos.
  - Ponerlo en minúscula con CSS: `.pbw` no puede afectar solo a ese caso sin agregar una condición.
- **Riesgo y cómo probarlo:** riesgo bajo, una línea. Con una promo de todo el menú, la ventana dice "en todo el menú" y la tarjeta sigue diciendo "Todo el menú". Con una promo de sección y otra de productos, los nombres conservan sus mayúsculas.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: es solo de redacción.
- **Confianza:** Alta en la causa (coincide con el código y con la prueba de quien reporta).
- **Estado:** Arreglado el 2026-12-23, probado en la app: con una promo de todo el menú, la ventana dice "en todo el menú" y la tarjeta sigue diciendo "Todo el menú". Las líneas citadas arriba son las de antes del arreglo.

### BUG-087 · La ventana de promos se vuelve a abrir con el desplazamiento anterior y esconde las pestañas y el descuento
- **Pasos:** 1) Carta en 740x360 (teléfono horizontal) con 3 promos activas. 2) Bajar y tocar la barra roja. 3) En la ventana, desplazar el contenido hasta abajo. 4) Cerrar con la X. 5) Tocar otra vez la barra.
- **Pasa / debería pasar:** la ventana se abre ya desplazada (`scrollTop` de `#pbody` = 92, igual que antes de cerrar): las pestañas no se ven y el "10% dcto." queda cortado. También pasa al abrir otra promo después de una larga. Cada apertura debería empezar arriba. Confirmado en la app por quien reporta.
- **Causa raíz:** public/index.html:712-718 (`openPromo`). La ventana se reutiliza entre aperturas y nada reinicia el desplazamiento de `#pbody` (línea 233, `overflow-y:auto`). El navegador lo conserva aunque `#psheet` se oculte, y `replaceChildren` en `paintPromo` (733) no lo devuelve arriba.
  - Es del cambio sin publicar: antes `#pbody` no tenía desplazamiento.
  - No se repite en el detalle del plato: ya pone `detail.scrollTop = 0` al abrir (public/index.html:916).
- **Mejor solución:** en `openPromo`, después de `psheet.hidden = false` y `paintPromo()`, poner `$('#pbody').scrollTop = 0`. Tiene que ir con la ventana ya visible, porque en un elemento oculto el cambio no se aplica. Es el mismo criterio que usa el detalle del plato.
- **Descartadas:**
  - Reiniciarlo en `paintPromo`: también se llama desde `refreshSchedule` y al cambiar de pestaña, y movería al cliente mientras está leyendo.
  - Reiniciarlo en `closePromo`: la ventana sigue visible 260 ms mientras sale y se vería el salto.
  - Crear un `#pbody` nuevo en cada apertura: más cambios para el mismo resultado.
- **Riesgo y cómo probarlo:** riesgo bajo, una línea. Repetir los pasos en 740x360: cada apertura empieza arriba, con las pestañas y el descuento a la vista. Probar también abrir otra promo después de una larga, y que con la ventana abierta el desplazamiento no salte solo.
- **Misma causa que:** Ninguno
- **Gravedad:** Bajo, igual que la sugerida: solo pasa con poca altura y se corrige desplazando hacia arriba.
- **Confianza:** Alta en la causa (coincide con el código y con la prueba de quien reporta). La solución está sin probar.
- **Estado:** Arreglado el 2026-12-23, probado en la app. Las líneas citadas arriba son las de antes del arreglo.
