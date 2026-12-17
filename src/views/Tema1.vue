<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Sistemas productivos, procesos industriales y energía
      p(data-aos="fade-left") Integrar sistemas automatizados exige conocer primero el contexto en que operan. Este capítulo reúne los sistemas productivos agrícolas, pecuarios y agroindustriales, los procesos industriales que ejecutan y las fuentes de energía que los alimentan.
      Separador
      //- Inicio Tema1.1
      .row
        #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.1 Sistemas productivos agrícolas y pecuarios
      p(data-aos="fade-left") Integrar sistemas de automatización comienza por comprender el proceso que se va a automatizar. Un controlador de riego, una línea de alimentación automática o un sistema de clasificación de frutos solo son útiles si responden a las necesidades reales del sistema productivo. Este tema presenta los sistemas productivos agrícolas y pecuarios, y los subsistemas en los que la automatización tiene mayor aplicación, como el monitoreo, distribución de insumos, cosecha, aprovechamiento y beneficio.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Sistemas productivos agrícolas y sus subsistemas automatizados
      //- Título nivel 3 - Imagen
      .row.align-items-center(data-aos="fade-right")
        .col-lg-8.order-2.order-lg-1
          p Un sistema productivo agrícola es la organización de recursos naturales, humanos, tecnológicos y financieros para producir cultivos. Se clasifica según la duración del cultivo (transitorio o permanente), el ambiente (campo abierto o protegido), la intensidad en el uso de insumos (extensivo o intensivo) y el destino de la producción (autoconsumo, mercado local, agroindustria o exportación). Los sistemas protegidos, como invernaderos de flores y hortalizas, y los cultivos intensivos de alto valor, como el aguacate de exportación, son los que más incorporan automatización porque el valor de la producción justifica la inversión.
          .row.g-0.align-items-stretch.bg-color-2.mb-4 
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/t1/img1.png", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 Los subsistemas de monitoreo miden las variables que determinan el desarrollo del cultivo, como el clima (temperatura, humedad relativa, radiación, lluvia, viento), suelo (humedad, conductividad eléctrica, temperatura) y planta (estado fenológico, vigor por imágenes). Se componen de sensores, registradores o nodos de comunicación, una plataforma de almacenamiento y consulta, y alarmas que avisan cuando una variable sale de su rango. Son la base sobre la que se integran los demás subsistemas, porque entregan la información que los controla.          
        .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/t1/img2.png", data-aos="zoom-in", style="width: 100%; max-width: 300px;").mx-auto
      p(data-aos="fade-left") Los sistemas de distribución de agroinsumos aplican agua, fertilizantes y productos de protección de forma controlada. Los más difundidos son el riego tecnificado con fertirriego, en el que un controlador abre electroválvulas por sectores e inyecta nutrientes según conductividad y pH, y los equipos de aplicación con control de dosis y secciones, incluidos los drones de aspersión. Los sistemas de cosecha incluyen cosechadoras con monitores de rendimiento, bandas transportadoras en campo, sistemas de acopio con básculas electrónicas y, en cultivos de alto valor, equipos que asisten la selección desde el lote.
      p(data-aos="fade-left") Los subsistemas agrícolas que pueden integrarse, con sus componentes automatizados y la variable que gobiernan, se describen a continuación.
      .row.bg-fondo-1(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Carrusel
            .bg-full-width.mt-5
              .px-4.px-md-5.pb-md-3
                .carousel-bg
                  .row.justify-content-center.mb-5.align-items-center
                    .col-lg-12.mb-3.mb-lg-0.order-lg-2
                      SlyderF(columnas="col-xl-4 col-lg-4")
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden
                          img(src='@/assets/curso/temas/t1/tarjeta01_1.png').w-100
                          .p-4
                            h4.card-title.text-center.mb-3 Monitoreo climático y de suelo
                            p.text-center Integra estación, sensores, nodos inalámbricos y gobierna temperatura, humedad, lluvia.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden
                          img(src='@/assets/curso/temas/t1/tarjeta01_2.png').w-100
                          .p-4
                            h4.card-title.text-center.mb-3 Riego y fertirriego
                            p.text-center Integra controlador, electroválvulas, bomba con variador, inyectores y gobierna humedad del suelo, CE, pH.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden
                          img(src='@/assets/curso/temas/t1/tarjeta01_3.png').w-100
                          .p-4
                            h4.card-title.text-center.mb-3 Clima en invernadero
                            p.text-center Integra ventanas motorizadas, ventiladores, nebulizadores y gobierna temperatura y humedad relativa.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden
                          img(src='@/assets/curso/temas/t1/tarjeta01_4.png').w-100
                          .p-4
                            h4.card-title.text-center.mb-3 Aplicación de insumos
                            p.text-center Integra control de secciones, dosis variable, drones y gobierna dosis por área.
                        .bg-white.tarjeta.h-100.shadow-app.bordes.overflow-hidden
                          img(src='@/assets/curso/temas/t1/tarjeta01_5.png').w-100
                          .p-4
                            h4.card-title.text-center.mb-3 Cosecha y acopio
                            p.text-center Integra monitor de rendimiento, básculas, bandas y gobierna cantidad y calidad cosechada.
            //- Fin Carrusel
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Sistemas productivos pecuarios y sus subsistemas automatizados
      //- Título nivel 3 - Imagen
      p.mb-5(data-aos="fade-left") Un sistema productivo pecuario organiza animales, instalaciones, alimento, sanidad, personas y tecnología para obtener productos como leche, carne, huevos, miel o pescado. Se clasifica por especie (bovinos, aves, cerdos, peces, abejas, ovinos y caprinos), por propósito (leche, carne, doble propósito, huevo, reproducción) y por sistema de manejo (extensivo, semiintensivo, intensivo o confinado). Su aplicación en automatización es mayor en los sistemas confinados, como galpones avícolas, granjas porcícolas, salas de ordeño y estanques piscícolas intensivos, donde las condiciones de ambiente y alimentación pueden controlarse.
      .row.justify-content-center.mb-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-3.rounded-4
          p.fw-bold Para reflexionar
          p Conviene analizar una granja o finca cercana y preguntarse: ¿qué labor se repite todos los días de la misma forma?, ¿qué variable, si se descontrola, causa más pérdidas?, ¿qué subsistema convendría automatizar primero y con qué otros tendría que comunicarse?
      p(data-aos="fade-left") Los subsistemas de monitoreo pecuario miden el ambiente (temperatura, humedad, amoníaco, oxígeno disuelto en el agua), la producción (litros por vaca, peso de los animales, huevos por día) y el comportamiento (actividad y rumia con collares). Los sistemas de distribución de insumos entregan alimento y agua de forma automática mediante comederos de cadena o de sinfín, silos con sensores de nivel, bebederos de niple y dosificadores de medicamentos en el agua. Los sistemas de aprovechamiento y beneficio obtienen y adecuan el producto, como el ordeño mecánico con medidores y retiro automático de pezoneras, tanques de enfriamiento de leche, recolección y clasificación de huevos, y plantas de beneficio con líneas de proceso, refrigeración y registro de trazabilidad.
      p(data-aos="fade-left") En la producción pecuaria, los subsistemas automatizables y el propósito de su integración son los siguientes.
      //- Pestanas horizontales
      .container.tarjeta.tarjeta--blanca.p-4.p-md-5(data-aos="fade-right")
          TabsC.color-acento-contenido.mt-1
            .py-3.py-md-4(titulo="Ambiente del galpón")
              .row.align-items-center
                .col-md-6
                  figure
                    img(src='@/assets/curso/temas/t1/tarjeta02_1.png')
                .col-md-6.mb-4.mb-md-0
                  h4 Ambiente del galpón
                  p Integra sensores, controlador, ventiladores, cortinas, calefacción. Su propósito es lograr confort y bienestar animal.
            .py-3.py-md-4(titulo="Alimentación")
              .row.align-items-center
                .col-md-6.mb-4.mb-md-0
                  figure
                    img(src='@/assets/curso/temas/t1/tarjeta02_2.png')
                .col-md-6
                  h4 Alimentación
                  p Integra silos con celdas de carga, sinfines, comederos. Su propósito es lograr consumo controlado.
            .py-3.py-md-4(titulo="Agua")
              .row.align-items-center
                .col-md-6.mb-4.mb-md-0
                  figure
                    img(src='@/assets/curso/temas/t1/tarjeta02_3.png')
                .col-md-6
                  h4 Agua
                  p Integra bebederos, medidores de caudal, dosificadores. Su propósito es lograr consumo y medicación.
            .py-3.py-md-4(titulo="Ordeño")
              .row.align-items-center
                .col-md-6.mb-4.mb-md-0
                  figure
                    img(src='@/assets/curso/temas/t1/tarjeta02_4.png')
                .col-md-6
                  h4 Ordeño
                  p Integra unidades de ordeño, medidores, retiro automático. Su propósito es lograr producción por animal.
            .py-3.py-md-4(titulo="Enfriamiento y beneficio")
              .row.align-items-center
                .col-md-6.mb-4.mb-md-0
                  figure
                    img(src='@/assets/curso/temas/t1/tarjeta02_5.png')
                .col-md-6
                  h4 Enfriamiento y beneficio
                  p Integra tanque con control de temperatura, líneas de proceso. Su propósito es lograr calidad e inocuidad.
      //- Cierres Pestanas horizontales
      .row.justify-content-center.mb-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-4.rounded-4
          p.fw-bold Ejemplo resuelto
          p Un galpón de 12.000 pollos integra tres subsistemas: ambiente, alimentación y agua. El controlador de ambiente recibe la temperatura de cuatro sensores y la edad del lote; el silo con celdas de carga informa cuántos kilogramos de alimento se consumieron; el medidor de agua registra litros por día. Si un día el consumo de agua cae un 15 % mientras el alimento se mantiene, la integración permite detectar a tiempo una falla en la línea de bebederos o un problema sanitario incipiente.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5  Figura 1.
            span Subsistemas automatizables en la producción agropecuaria
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img3.png", alt='Diagrama jerárquico sobre los sistemas productivos, organizado en cuatro áreas: monitoreo de clima, suelo y animales; distribución de insumos; cosecha y beneficio; y control del ambiente.', data-aos="zoom-in", style="width: 900px;")
      Separador
      //- Inicio Tema1.2
      .row
        #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.2 Sistemas agroindustriales de niveles 0 y 1 y otros sistemas productivos
      p(data-aos="fade-left") La agroindustria transforma los productos del campo, y es allí donde la automatización tiene su tradición más larga. Para integrar sistemas en una planta es necesario reconocer en qué nivel de la arquitectura de automatización se trabaja. Los niveles 0 y 1, los de campo y control, son los que están en contacto directo con el proceso físico.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Sistemas agroindustriales, subsistemas de nivel 0 y 1 y transporte interno
      //- Título nivel 3 - Imagen
      p.mb-5(data-aos="fade-left") Un sistema agroindustrial es el conjunto de equipos, procesos, personas y controles que transforma materias primas agropecuarias en productos de mayor valor. Se clasifica por subsector (lácteo, cárnico, frutas y hortalizas, café, panela, aceites, molinería, alimentos balanceados), por tipo de proceso (continuo, por lotes o discreto) y por grado de automatización (manual, semiautomático o automático). Su aplicación abarca desde una pequeña planta de pulpas de fruta con una marmita de control de temperatura hasta una planta de alimentos balanceados con dosificación y mezcla totalmente automatizadas.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 1.
                  span  Procesos automatizables por subsector
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 30%") Subsector
                        th(style="width: 35%") Proceso automatizable
                        th(style="width: 35%") Variable principal
                    tbody
                      tr
                        td Lácteo
                        td Pasteurización y enfriamiento
                        td Temperatura y tiempo
                      tr
                        td Café
                        td Secado mecánico
                        td Temperatura del aire y humedad del grano
                      tr
                        td Frutas
                        td Clasificación y despulpado
                        td Peso, calibre, nivel
                      tr
                        td Alimentos balanceados
                        td Dosificación y mezcla
                        td Peso y tiempo de mezcla
                      tr
                        td Panela
                        td Evaporación y concentración
                        td Temperatura y grados Brix
            //- FinTabla
            p(data-aos="fade-left") En la arquitectura de automatización, el nivel 0 o nivel de campo corresponde al proceso físico y a los dispositivos que interactúan con él, como sensores, transmisores, actuadores, motores, válvulas. El nivel 1 o nivel de control corresponde a los dispositivos que leen los sensores y gobiernan los actuadores, como controladores lógicos programables, controladores dedicados, variadores de frecuencia, relés de seguridad y sistemas embebidos (International Society of Automation [ISA], s.f.). En una planta de leche, los sensores de temperatura y la válvula de desviación del pasteurizador son nivel 0; el controlador que decide si la leche regresa o sigue al envasado es nivel 1.
            p(data-aos="fade-left") La función de cada nivel y sus dispositivos típicos en una planta agroindustrial se explican enseguida:
      .row.justify-content-center.cursor-pointer.mb-4
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/tarjeta03_1.png", alt="")
            .crd_hover_txt--body
              h4.mb-3.text-white Nivel 0 (campo)
              p.mb-0.text-white Medir y actuar sobre el proceso mediante dispositivos como RTD Pt100, transmisor de presión, celda de carga, electroválvula, motor.
        .col-xl-4.col-lg-7.col-md-9.col-11.mb-4.mb-xl-0
          .crd_hover_txt
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/temas/t1/tarjeta03_1.png", alt="")
            .crd_hover_txt--body
              h4.mb-3.text-white Nivel 1 (control)
              p.mb-0.text-white Leer, decidir y ordenar mediante dispositivos como PLC, controlador de temperatura, variador de frecuencia, relé de seguridad.
      p(data-aos="fade-left") Los sistemas de transporte interno mueven materias primas, productos en proceso y producto terminado dentro de la planta. Incluyen bandas transportadoras, tornillos sinfín, elevadores de cangilones para granos, transportadores neumáticos, bombas sanitarias para líquidos y rodillos para cajas. Su automatización coordina arranques y paradas en secuencia (primero arranca el equipo de descarga y después el de carga, para evitar atascamientos), detecta atascos con sensores de velocidad o de nivel y regula la velocidad con variadores de frecuencia.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 2.
                  span  Sistemas de transporte interno en la agroindustria
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 30%") Equipo
                        th(style="width: 30%") Material
                        th(style="width: 40%") Sensores e integración
                    tbody
                      tr
                        td Banda transportadora
                        td Frutas, cajas, bultos
                        td Sensor de velocidad, fotoceldas, paro de emergencia de cable
                      tr
                        td Tornillo sinfín
                        td Granos y alimento balanceado
                        td Sensor de nivel en tolva, protección por sobrecarga
                      tr
                        td Elevador de cangilones
                        td Granos
                        td Sensor de desalineación y de velocidad
                      tr
                        td Bomba sanitaria
                        td Leche, jugos
                        td Caudalímetro, presión, temperatura
                      tr
                        td Transporte neumático
                        td Harinas y polvos
                        td Presión diferencial, filtros
            //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Variables de proceso, diagramas y estándares técnicos en la agroindustria
      //- Título nivel 3 - Imagen
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 Las variables de proceso más frecuentes en la agroindustria son temperatura, presión, nivel, caudal, peso, velocidad, pH, humedad y grados Brix. Los principios de automatización que se aplican son medir la variable con un sensor adecuado, compararla con un valor deseado, decidir la acción mediante una lógica o un algoritmo de control, ejecutar la acción con un actuador, verificar el resultado y registrar los datos. A esto se suman los principios de seguridad (el sistema debe pasar a un estado seguro si falla) y de trazabilidad (cada lote debe poder reconstruirse a partir de sus registros).
        .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.rounded-3(src="@/assets/curso/temas/t1/img4.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4(data-aos="fade-left")
          .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
            .mb-3.d-flex.justify-content-start
              img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
            p.mb-0 La integración de sistemas agroindustriales se apoya en diagramas de tuberías e instrumentación, diagramas de flujo de proceso y planos eléctricos que siguen estándares como la simbología ANSI/ISA-5.1 y el modelo de niveles de ISA-95 (ISA, s.f.). 
      p(data-aos="fade-left") Integrar significa que los subsistemas intercambian información; por ejemplo, la báscula de recepción informa al PLC de la mezcladora cuánto ingresó; el PLC informa al sistema de supervisión la producción del turno. Los estándares aseguran que equipos de distintos fabricantes puedan entenderse.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Otros sistemas productivos: conceptos, tipos, características y alcance
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Además de los sistemas agrícolas, pecuarios y agroindustriales tradicionales, existen otros sistemas productivos que integran automatización en el sector rural, como la acuicultura con recirculación de agua, la hidroponía y la agricultura vertical, en las que el cultivo depende completamente del control de variables; la apicultura con colmenas monitoreadas; la producción de bioinsumos y compost con control de temperatura y humedad; y los sistemas de energía renovable asociados a la finca. Su alcance va desde pequeños emprendimientos rurales hasta proyectos comerciales, y comparten la necesidad de integrar sensores, controladores y comunicaciones.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 3.
                  span  Otros sistemas productivos y su nivel de automatización
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 30%") Sistema
                        th(style="width: 35%") Característica
                        th(style="width: 35%") Variables controladas
                    tbody
                      tr
                        td Acuicultura con recirculación
                        td Reutiliza el agua tratada
                        td Oxígeno, temperatura, amonio, caudal
                      tr
                        td Hidroponía
                        td Cultivo sin suelo en solución nutritiva
                        td CE, pH, temperatura de la solución, riego
                      tr
                        td Agricultura vertical
                        td Cultivo en capas bajo iluminación artificial
                        td Luz, clima, riego
                      tr
                        td Compostaje controlado
                        td Descomposición aerobia de residuos
                        td Temperatura, humedad, aireación
                      tr
                        td Apicultura de precisión
                        td Colmenas con sensores
                        td Peso, temperatura, sonido
            //- FinTabla
      .row.justify-content-center.mb-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5  Figura 2.
            span Integración de un proceso agroindustrial de niveles 0 y 1
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img5.png", alt='Diagrama de flujo de cinco etapas que incluye recepción de materia prima, sensores, controlador, actuadores y registro de datos para garantizar un proceso seguro y trazable. ', data-aos="zoom-in", style="width: 900px;")
      Separador
      //- Inicio Tema1.3
      .row
        #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 1.3 Procesos industriales y fuentes de energía
      p(data-aos="fade-left") Todo sistema automatizado ejecuta un proceso y consume energía. Conocer el tipo de proceso, sus variables operacionales, requerimientos, riesgos y restricciones, así como las fuentes de energía que lo alimentan, permite integrar los equipos de manera segura y eficiente.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Procesos industriales: tipos, variables, requerimientos, riesgos y restricciones
      //- Título nivel 3 - Imagen
      .row.align-items-center(data-aos="fade-right")
        .col-lg-8.order-2.order-lg-1
          p Los procesos industriales se clasifican en continuos, cuando el producto fluye sin interrupción y las variables se mantienen estables (bombeo, pasteurización en línea); por lotes, cuando se procesa una cantidad definida con inicio y fin (una tanda de mezcla de alimento balanceado, una fermentación); y discretos, cuando se fabrican unidades individuales contables (empaque de huevos, llenado de botellas). Cada tipo exige una estrategia de control diferente. Los continuos privilegian la regulación de variables, los por lotes la secuencia de etapas y los discretos el conteo y la coordinación de movimientos.
          .row.g-0.align-items-stretch.bg-color-2.mb-4 
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/t1/img6.png", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 Las variables operacionales son las condiciones que deben cumplirse para que el proceso funcione, como temperaturas, presiones, velocidades, tiempos, caudales y cantidades. Los requerimientos técnicos especifican los valores y tolerancias de esas variables, la capacidad de producción, la calidad del producto, la disponibilidad de servicios (energía, agua, aire comprimido) y las condiciones del ambiente de instalación. Integrar un sistema sin conocer estos requerimientos lleva a equipos subdimensionados o sobredimensionados.
          p Los riesgos del proceso incluyen los eléctricos, mecánicos (partes en movimiento, atrapamientos), térmicos, químicos (productos de limpieza, agroquímicos), biológicos, de incendio y explosión (polvo de granos en silos) y ergonómicos. Las restricciones son los límites que el entorno impone, como el espacio disponible, grado de protección de los equipos frente a agua y polvo (código IP), temperatura y humedad ambiente, requisitos sanitarios en contacto con alimentos, disponibilidad de repuestos y conectividad en zonas rurales.
        .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/t1/img7.png", data-aos="zoom-in", style="width: 100%; max-width: 350px;").mx-auto
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
              .col-md-auto
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 4.
                  span  Riesgos y restricciones en la integración de sistemas agroindustriales
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 30%") Riesgo o restricción
                        th(style="width: 35%") Ejemplo
                        th(style="width: 35%") Consideración de integración
                    tbody
                      tr
                        td Humedad y lavado
                        td Sala de ordeño, planta de lácteos
                        td Equipos con grado de protección alto y acero inoxidable
                      tr
                        td Polvo combustible
                        td Silos y molinos de grano
                        td Equipos aptos para atmósferas explosivas
                      tr
                        td Partes móviles
                        td Bandas y sinfines
                        td Guardas, paros de emergencia y bloqueo
                      tr
                        td Conectividad limitada
                        td Fincas alejadas
                        td Almacenamiento local y redes de largo alcance
                      tr
                        td Contacto con alimentos
                        td Sensores en tanques
                        td Materiales sanitarios
            //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Fuentes de energía, alimentación eléctrica y eficiencia energética
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Las fuentes de energía se clasifican en no renovables (combustibles fósiles como diésel, gasolina y gas) y renovables (solar, eólica, hidráulica, biomasa y biogás). En las fincas colombianas, la energía eléctrica llega de la red de distribución o se genera localmente con plantas diésel, paneles solares, pequeñas centrales hidráulicas o biodigestores. La transformación de energía convierte una forma en otra; por ejemplo, el panel solar convierte radiación en electricidad; el inversor, corriente continua en alterna; el transformador, un nivel de tensión en otro; el motor, energía eléctrica en mecánica.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 5.
                  span  Fuentes de energía en unidades productivas agropecuarias
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 22%") Fuente
                        th(style="width: 22%") Tipo
                        th(style="width: 26%") Ventaja
                        th(style="width: 30%") Limitación
                    tbody
                      tr
                        td Red eléctrica
                        td Mixta según la matriz
                        td Disponibilidad continua donde llega
                        td Cortes y variaciones de tensión en zonas rurales
                      tr
                        td Planta diésel
                        td No renovable
                        td Respaldo inmediato
                        td Costo de combustible, ruido y emisiones
                      tr
                        td Solar fotovoltaica
                        td Renovable
                        td Sin combustible, modular
                        td Depende de la radiación; requiere baterías para la noche
                      tr
                        td Biogás
                        td Renovable
                        td Aprovecha estiércol de la granja
                        td Requiere manejo del biodigestor
                      tr
                        td Microcentral hidráulica
                        td Renovable
                        td Generación continua
                        td Depende del caudal y de permisos de uso del agua
            //- FinTabla
            .row.justify-content-center.mb-5(data-aos="fade-left") 
              .col-lg-8.p-4.bg-color-4.rounded-4
                p.fw-bold Para reflexionar
                p Conviene analizar una unidad productiva cercana: ¿de dónde proviene su energía?, ¿qué pasaría con sus sistemas automatizados durante un corte de dos horas?, ¿qué cargas son críticas y cuáles pueden esperar?, ¿qué fuente renovable sería viable en ese lugar?
      .row.justify-content-center.align-items-center.mb-5        
        .col-12.col-sm-9.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img8.png", data-aos="zoom-in", style="width: 100%; max-width: 500px;")
        .col-12.col-lg-7(data-aos="fade-left")
          p.mb-4 Un sistema automatizado necesita alimentación confiable. Los equipos de potencia (motores, bombas) suelen trabajar con corriente alterna de 120, 208, 220 o 440 V, mientras que la electrónica de control (PLC, sensores, módulos de comunicación) trabaja con corriente continua de 24 V o menos, obtenida mediante fuentes conmutadas. Para proteger el control ante cortes de energía se usan sistemas de alimentación ininterrumpida (UPS) y bancos de baterías, y para proteger contra sobretensiones, dispositivos de protección contra sobretensiones. Las instalaciones deben cumplir el Reglamento Técnico de Instalaciones Eléctricas (Ministerio de Minas y Energía, 2024).
          .d-flex.align-items-start
            img.d-none.d-lg-block.me-3(src="@/assets/curso/temas/bg/lineas.svg", style="width: 100%; max-width: 90px;", alt="")
            p.mb-0 La eficiencia energética es obtener el mismo resultado con menos energía. La automatización contribuye a ella al ajustar la velocidad de bombas y ventiladores a la demanda real mediante variadores de frecuencia, al encender equipos solo cuando se necesitan, al programar cargas en horarios convenientes y al medir consumos para detectar desperdicios. En bombas y ventiladores, reducir la velocidad produce una disminución de la potencia mucho mayor que la reducción de caudal, por lo que el ahorro puede ser importante.
      .row.justify-content-center.mb-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-4.rounded-4
          p.fw-bold Ejemplo resuelto
          p Una bomba de riego de 5,5 kW funciona 8 horas diarias a plena velocidad: consume 5,5 × 8 = 44 kWh/día. Con un variador, la red solo necesita el 80 % del caudal la mayor parte del tiempo. Según las leyes de afinidad de las bombas centrífugas, la potencia varía aproximadamente con el cubo de la velocidad: 0,8³ ≈ 0,51, es decir, cerca de 2,8 kW. El consumo diario baja a unos 22,4 kWh, casi la mitad. El valor real depende de la curva de la bomba y del sistema, pero el ejemplo evidencia el potencial de ahorro.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5  Figura 3.
            span Cadena de energía en un sistema automatizado
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t1/img9.png", alt='Diagrama de flujo sobre el suministro energético, desde las fuentes de energía y su transformación hasta la distribución, utilización y medición del consumo. ', data-aos="zoom-in", style="width: 900px;")


</template>

<script>
export default {
  name: 'Tema1',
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
