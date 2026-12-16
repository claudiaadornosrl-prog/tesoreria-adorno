// ═══════════════════════════════════════════════════════════════════════
//  Tesorería Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  const s = (typeof session !== 'undefined' && session) || {};
  const admin = !!s.verTodo;
  const oficina = !!s.esOficina;
  // (14-nov) Las secciones salen de los permisos del Hub (lo mismo que decide qué pestañas se ven)
  const hubOk = typeof _hubTabVisible === 'function' && !!s.hub;
  const ve = f => (typeof hubVe === 'function' && s.hub) ? hubVe(f) : oficina;
  // (12-nov) Oficina siempre carga (Marisa/Analía son rol empleado y quedaban afuera de esta sección)
  const puedeCargar = hubOk ? _hubTabVisible('cargar')
    : (oficina || (!(s.rol === 'gerente' && !s.empleado_id) && !(s.rol === 'empleado' && !s.esCajera)));
  const vePagos = hubOk ? _hubTabVisible('pendientes') : oficina;
  const veBots = hubOk ? _hubTabVisible('scrapers') : oficina;

  const items = [
    {
      icon: '🔑', titulo: 'Qué ves y qué podés hacer (permisos del Hub)',
      desc: 'Lo maneja JP en el Hub → 👤 → Permisos: cada cosa de Tesorería está Habilitada, Pide permiso u Oculta según tu perfil (encargada, cajera, vendedora, cuenta del local, oficina), y cada persona tiene sus locales.',
      pasos: [
        'Habilitada: la usás normal. Oculta: no te aparece (ni el apartado ni el botón). La base de datos chequea lo mismo cuando grabás, así que no se puede saltear.',
        'APARTADOS (15-nov): en el Hub → Permisos → Perfiles cada apartado de Tesorería («Caja del local», «La empresa», «Transferencias», «Otros locales») tiene su interruptor, como el del módulo. Si JP lo apaga para un perfil, todo lo de ese apartado queda Oculto para ese perfil, aunque sea dueña. Es lo que usa para Clau: puede hacer y autorizar todo, pero ve solo los apartados que JP le deja prendidos (por ejemplo, con «La empresa» apagado no ve bancos, Mercado Pago, PPI, Pagos pendientes ni Bots). JP ve todo siempre. Como los dueños tienen los tres locales, a Clau «Otros locales» no le cambia nada: ve las cajas mientras tenga «Caja del local» prendido. Si apaga todos, Tesorería le muestra que no tiene nada prendido.',
        '🔐 Pide permiso: la ves, pero al usarla aparece la ventana común del Hub "Esto necesita autorización" (desde el 15-nov, igual en todo el sistema). La autoriza alguien que la tenga habilitada en el Hub para ese local, o un dueño, de tres maneras, en este orden: 1) LA CARA, EN SEGUNDO PLANO: no se ve la cámara ni el video (dice «Verificando…»; solo se prende la lucecita de la cámara de la compu). Si quien puede autorizar está adelante de la compu y la reconoce, queda «Autorizado por …» sin escribir nada. Si en unos segundos no reconoce a nadie que pueda autorizar, si nadie del local tiene la cara grabada o la PC no tiene cámara, pasa solo al paso siguiente. 2) EL CELU: aparece la lista de quiénes pueden autorizar (primero los que están en el local según el reloj o el turno); "📱 Pedir a…" le manda un aviso al celu con Aceptar / Rechazar y se espera hasta 3 minutos ("Pedirle a otra persona" cambia). 3) USUARIO Y CLAVE: abajo, esa persona pone su mail y clave del Hub (y el código del celular, si su cuenta lo pide). Queda registrado quién autorizó y cómo. Si la operación necesita dos permisos (por ejemplo, cargar en la caja de otro local), se piden de a uno. La cuenta del local o de la oficina no sirve para autorizar, y no te podés autorizar a vos misma. Cada permiso vale para UNA sola operación: un comprobante (con sus correcciones, por ejemplo cambiarle el tipo y el importe), un pago pendiente con sus partes o cuotas, una transferencia, un reclamo. Para la siguiente se pide de nuevo. Hay que usarlo dentro de los 10 minutos. Para mirar algo (Saldos, Pendientes…) alcanza con pedirlo una vez hasta que recargues la página.',
        'Las cuentas que ves en Saldos y Movimientos también salen de ahí: la caja de tu local (ver el saldo / los movimientos), las cajas de los otros locales, los bancos y Mercado Pago, y PPI.',
        'Con más de un local en el Hub (y sin "ver las cajas de los otros locales"): al entrar elegís en cuál estás trabajando; arriba, al lado de Tesorería, aparece 📍 con el local y tocándolo lo cambiás. Lo que cargás va a la caja de ese local.',
        '📷 REGISTRA QUIÉN: si JP marcó una función con 📷 Registra quién en el Hub, al usarla se anota quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo. Pasa justo antes de grabar (y después del permiso, si lo pide). Si cerrás esa ventana, no se graba nada. No se guarda ninguna foto: solo quién, cuándo y qué se hizo; JP lo ve en el Hub → Permisos → Registro. La cámara está prendida en todo el sistema (desde el 15-nov) y lee EN SEGUNDO PLANO: no se ve el video, aparece «Un momento…» y después «✓ Anotado: Soledad» (solo se prende la lucecita de la cámara de la compu). Si la cámara la tiene el fichador, el sistema se la pide y se la devuelve sola al terminar (16-nov). Si en unos 7 segundos no reconoce a nadie, o todavía no tiene la cara grabada, se elige el nombre de la lista. En el recibo de la cuenta del local: si quien lo autorizó lo hizo en la PC (cara o clave), se anota a esa persona sin preguntar de nuevo; si aceptó desde el celu, se pregunta quién está haciendo el recibo.',
        ...((admin || (typeof window !== 'undefined' && window.ADORNO_VERCOMO)) ? ['👁 VER COMO (16-nov, solo JP): desde el Hub → «Ver como» → «Entrar a Tesorería como …» se ve Tesorería tal cual la ve esa cuenta (sus pestañas, sus cajas y sus permisos), SOLO PARA MIRAR. Arriba dice «Viendo como … · solo lectura · Salir». No se graba nada: si tocás guardar, avisa que es solo para mirar. Sirve para revisar el PEDIDO DE PERMISO: si a esa cuenta algo le pide permiso, aparece la ventana «Esto necesita autorización» igual que a ella, con la lista real de quién se lo autorizaría (quién está en el local y quién no) y un cartel de «Ver como». No prende la cámara, y «Pedir a…» y «Autorizar con clave» solo muestran un cartel: no se manda ningún aviso ni se autoriza nada. Lo mismo con el recibo de la cuenta del local. «Registra quién» no se abre. No se suben ni borran archivos y Clodi no responde. La ⭐ caja predeterminada y la 🔔 campanita de esta PC no se tocan (Movimientos arranca en «Todas»). Si esa cuenta no tiene acceso a Tesorería, lo avisa y vuelve al Hub. «Salir» vuelve al Hub sin cerrar la sesión de JP. Vence sola a la hora.'] : []),
        'Si algo que necesitás no te aparece o te pide permiso, hablalo con JP: se cambia en el Hub, no hace falta tocar Tesorería.',
      ],
    },
    {
      icon: '🔐', titulo: 'Entrar una sola vez',
      desc: 'La sesión se comparte entre todos los módulos del sistema.',
      pasos: [
        'En el Hub, con el ícono 👤 de arriba, ingresás con tu usuario y podés tildar "Confiar en esta computadora".',
        'Con eso tildado, entrás a todos los módulos de ese equipo sin volver a escribir la clave.',
        'Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
        'En las computadoras de los locales, que usan varias personas, NO se tilda: cada módulo sigue pidiendo usuario y contraseña por separado.',
        'La sesión se cierra desde el Hub (👤 → Salir) y se cierra en todos los módulos. La computadora sigue marcada como de confianza hasta que lo apagues desde el Hub.',
        'Protección de la página (29-nov): Tesorería solo puede cargar programas de los lugares del sistema y solo puede mandar datos al servidor del sistema. Si alguien llegara a meter un programa ajeno, no podría sacar información a otro lado. Para la usuaria no cambia nada. Si alguna vez algo nuevo no carga (un botón que no hace nada, una librería que no aparece), avisale a JP: puede ser que haya que sumar ese lugar a la lista.',
      ],
    },
    {
      icon: '🧭', titulo: 'La barra de arriba',
      desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo. Tocando el nombre (Tesorería ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista.', 'Al lado van los apartados (Saldos, Movimientos, Recibos, Pendientes, Transferencias…): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre.', 'A la derecha: 🔔 Notificaciones y 🔄 Actualizar.', 'La versión (29-nov): en la pestaña del navegador dice el nombre del módulo y la versión, por ejemplo «Tesorería · Claudia Adorno · v171». Si tenés Tesorería instalada como app, lo mismo se ve en la barra de arriba de la ventana; si es una versión de prueba, agrega « · PRUEBA». Sirve para saber qué versión tenés cuando le avisás algo a JP.', 'En el celular: los apartados, las Notificaciones y Actualizar están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual.', 'Para hablarle a Clodi (15-nov): MANTENÉ APRETADO el micrófono (con el dedo, con el clic o con la barra espaciadora) mientras hablás, y al soltarlo se manda la pregunta. Ya no se corta solo a la mitad. Si no te escuchó, Clodi te lo dice y te explica qué hacer.', 'Clodi en el iPhone o el iPad (18-nov): el micrófono de Clodi abre el teclado. Se dicta con el 🎤 del teclado (abajo, al lado de la barra espaciadora) y se manda con «retorno» o la flecha. Así no pide el permiso del micrófono cada vez.', 'Clodi te lleva a otro módulo (19-nov): si lo que preguntás se hace en otro módulo (por ejemplo una factura de proveedor, que va en Compras), en la respuesta aparece el botón «Ir a Compras →» y al tocarlo entrás directo a ese módulo, en la pestaña que corresponde. Si le decís «llevame a…» (por ejemplo «llevame a Ventas»), Clodi termina de hablar y te lleva sola. Al llegar, la pestaña se abre sola aunque el módulo tarde un poco en cargar (Clodi vuelve a intentar hasta 20 segundos). Si en el otro módulo estabas a mitad de algo sin guardar y ese módulo lo avisa (por ejemplo un ticket armado en el POS), Clodi no te saca sola: te lo dice, y el botón «Ir a …» pregunta antes de salir.', 'AVISOS DE ERROR (16-nov): cuando algo no se pudo hacer, aparece un cartel rojo arriba a la derecha, debajo de la barra (no tapa los apartados), en castellano simple (por ejemplo «Tu usuario no tiene permiso para hacer esto» o «No hay conexión con el sistema. Revisá internet y probá de nuevo»). NO se cierra solo: se cierra con la ✕ de la derecha; si hay varios, aparece «Cerrar todos». Si el mismo error se repite, el cartel suma ×2, ×3. Los avisos de que falta un dato («Falta…», «Elegí…», «Poné…», «Completá…») también quedan fijos con la ✕. Abajo dice «Ver detalle técnico (para soporte)»: es el texto original, para pasárselo a JP si sigue pasando. Si una lista no carga, el aviso queda en la misma pantalla, y al pasar el mouse por encima se ve el detalle técnico. Los avisos de que algo salió bien («✓ Guardado…») siguen cerrándose solos.'],
    },
    {
      icon: '🤖', titulo: 'Clodi: listados y ocultarla',
      desc: '(16-dic) Clodi es el botón de abajo a la derecha. Le preguntás escribiendo o hablando, y contesta con lo que dice este manual.',
      pasos: [
        'Listados: pedile a Clodi un listado y te lo muestra en una tarjeta con los primeros renglones y los botones «Ver completo» (la tabla entera en otra ventana), «Excel» (baja el archivo) y «PDF» (abre la tabla lista para imprimir o «Guardar como PDF»). Si un listado no lo puede armar, te lo dice.',
        'Ocultarla: si no querés ver a Clodi, tocá el ojo tachado arriba de su panel; para volver a verla, tocá la pestañita del borde derecho.',
        'Se recuerda en cada equipo: si la ocultás en una computadora, queda oculta ahí también al volver a entrar, hasta que toques la pestañita. En los demás equipos se sigue viendo.',
      ],
    },
    {
      icon: '📊', titulo: 'Tablas tipo Excel',
      desc: '(19-nov) Todas las tablas del módulo (Movimientos, Mis comprobantes, Transferencias recibidas, Tenencias, la vista previa de un extracto) funcionan igual que en Excel, igual que en los demás módulos.',
      pasos: ['Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.', 'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.', 'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números.', 'Filtrar: el embudito a la derecha de cada título (siempre al costado, aunque la columna sea angosta) abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros (30-nov).', 'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.', 'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.', 'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.', 'En Movimientos, ordenar y filtrar desde los títulos actúa sobre los movimientos que se ven en esa página de la lista (el paginador de abajo elige cuántos por página). Para buscar en todos los movimientos se usan los filtros de arriba de Movimientos (cuenta, fechas, buscador), como siempre.', 'En Tenencias, al ordenar por una columna los renglones de «Subtotal» pasan todos al final de la tabla; al volver al orden original vuelven a su lugar. Al filtrar siguen a la vista y no se recalculan (la barrita lo avisa: «el total no se recalcula»).'],
    },
    {
      icon: '💰', titulo: 'Saldos',
      desc: oficina
        ? 'Saldos de todas las cuentas: cajas de los locales, bancos e inversiones.'
        : 'El saldo de la caja de tu local, siempre actualizado.',
      pasos: [
        'La ⭐ marca tu caja predeterminada: al abrir la app va directo a esa (se guarda en tu dispositivo).',
        'Tocá una cuenta para ver sus movimientos.',
        ...(oficina ? [
          '🏢 CUENTAS DE LA OFICINA: administracion@ (la compu de Marisa) y claudiaadorno@ (la de Analía) ven y cargan lo mismo que Marisa y Analía con su usuario personal: todas las cuentas menos PPI (inversiones de PPI las ve solo el admin), con las tenencias de las inversiones. Arriba, al lado de Tesorería, dice "Oficina". La 🔔 Notificaciones también se activa en esas compus: avisa cuando administración rechaza o pide corregir algo de la Caja Oficina.',
          'Las cards "Inversiones Pesos / Dólares" agrupan FIMA, Títulos y Plazo Fijo — tocá la flecha ▸ para el detalle.',
          'El saldo "real" lo informa el banco/MP con los bots; si un número parece viejo, mirá la fecha chiquita de actualización.',
        ] : []),
      ],
    },
    {
      icon: '📄', titulo: 'Movimientos',
      desc: 'Todos los ingresos y egresos de cada cuenta, con buscador.',
      pasos: [
        'Usá el buscador para filtrar por descripción, importe o destinatario.',
        'Las filas amarillas tienen una nota: el texto aparece en cursiva abajo de la descripción.',
        'Podés agregar o editar la nota de cualquier movimiento con el lápiz — la pantalla no se mueve al guardar.',
        ...(oficina ? ['Los botones de exportar descargan los movimientos filtrados en Excel (con Débitos y Créditos en columnas separadas, como el banco) o en PDF.', 'La grilla muestra de a 100 movimientos (se puede cambiar a 50, 250 o 500) con el paginador abajo de la tabla; ya no hay tope de 500 por rango de fechas.'] : []),
      ],
    },
  ];

  if (puedeCargar) {
    items.push({
      icon: '➕', titulo: 'Cargar movimiento',
      desc: 'Ingresos y egresos de caja que no vienen solos del sistema.',
      pasos: [
        '🤖 CLODI TE LO DEJA PREPARADO (1-dic): decile, por ejemplo, «cargá un egreso de 15.000 de la caja por café y azúcar, con factura» o «cargá un ingreso de 200.000 de cambio para la caja». Completa el formulario de Recibos (tipo, ' + (ve('tes.bancos') || ve('tes.operar_otros_locales') ? 'cuenta, ' : '') + 'importe, fecha, categoría, descripción y comprobante), resalta el botón y te muestra un resumen: revisalo y tocá Enviar en la tarjeta de Clodi (o 💾 Guardar en el formulario). Nada se graba hasta que tocás Enviar. Si es con factura o depósito, la foto la sacás vos en «Foto o PDF» antes de enviar. El recibo sigue igual que siempre: pide la autorización si corresponde y después se baja el PDF para firmar. Si algo no se puede (una cuenta que tu usuario no usa, una fecha futura, falta la descripción), Clodi te lo dice y no completa nada.',
        ...(ve('tes.transferir') ? ['🤖 Transferencias entre cuentas propias con Clodi: «pasá 500.000 de MP Locales al Galicia CC ARS» o «cargá el depósito del efectivo de la Caja Oficina en el Galicia». Te deja 🔄 Transferencia completa (origen, destino, importe y fecha). Solo la registra en Tesorería: no hace ninguna transferencia en el banco. Si las dos cuentas son de distinta moneda, te lo avisa.'] : []),
        '💵 RETIRO PARA SUELDOS (3-dic): cuando cargás un egreso de la caja con la categoría «Sueldos», Tesorería lo compara con el efectivo a pagar que calculó Colaboradores para ese local en el mes que se paga (hasta el día 15, el mes anterior; del 16 en adelante, el mes en curso), menos lo que ya se retiró para sueldos de ese mes. Si está bien aparece un cartel verde; si estás retirando de más, un cartel rojo te dice cuánto de más y al guardar te pregunta si lo cargás igual. Es solo un aviso: se puede seguir. Si la planilla todavía está en borrador o no existe, te lo dice.',
        'Elegí tipo (ingreso/egreso), importe, categoría y descripción. Tu caja ya viene preseleccionada. La descripción/observación es OBLIGATORIA (qué es, a quién se le pagó, comprobante): sin ella no se guarda.',
        'En egresos elegís el respaldo: 🧾 Recibo firmado (el circuito de siempre), 🧺 Factura/ticket o 🏦 Depósito bancario — en los dos últimos le sacás foto desde el celu y no requiere firma.',
        '🧾 COMPROBANTES EN EL LOCAL (13-dic): arriba se elige «⬇ Egreso» (salió plata de la caja) o «⬆ Ingreso» (entró plata). Para adjuntar la factura, el ticket o el depósito hay dos botones juntos: «📎 Adjuntar» (elegir la foto o el PDF; en el celu, sacarle foto) y «🖨️ Escanear». La factura se archiva sola en el OneDrive, en CONTABILIZAR › 1 - SIN CONTABILIZAR, y el depósito en RECIBOS Y RETIROS LOCALES del mes. En 📋 Movimientos, la cuenta del local ve solo Fecha, Descripción, Débitos, Créditos y Saldo (no las columnas Cuenta, Local y Canal, porque es siempre su caja). La cuenta del local ya no tiene el apartado «Saldos»: como tiene una sola caja, el SALDO aparece en Movimientos, en la barra de arriba, primero a la izquierda: una pastilla amarilla (roja si la caja queda en negativo), seguida de la cuenta, las fechas y el buscador. La franja de Movimientos / Ingresos / Egresos / Neto no se muestra en la vista del local.',
        '➕ CARGAR MOVIMIENTO DE ADMINISTRACIÓN (14-dic): el formulario que ve administración (con ⬆ Ingreso, ⬇ Egreso y 🔄 Transferencia, y la casilla Cuenta) tiene la misma estética que el de los locales: casillas en pastilla y, cuando el egreso lleva factura o depósito, los botones «📎 Adjuntar» y «🖨️ Escanear» uno al lado del otro en lugar del recuadro «Seleccionar archivo». Funciona igual que antes: la factura se archiva sola en CONTABILIZAR › 1 - SIN CONTABILIZAR y el depósito en RECIBOS Y RETIROS LOCALES del mes.',
        '🖨️ ESCANEAR EL RECIBO FIRMADO (14-dic): el recibo que ya firmaron se escanea desde el mismo lugar, sin mandarlo por mail. En Comprobantes, abajo, en «Mis comprobantes», el recibo que dice «✍ Falta que vuelva firmado» tiene el botón «🖨️ Escanear firmado»: se pone la hoja firmada en el escáner (boca abajo), se toca el botón y listo, se manda solo. Queda como «⏳ Escaneo enviado» y en unos minutos pasa a «✔ Firmado». El sistema revisa el código QR de la hoja: si escanearon otro papel o el QR no se lee, avisa «↩ El escaneo no sirvió» con el motivo y hay que escanearlo de nuevo. El botón aparece solo en las computadoras que tienen el escáner conectado; desde el celular o una compu sin escáner se sigue mandando por mail a claudiaadornosrl@gmail.com, como siempre.',
        '🖨️ ESCANEAR (13-dic): en 🧺 Factura / ticket y en 🏦 Depósito, al lado de «📎 Adjuntar» está el botón «🖨️ Escanear». Poné el ticket en el escáner boca abajo, tocá Escanear y elegí 1 cara o 2 caras: en unos segundos el PDF queda adjunto solo, con su miniatura, y después guardás como siempre. Si ponés varias hojas, van todas en un solo PDF. Si no es el que querías, escaneá de nuevo o elegí otro archivo: reemplaza al anterior. También está en ✏️ Corregir, para volver a subir un archivo rechazado. El botón de elegir una foto o un archivo sigue igual.',
        'El botón Escanear aparece solo en las computadoras que tienen el escáner conectado (se conecta una vez desde Clientes › Correo, con la impresora 🖨️). Si el navegador pide permiso para la carpeta, tocá «Permitir en todas las visitas». Tienen que estar prendidos el escáner y la computadora donde está enchufado. En los celulares no aparece: ahí se usa la foto.',
        'Apenas elegís la foto o el PDF (o lo escaneás) aparece una miniatura debajo, una por cada página si tiene varias: miralá antes de guardar, tiene que ser el ticket o la factura de ESE movimiento. Si adjuntás por error un recibo del sistema (dice MOV-…), el módulo te lo avisa en rojo.',
        'Qué tipos ves (⬆ Ingreso, ⬇ Egreso, 🔄 Transferencia), qué respaldos (🧾 Recibo, 🧺 Factura, 🏦 Depósito, ∅ Sin respaldo) y en qué cuentas podés cargar lo decide el Hub (ver "Qué ves y qué podés hacer"). Hoy: las vendedoras y la cuenta del local tienen el formulario simple 🧺 Comprobantes (egreso de la caja de su local con foto de factura/ticket o del depósito, y el estado de lo que subieron: rechazado → 📎 Volver a subir); la cuenta del local además tiene "⬆ Ingreso a la caja 🔐", que pide permiso (lo autoriza la encargada o la cajera mirando a la cámara, desde el celu o con su usuario y clave); encargadas y cajeras cargan ingresos, egresos y recibos en la caja de su local; Oficina carga en todas las cuentas menos PPI y transfiere entre cuentas.',
        '🔐 RECIBOS DESDE LA CUENTA DEL LOCAL (alcorta@ / unicenter@): en Comprobantes también aparece "🧾 Recibo firmado". Se completa fecha, importe, categoría y descripción y se toca "🔐 Emitir recibo": lo autoriza quien tenga «Hacer un recibo» habilitado en el Hub para ese local (la encargada, la cajera o administración). 1) La cámara de la PC, en segundo plano (prendida en todo el sistema desde el 15-nov): no se ve el video; aparece «Un momento…» y, si reconoce adelante de la compu a la encargada o la cajera, «✓ Autorizado por …» y queda autorizado con su nombre. Si en unos 7 segundos no reconoce a nadie que pueda autorizar, si en el local nadie tiene la cara grabada o la PC no tiene cámara, pasa sola al aviso al celu o a la clave. Los 7 segundos se cuentan recién con la cámara abierta. CÁMARA Y FICHADOR (16-nov): en las compus de los locales y de la oficina el fichador tiene la cámara tomada todo el día; cuando hace falta, el sistema le pide que la suelte, la usa y al terminar le avisa que siga (tarda 1 o 2 segundos más). Si igual dice «La cámara está ocupada por otro programa», pausá el fichador desde su ícono al lado del reloj y probá de nuevo. Si en cambio sale el cartel «Chrome no deja que el sistema le pida la cámara al fichador» (o la pastilla «Chrome te va a preguntar…»), lo que falta es un permiso de Chrome en esa compu: tocá «Permitir» en el cartelito de Chrome, o el candado al lado de la dirección → «Aplicaciones en el dispositivo» → «Permitir». Se hace una sola vez por compu (19-nov). 2) "Pedir a…" le manda un aviso al celu con Aceptar / Rechazar a quien esté en la lista del local (se espera hasta 3 minutos; "Pedirle a otra persona" cambia). 3) Si no tiene el celu: pone acá su usuario y clave (si su cuenta pide el código del celu, lo pide). Después se baja el PDF, se firma y se manda por mail como siempre.',
        'Lo que se autoriza es ESE recibo: el importe, la caja y la descripción quedan fijos en la autorización y la base graba exactamente eso. La autorización vale 10 minutos y sirve para un solo recibo. En "📋 Mis comprobantes" se ve el recibo con quién lo autorizó y cómo (con la cara, desde el celu o con su clave), su estado (falta bajar el PDF, falta que vuelva firmado, firmado) y el botón 📄 PDF para volver a bajarlo. El PDF dice abajo de "Firma autorizante" quién lo autorizó en el sistema. Las vendedoras con su usuario personal no hacen recibos (Oculta en el Hub).',
        'El respaldo elegido manda para todos los usuarios: si admin u Oficina cargan un egreso de una caja con "Recibo firmado", también sale el PDF con QR para imprimir y firmar. "∅ Sin respaldo" lo tiene quien opera bancos y Mercado Pago (hoy Oficina): es el default en cuentas de banco/MP; en cajas el default es recibo.',
        ...(ve('tes.transferir') ? ['🏢 OFICINA (Marisa, Analía y las cuentas de la oficina administracion@ / claudiaadorno@) carga ⬆ ingresos, ⬇ egresos y 🔄 transferencias en cualquier cuenta menos PPI, y emite 🧾 recibos firmados directo, sin pedir autorización. Todo queda a nombre del usuario con el que se cargó. La transferencia entre cuentas graba las dos puntas juntas (sale de una y entra en la otra): si algo falla no queda ninguna a medias.'] : []),
        ...(ve('tes.corregir_anular') ? ['✏️ Corregir / ✗ Anular: aparecen en los comprobantes manuales todavía no controlados de las cuentas en las que podés cargar (según el Hub, «Corregir o anular un comprobante no controlado»). Lo que ya volvió firmado o administración controló no se toca: se avisa con ⚠️.'] : []),
        'Las facturas y los comprobantes de depósito se guardan solos en el OneDrive (cada hora): la factura entra a CONTABILIZAR / 1 - SIN CONTABILIZAR y el depósito al archivero del mes. No hace falta mandar nada por mail.',
        'Si administración rechaza el archivo (foto equivocada, ilegible) te llega un aviso y el movimiento muestra "↩ Volver a subir": tocá ✏️, adjuntá el archivo correcto y listo.',
        '👤 Pago a Nora (cubre días en Alcorta o Unicenter): egreso de tu caja con la categoría "Pago Nora" y recibo firmado. Aparece el recuadro 📅 "Días que cubre este pago": cargá desde / hasta (inclusive) y cuántos días trabajó. Esos días deciden el MES de la liquidación de sueldos (no la fecha en que le pagaste) y tu caja decide el LOCAL. Si una semana cruza de mes, el sistema la reparte sola entre los dos meses.',
        'Si te equivocaste en los días, tocá ✏️ en el movimiento y corregilos: se puede aunque el recibo ya esté firmado.',
      ],
    });
    // (14-dic, JP) el apartado «Pendientes de firma» se sacó: el seguimiento está en Documentos y el recibo se maneja desde Movimientos
    if (hubOk ? _hubTabVisible('movimientos') : true) items.push({
      icon: '✍️', titulo: 'Recibos sin firmar (ya no hay apartado «Pendientes de firma»)',
      desc: 'El apartado «Pendientes de firma» se eliminó el 14-dic: el seguimiento de los recibos firmados está en el módulo Documentos. Lo que se hacía ahí se hace desde Movimientos.',
      pasos: [
        'En Movimientos, el recibo que todavía no volvió firmado tiene la etiqueta «⏳ Sin firmar». A la derecha del renglón están los botones: 📄 vuelve a descargar el PDF, ✏️ lo corrige y 🗑 lo anula (o ⚠️ avisar a administración si tu usuario no corrige).',
        '🖨️ ESCANEAR EL FIRMADO DESDE MOVIMIENTOS: en las compus con escáner, al lado del 📄 aparece 🖨️. Poné el recibo firmado boca abajo y tocalo: se manda solo, la etiqueta pasa a «⏳ Escaneo enviado» y en unos minutos a «✓ Firmado». Si el QR no se lee o es otro papel, queda «↩ El escaneo no sirvió» (el motivo aparece al pasar el mouse) y se escanea de nuevo.',
        'Sin escáner, sigue valiendo mandarlo por mail a claudiaadornosrl@gmail.com: el sistema lo procesa solo leyendo el código QR.',
        '↩ RECHAZADO: si administración rechaza un recibo, en Movimientos aparece la etiqueta roja «↩ Rechazado» con el motivo al pasar el mouse. Se corrige con ✏️ o se anula con 🗑. Anular pide un motivo obligatorio; si ya imprimiste el papel, rompelo.',
        '🖨 IMPRIMIR el recibo NO lo traba: se puede corregir o anular hasta que vuelve firmado o administración lo controla. Si lo corregís después de imprimirlo, el papel deja de servir: rompelo e imprimí de nuevo.',
        '🔁 CAMBIAR EL TIPO: al corregir podés pasar el comprobante entre 🧾 Recibo, 🧺 Factura y 🏦 Depósito. Al pasarlo a factura o depósito hay que adjuntar la foto y deja de llevar firma; al pasarlo a recibo pasa a llevar firma.',
      ],
    });
  }

  if (vePagos) {
    items.push({
      icon: '📅', titulo: 'Pagos pendientes',
      desc: 'La agenda de pagos: impuestos, proveedores, empleados, socios. Reemplaza la hoja "Pendientes" del Libro Bancos.',
      pasos: [
        '🤖 CLODI TE LO AGENDA (1-dic): decile, por ejemplo, «agendame el monotributo de 85.000 que vence el 20» o «cargá un pendiente a Textil Sur de 1.200.000 para el viernes, por transferencia». Abre «+ Nuevo pago pendiente» completo: importe, moneda, vencimiento, categoría, medio de pago, concepto, a quién, local y si se repite. Si nombrás un proveedor, lo busca en el listado y lo vincula (si hay varios parecidos o no lo encuentra, te avisa para que lo elijas vos). Revisalo y tocá Enviar en la tarjeta de Clodi (o «Crear»). No paga nada: solo lo agenda. Clodi no marca pagos como pagados, no los edita ni los cancela.',
        'Al cargar elegís la categoría (Impuestos / Proveedores / Empleados / Socios / Otros) y el segundo desplegable trae el listado real: impuestos del catálogo, proveedores de Dragonfish (buscás por nombre o CUIT), empleadas con su cuota de préstamo.',
        'Con ➕ agregás un ítem nuevo al catálogo y con 🗑 lo das de baja. Lo mismo para los locales de pago.',
        'Recurrentes: si ponés cantidad de cuotas, se generan TODAS juntas con sus vencimientos ("CUOTA i DE n"); sin cantidad, se renueva sola al pagarla.',
        'Cuotas: con el filtro "Pendientes" ves todas las que faltan pagar. Si corregís una cuota (importe, concepto, fecha, medio…), el sistema pregunta si aplicar el mismo cambio a las cuotas siguientes: Aceptar = a todas (si cambiaste la fecha, las siguientes se corren mes a mes desde esa); Cancelar = solo a esa. Al cancelar una cuota también pregunta si cancelar las que siguen. También podés convertir un pago ya cargado en cuotas: editalo, tildá Recurrente y poné la cantidad de veces.',
        'Los préstamos y adelantos aceptados en Colaboradores entran solos: el desembolso y las cuotas por banco (solo capital) se crean automáticamente.',
        '↩ Volver a pendiente: si algo figura pagado por error (el bot matcheó mal, o se tildó de más), abrilo con "Ver" y usá el botón "↩ Volver a pendiente" — se deshace la marca, se desengancha del movimiento del banco y queda registrado quién lo deshizo.',
        'Ojo con proveedores de importe fijo mensual: si el bot no está seguro de que un pago viejo corresponda a la factura nueva, la deja "por confirmar" en vez de pagarla — confirmala vos.',
        'Cuando el bot del banco detecta la transferencia, el pago se marca PAGADO solo (matchea por CUIT, importe y fecha ±7 días). Si el sistema no está seguro, queda "por confirmar" y lo confirmás o rechazás vos.',
        'Filtros arriba: Pendientes / Solo pagados / Todos, y orden por vencimiento, importe o proveedor.',
        'Los botones de Excel y PDF (al lado del +) bajan exactamente lo que estás viendo: mismos filtros, buscador, orden y grupos de vencimiento. En los pagos en partes figura lo que falta pagar.',
        'Formulario del pago: arriba, en la franja naranja, el importe, la moneda y el vencimiento; abajo categoría, medio de pago, proveedor o impuesto, concepto y destinatario. Recurrente, En partes, Espera mercadería, Notas y Local son botones: tocalos para activarlos (se ponen naranjas) y aparecen sus opciones.',
        'Pagos en partes (anticipo + saldo): al cargar un pago nuevo tocá el botón "🧩 En partes"; en uno ya cargado, abrilo y tocá "Dividir en partes". Las partes se ven como una línea de tiempo: verde las pagadas, naranja la próxima, gris punteado las que siguen. Cargás cada parte con su importe (o %) y su fecha; el pendiente queda en un solo renglón con la barra de avance ("30% pagado · falta $X") y NO desaparece hasta que se paga la última parte. Cada parte se concilia sola con el banco como cualquier pendiente y entra en el aviso de vencimientos. Para registrar un pago, ➕ Pago (o abrí la ficha) → "Registrar pago" en la parte que corresponda, con el importe real: si pagaste menos, lo que falta queda como una parte nueva; si tildás "Es el último pago", el pendiente se cierra aunque quede diferencia. El total es editable (editá el importe del pendiente) y las partes que faltan se pueden rehacer.',
        'Mercadería pagada por adelanto: al cargar (o editar) el pago tocá el botón "🚚 Espera mercadería". Mientras no se pague es un pendiente como cualquier otro (lleva la etiqueta 🚚 ESPERA MERCADERÍA). Cuando se paga —a mano o porque lo detectó el banco— NO sale de Pendientes: pasa al grupo rosa "🚚 Pagados · falta la mercadería" y no suma en "A pagar". Cuando llega la mercadería tocá "🚚 Llegó" en el renglón (o "🚚 Llegó la mercadería" adentro de la ficha): recién ahí sale de Pendientes y queda registrado quién lo marcó y cuándo. Si se tildó por error, abrí la ficha y usá "↩ No llegó". Si la mercadería llega antes de pagar, también se puede marcar: queda como un pago pendiente común. Si el pago YA estaba pagado cuando te enteraste de que la mercadería llega después: arriba, en el filtro de estado, elegí "Solo pagados" (o "Mostrar todos"), abrí el pago, tocá "🚚 Espera mercadería" y "Actualizar": vuelve a Pendientes, al grupo rosa, hasta que toques "🚚 Llegó".',
        'Rango de fechas (Vence ... a ...): muestra solo los pagos que vencen entre esas dos fechas. Podés completar una sola (solo "desde" o solo "hasta"); la ✕ lo quita. Se combina con los demás filtros y con el buscador.',
        'Buscador: escribí tranquila la palabra entera — busca cuando dejás de tipear (medio segundo) o al apretar Enter.',
        'Todos los días a las 8 le llega a JP el aviso de lo que vence hoy y el próximo día hábil.',
        '💙 PAGOS POR MERCADO PAGO CON FIRMA DE JP (4-dic, EN PREPARACIÓN: por ahora lo ve solo JP y está en modo prueba, no mueve plata ni manda nada a Mercado Pago todavía). Arriba de Pendientes aparece la franja celeste «Pagos por Mercado Pago». Cómo funciona: (1) Cuentas de cobro: a cada proveedor se le carga a dónde cobra (CBU o CVU de 22 números, titular y CUIT del titular); el sistema revisa que el número sea válido y marca si la cuenta es de OTRO titular distinto del proveedor. Toda cuenta nueva o cambiada queda esperando y la aprueba o rechaza solo JP; sin aprobar no se puede usar. (2) Mandar a la bandeja: en los pagos pendientes por transferencia en pesos aparece el botón «MP»; se elige la fecha en que tiene que salir y queda en la bandeja esperando la firma. Los pagos se van sumando de a uno, no hay que armar lotes. (3) Firma: solo JP autoriza. Entra a «Revisar y autorizar», ve todo junto (vencidos sin autorizar, para hoy, programados y ya autorizados), tilda, ve el total y confirma una sola vez. Si un pago se venció sin firma, el sistema avisa y pregunta si lo pasa para hoy («Pagarlo hoy»), o se puede reprogramar o sacar. Los programados quedan autorizados y salen solos el día indicado. (4) «Fecha» cambia el día y «Sacar» lo quita de la bandeja (el pago sigue en Pendientes). JP elige de qué cuenta de Mercado Pago salen y un tope por día. Si el pago cambió de importe después de cargarlo a la bandeja, no se puede firmar: hay que sacarlo y mandarlo de nuevo. (5) Altas de proveedores (desde el 1-ene-2027): cuando administración carga un proveedor nuevo en Compras, a JP le aparece en la misma franja el botón «Altas de proveedores» con los datos de ARCA; lo autoriza o lo rechaza (rechazar pide el motivo y deja al proveedor inactivo). Hasta que JP no autoriza, a ese proveedor no se le puede emitir una orden de pago.',
      ],
    });
  }
  if (veBots) {
    items.push({
      icon: '🤖', titulo: 'Bots',
      desc: 'Los robots que traen la información de los bancos: Galicia, Mercado Pago y PPI.',
      pasos: [
        'Ves el estado de cada bot: cuándo corrió por última vez y si terminó bien.',
        '"Ejecutar ahora" lo pone en cola — tarda unos minutos en arrancar.',
        'Mientras un bot está trabajando, la fila se pone celeste, el robot se mueve y dice "Corriendo ahora" con una barra; la pantalla se actualiza sola cada 15 segundos hasta que termina.',
        'Si un bot falla o se atrasa, a JP le llega una alerta automática — no hace falta vigilarlos.',
      ],
    });
  }

  // (22-sep) Para TODAS las usuarias, cajeras y encargadas · (14-nov) según el Hub («Ver transferencias»)
  if (!hubOk || _hubTabVisible('transferencias')) items.push({
    icon: '💸', titulo: 'Transferencias recibidas',
    desc: 'Lo que entra al CVU/alias de Mercado Pago de la empresa (la cuenta madre, que las cuentas colaboradoras no ven).',
    pasos: [
      '📅 DESDE EL 1 DE ENERO DE 2027 ESTE APARTADO DESAPARECE (14-dic): las transferencias recibidas pasan a mirarse en el POS, en el mostrador. Ese día la pestaña 💸 deja de verse sola en Tesorería, para todos los perfiles, y Clodi ya no busca transferencias desde acá. Hasta el 31 de diciembre funciona como siempre.',
      '🤖 PREGUNTALE A CLODI (1-dic): «¿entró una transferencia de 45.000?» (y la hora del comprobante del cliente, si la tenés). Te dice si hay una transferencia libre de ese importe en las últimas 48 horas, con la hora y el código, te abre esta pestaña y te resalta el botón ✔ Es mía de la que más se acerca a esa hora. Si no hay, te dice las de importe parecido. Reclamarla («✔ Es mía») la tocás vos: Clodi solo consulta.',
      'Muestra las transferencias LIBRES de las últimas 48 horas (las reclamadas y las más viejas desaparecen de la lista; el movimiento sigue en Tesorería). No manda notificaciones: entrás cuando el cliente te dice que transfirió. Los cobros por QR y Point NO aparecen acá: esos ya los ven en su cuenta de MP.',
      'Mercado Pago no informa QUIÉN transfirió: compará importe y hora con el comprobante que muestra el cliente. El código de la pestaña es el mismo que figura en su comprobante.',
      'Si el cliente dice que ya transfirió y no aparece, tocá "🔄 Verificar ahora": consulta MP en el momento (unos segundos). Las transferencias también entran solas cada 15 minutos.',
      'Antes de entregar, tocá "✔ Es mía" y anotá el cliente o qué se llevó. Queda registrada a nombre de tu local y DESAPARECE de la lista para todos: el otro local ya no la ve. Si el cliente dice que transfirió y no la encontrás, puede que otro local ya la haya reclamado: hablá con ellos antes de entregar.',
    ],
  });

  if (admin) {
    items.push({
      icon: '🔐', titulo: 'Solo admin',
      desc: 'Herramientas exclusivas de administración.',
      pasos: [
        // (15-nov) también para el admin sale del Hub: lo de un apartado apagado (Clau) no se menciona
        ...(ve('tes.ppi') ? ['PPI (inversiones bursátiles): hoy solo lo ven los dueños (en el Hub, «Inversiones PPI» Oculta para los demás perfiles).'] : []),
        'Los accesos de cada usuaria se manejan en el Hub → 👤 → Permisos (perfil, funciones, locales y apartados).' + (ve('tes.bancos') ? ' Las cuentas de banco y las categorías se editan acá.' : ''),
      ],
    });
  }

  // (14-nov) Saldos y Movimientos solo para quien tiene esas pestañas según el Hub
  if (hubOk) return items.filter(s => !((s.titulo === 'Saldos' && !_hubTabVisible('dashboard')) || (s.titulo === 'Movimientos' && !_hubTabVisible('movimientos'))));
  return items;
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Tesorería</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#b45309;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #b45309;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#7c2d12;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#fef3c7;border-left:4px solid #d97706;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#92400e;}`;
  document.head.appendChild(css);

  const tabs = document.getElementById('tabs');
  if (tabs) {
    const b = document.createElement('button');
    b.title = 'Manual';   // (13-oct) mismo formato que el resto de la cabecera: ícono + nombre al pasar el mouse
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg><span class="lb">Manual</span>';
    b.onclick = (ev) => { ev.stopPropagation(); tabs.classList.remove('open'); abrirManual(); };
    tabs.appendChild(b);
  }
})();

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
