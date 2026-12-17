<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Electricidad, señales y diagramas de automatización
      p(data-aos="fade-left") La integración se apoya en dos lenguajes técnicos, el de las señales eléctricas que intercambian los dispositivos y el de los diagramas que documentan el sistema. Ambos se desarrollan en este capítulo.
      Separador
      //- Inicio Tema2.1
      .row
        #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.1 Electricidad, electrónica aplicada y variables de control
      p(data-aos="fade-left") Integrar dispositivos de distintos fabricantes exige comprender cómo se comunican eléctricamente, es decir, qué tipo de señal entrega un sensor, qué señal recibe un actuador, cómo se separan los circuitos de control y de potencia, y cómo se convierte una corriente de 12 mA en un valor de presión que el controlador pueda usar. Este tema presenta esos fundamentos.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Variables eléctricas y tipos de señales
      //- Título nivel 3 - Imagen
      .row.justify-content-center.align-items-center.mb-5        
        .col-12.col-sm-9.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t2/img1.png", data-aos="zoom-in", style="width: 100%; max-width: 500px;")
        .col-12.col-lg-7(data-aos="fade-left")
          p.mb-4 Las variables eléctricas básicas son la tensión (V), la corriente (A), la resistencia (Ω), la potencia (W) y, en corriente alterna, la frecuencia (Hz) y el factor de potencia. En un sistema automatizado se interpretan en dos contextos. En el circuito de potencia, para verificar que un motor recibe la tensión correcta y consume la corriente nominal de su placa; y en el circuito de control, para verificar que una entrada del PLC recibe 24 V c.c. cuando un sensor se activa o que un lazo analógico entrega la corriente esperada.
          .d-flex.align-items-start
            img.d-none.d-lg-block.me-3(src="@/assets/curso/temas/bg/lineas.svg", style="width: 100%; max-width: 90px;", alt="")
            p.mb-0 Una señal digital o discreta tiene solo dos estados: presencia o ausencia de tensión, por ejemplo 0 V o 24 V c.c. Proviene de pulsadores, finales de carrera, sensores inductivos, flotadores y contactos auxiliares, y controla bobinas de contactores, electroválvulas y pilotos. Una señal analógica varía de forma continua dentro de un rango y representa la magnitud de una variable. Las normalizadas más comunes son 4–20 mA y 0–10 V. La señal de 4–20 mA se prefiere en campo porque no pierde exactitud con la longitud del cable y porque permite detectar un cable roto, ya que un valor por debajo de 4 mA indica falla. Además, muchos dispositivos entregan señales digitales de datos mediante protocolos de comunicación.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 6.
                  span  Tipos de señales en automatización
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 30%") Tipo de señal
                        th(style="width: 30%") Valores típicos
                        th(style="width: 40%") Dispositivos
                    tbody
                      tr
                        td Digital de entrada
                        td 0 / 24 V c.c.
                        td Pulsadores, flotadores, sensores inductivos
                      tr
                        td Digital de salida
                        td 0 / 24 V c.c. o contacto de relé
                        td Bobinas de contactor, electroválvulas, pilotos
                      tr
                        td Analógica de corriente
                        td 4–20 mA
                        td Transmisores de presión, nivel, temperatura
                      tr
                        td Analógica de tensión
                        td 0–10 V
                        td Referencia de velocidad de variadores
                      tr
                        td Pulsos
                        td Frecuencia proporcional
                        td Caudalímetros, medidores de energía
                      tr
                        td Comunicación
                        td Protocolo digital
                        td Sensores Modbus, dispositivos inteligentes
            //- FinTabla
            p(data-aos="fade-left") Las señales de control son de baja energía y transportan información u órdenes; las señales de potencia entregan la energía que mueve las cargas. Se separan física y eléctricamente; por ejemplo, el PLC envía una señal de 24 V a la bobina de un contactor (control), y el contactor conecta los 220 V trifásicos al motor (potencia). Esta separación protege la electrónica, facilita el mantenimiento y reduce el ruido eléctrico. Por eso en los tableros los circuitos de control y de potencia se canalizan y se identifican por separado.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Escalamiento, adquisición de datos y medición de variables eléctricas
      //- Título nivel 3 - Imagen
      p.mb-5(data-aos="fade-left") Las variables de control son las magnitudes que el sistema mide o manipula; al integrar, se clasifican como entradas o salidas, digitales o analógicas, y se asignan a un canal y una dirección del controlador. El escalamiento convierte el valor bruto que recibe el controlador en unidades de ingeniería. Por ejemplo, si un transmisor de 0 a 10 bar entrega 4 mA a 0 bar y 20 mA a 10 bar, el valor en bar se calcula con la ecuación de la recta. La adquisición de datos es el proceso de muestrear las señales, convertirlas a digital mediante un convertidor analógico-digital, escalarlas y registrarlas a una frecuencia definida.
      .row.justify-content-center.mb-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-3.rounded-4
          p.fw-bold Ejemplo resuelto
          p Un módulo de entradas analógicas convierte 4–20 mA en un número entero de 0 a 27.648. Un transmisor de nivel de 0 a 3 m entrega una lectura de 13.824 cuentas. Valor escalado: 13.824 / 27.648 × 3 m = 1,5 m. En corriente, corresponde a 4 + (13.824 / 27.648) × 16 = 12 mA. Si el módulo lee 0 cuentas de forma persistente, el nivel no es cero: lo más probable es que la señal esté por debajo de 4 mA por cable roto o transmisor sin alimentación.
      p(data-aos="fade-left") La verificación usa el multímetro para tensiones, continuidad y resistencias; la pinza amperimétrica para corrientes de motores sin abrir el circuito; el calibrador de lazo para simular o medir 4–20 mA; el megóhmetro para el aislamiento de motores y cables; y el analizador de redes para potencia, factor de potencia y armónicos. Toda medición en circuitos energizados exige instrumentos con la categoría de medición adecuada y los elementos de protección personal requeridos.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Integración de sensores y actuadores
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Integrar un sensor o un actuador implica verificar su compatibilidad eléctrica con el controlador (tipo de señal, tensión, corriente, lógica PNP o NPN en sensores discretos), cablearlo según el plano, configurar el canal del controlador, escalarlo, probarlo y documentarlo. Un sensor PNP entrega tensión positiva cuando se activa y se conecta a entradas tipo sumidero; un sensor NPN conecta a negativo y requiere entradas tipo fuente; confundirlos es una causa frecuente de fallas en la puesta en marcha.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 7.
                  span  Compatibilidad de sensores discretos PNP y NPN
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 25%") Tipo de sensor
                        th(style="width: 37%") Qué entrega al activarse
                        th(style="width: 38%") Tipo de entrada del controlador
                    tbody
                      tr
                        td PNP
                        td Tensión positiva (+24 V) hacia la carga
                        td Entrada tipo sumidero (común a 0 V)
                      tr
                        td NPN
                        td Conexión a 0 V de la carga
                        td Entrada tipo fuente (común a +24 V)
            //- FinTabla
            .row.justify-content-center(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5  Figura 4.
                  span Recorrido de una señal desde el sensor hasta el actuador
                figure.mb-0.text-center
                  img.mx-auto(src="@/assets/curso/temas/t2/img2.png", alt='Diagrama de flujo de cinco etapas que comprende sensor, acondicionamiento, adquisición, lógica de control y salida hacia los actuadores.', data-aos="zoom-in", style="width: 900px;")
      Separador
      //- Inicio Tema2.2
      .row
        #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 2.2 Diagramas de automatización industrial
      p(data-aos="fade-left") Los diagramas son el lenguaje común de quienes diseñan, instalan, integran y mantienen un sistema automatizado. Permiten saber qué equipos existen, cómo se conectan, qué variable controla cada lazo y por dónde pasa cada cable. Integrar sin interpretar correctamente los diagramas conduce a errores de conexión costosos y peligrosos.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Características, simbología y nomenclatura de los diagramas
      //- Título nivel 3 - Imagen
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Un diagrama de automatización es normalizado, porque usa símbolos y nomenclaturas acordadas; preciso, porque cada elemento tiene una identificación única; coherente, porque la misma identificación aparece en todos los planos donde está el elemento; y actualizado, porque refleja la instalación real. Cada plano incluye un rótulo con el proyecto, el número de plano, la revisión, la fecha y los responsables, y una leyenda de símbolos.
        .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.rounded-3(src="@/assets/curso/temas/t2/img3.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4(data-aos="fade-left")
          .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
            .mb-3.d-flex.justify-content-start
              img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
            p.mb-0 La simbología de instrumentación sigue la norma ANSI/ISA-5.1, que define las burbujas de los instrumentos, las líneas de señal y el sistema de identificación por letras, en el que la primera letra indica la variable (T temperatura, P presión, L nivel, F caudal) y las siguientes la función (T transmisor, I indicador, C controlador, V válvula, S interruptor, A alarma). 
      p(data-aos="fade-left") Así, TT-101 es un transmisor de temperatura del lazo 101 y FV-205 una válvula de control de caudal del lazo 205. Los planos eléctricos usan la simbología de la norma IEC 60617 o equivalentes, y los neumáticos e hidráulicos la de la norma ISO 1219.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 8.
                  span  Nomenclatura de instrumentos según ISA-5.1
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 24%") Identificación
                        th(style="width: 38%") Significado
                        th(style="width: 38%") Ejemplo agropecuario
                    tbody
                      tr
                        td TT-101
                        td Transmisor de temperatura, lazo 101
                        td Temperatura de la leche en el tanque
                      tr
                        td TIC-101
                        td Indicador y controlador de temperatura
                        td Control del enfriamiento
                      tr
                        td PT-201
                        td Transmisor de presión
                        td Presión de la red de riego
                      tr
                        td LSL-301
                        td Interruptor de nivel bajo
                        td Protección de la bomba contra marcha en seco
                      tr
                        td FV-401
                        td Válvula de control de caudal
                        td Dosificación de fertilizante
            //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Diagramas de proceso, lazos de control y planos eléctricos, neumáticos e hidráulicos
      //- Título nivel 3 - Imagens
      .row.align-items-center(data-aos="fade-right")
        .col-lg-8.order-2.order-lg-1
          p El diagrama de flujo de proceso (PFD) representa de forma simplificada la secuencia de operaciones y los equipos principales, con sus corrientes y condiciones de operación, sin detallar la instrumentación. El diagrama de tuberías e instrumentación (P&ID) detalla tuberías, equipos, válvulas, instrumentos y lazos de control, y es el documento principal para integrar la instrumentación. Leer un P&ID consiste en seguir el recorrido del fluido, identificar cada instrumento por su etiqueta y reconocer qué variable mide y qué elemento final controla.
          .row.g-0.align-items-stretch.bg-color-2.mb-4 
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/t2/img4.png", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 Un lazo de control en un P&ID se representa por un conjunto de instrumentos con el mismo número, que incluye el transmisor que mide, el controlador que decide y la válvula o el actuador que ejecuta, unidos por líneas de señal. Identificar los lazos permite saber qué variables están controladas automáticamente, cuáles solo se indican y cuáles tienen alarmas o enclavamientos de seguridad.
          p Los planos eléctricos incluyen el diagrama unifilar de distribución, los esquemas de potencia de motores, los esquemas de control, los diagramas de conexión de entradas y salidas del PLC y los planos de borneras. Los planos neumáticos e hidráulicos representan la fuente de fluido, la unidad de mantenimiento, las válvulas distribuidoras y los actuadores; en los electroneumáticos, cada bobina de electroválvula se identifica igual en el plano eléctrico y en el neumático, lo que permite seguir la acción de principio a fin.
        .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/t2/img5.png", data-aos="zoom-in", style="width: 100%; max-width: 350px;").mx-auto
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-3.rounded-4
          p.fw-bold Para reflexionar
          p Conviene preguntarse, al recibir un juego de planos: ¿la revisión es la vigente?, ¿cada instrumento del P&ID aparece también en el listado de señales y en el esquema de conexiones?, ¿las etiquetas coinciden en todos los documentos? Una diferencia entre planos es una pregunta que debe resolverse antes de conectar.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 9.
                  span  Documentos de un proyecto de integración y su uso
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 32%") Documento
                        th(style="width: 34%") Contenido
                        th(style="width: 34%") Uso en la integración
                    tbody
                      tr
                        td Diagrama de flujo de proceso
                        td Etapas y equipos principales
                        td Entender el proceso
                      tr
                        td P&ID
                        td Instrumentos, lazos y válvulas
                        td Identificar señales y lazos
                      tr
                        td Diagrama unifilar
                        td Distribución eléctrica y protecciones
                        td Planear la alimentación
                      tr
                        td Esquema de control y de E/S
                        td Conexiones al PLC
                        td Cablear y direccionar
                      tr
                        td Plano de borneras
                        td Bornes y marquillas
                        td Conectar y verificar
                      tr
                        td Plano neumático o hidráulico
                        td Válvulas y actuadores
                        td Relacionar bobinas y movimientos
            //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Estándares técnicos e interpretación
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Interpretar diagramas exige un orden: revisar el rótulo y la revisión vigente, leer la leyenda de símbolos, identificar los equipos principales, seguir el proceso o el circuito, relacionar cada elemento con su etiqueta en los demás planos y contrastar con la instalación real. Las diferencias entre el plano y lo instalado deben registrarse para actualizar los planos "según construido" (as-built), que son la referencia para el mantenimiento posterior.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-3.rounded-4
          p.fw-bold Ejemplo resuelto
          p En el P&ID de un tanque de agua para bebederos aparecen LT-301, LIC-301, LSL-302 y la bomba P-01. El transmisor LT-301 mide el nivel y envía la señal al controlador LIC-301, que arranca la bomba de llenado cuando el nivel baja del 40 % y la detiene al 90 %. El interruptor LSL-302, independiente del lazo, detiene la bomba de distribución si el tanque se vacía. En el esquema de E/S, LT-301 corresponde a una entrada analógica y LSL-302 a una entrada digital del PLC.
      .row.justify-content-center(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 5.
            span Ruta de interpretación de diagramas para integrar
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t2/img6.png", alt='Diagrama secuencial sobre la revisión de planos técnicos, que incluye rótulos y leyendas, procesos, lazos de instrumentación, conexiones eléctricas y verificación en campo.', data-aos="zoom-in", style="width: 900px;")
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
