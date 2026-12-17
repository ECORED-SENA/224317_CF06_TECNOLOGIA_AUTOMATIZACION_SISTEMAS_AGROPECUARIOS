<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Cableado industrial, seguridad y normativa
      p(data-aos="fade-left") La instalación física de un sistema integrado debe ser ordenada, segura y conforme a la normativa. Este capítulo aborda el cableado industrial junto con la seguridad industrial, la salud en el trabajo y la normativa ambiental y legal.
      Separador
      //- Inicio Tema3.1
      .row
        #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.1 Cableado industrial
      p(data-aos="fade-left") El cableado conecta físicamente todos los componentes de un sistema integrado. Un cableado bien diseñado, canalizado y marquillado facilita la puesta en marcha, reduce las fallas por ruido o falsos contactos y permite diagnosticar problemas en minutos; uno descuidado puede convertir cada falla en una búsqueda de horas.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Conductores, técnicas de tendido y canalización
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") Los conductores se seleccionan según su función. Los cables de potencia alimentan motores y cargas y se dimensionan por la corriente, la caída de tensión y el método de instalación. Los cables de control llevan señales discretas de 24 V c.c. o 120 V c.a. a bobinas y entradas. Los cables de instrumentación transportan señales analógicas de bajo nivel y se usan en par trenzado con pantalla para reducir interferencias. Los cables de comunicación siguen las especificaciones de cada red, como el par trenzado apantallado para RS-485 y Profibus, cable Ethernet industrial de categoría adecuada, y fibra óptica para distancias largas o ambientes con mucho ruido eléctrico.
      p(data-aos="fade-left") Cada tipo de cable tiene un uso y un cuidado principal en la instalación, como se detalla a continuación.
      //- Slideshow
      .bg-full-width.bg-fondo-slider.mb-5
        .p-4.p-md-5
          SlyderA(tipo="b").bg-white.p-4.tarjeta(data-aos="fade-left")
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_1.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Potencia
                p Se usa en motores, bombas, resistencias. Su cuidado principal es calibre según corriente y caída de tensión.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_2.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Control
                p Se usa en bobinas, pulsadores, pilotos. Su cuidado principal es separación de la potencia.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_3.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Instrumentación
                p Se usa en señales 4–20 mA y 0–10 V. Su cuidado principal es par trenzado apantallado, pantalla a tierra en un extremo.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_4.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Comunicación serial
                p Se usa en RS-485, Modbus RTU, Profibus. Su cuidado principal es topología en línea y resistencias de terminación.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_5.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Ethernet industrial
                p Se usa en modbus TCP, EtherNet/IP, Profinet. Su cuidado principal es distancia máxima por tramo y conectores robustos.
            .row.align-items-center.p-4.p-md-5
              .col-lg-5.order-2
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta01_6.png')
              .col-lg-7.order-1.mb-3.mb-lg-0
                h4 Fibra óptica
                p Se usa en enlaces largos o con mucho ruido. Su cuidado principal es radio de curvatura y limpieza de conectores.
      //- Fin Slideshow
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 El tendido debe separar los cables de potencia de los de señal y comunicación, idealmente en canalizaciones distintas o con separación física, y cruzarlos en ángulo recto cuando sea inevitable. Se respetan los radios mínimos de curvatura, no se somete el cable a tensión excesiva al halarlo, se deja holgura en los extremos para las conexiones y se evitan empalmes intermedios en cables de señal. En campo abierto, los cables se protegen de la radiación solar, la humedad, los roedores y el paso de maquinaria.
        .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.rounded-3(src="@/assets/curso/temas/t3/img1.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4(data-aos="fade-left")
          .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
            .mb-3.d-flex.justify-content-start
              img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
            p.mb-0 La canalización protege y ordena los cables. Incluye tubería conduit metálica o de PVC, bandejas portacables, canaletas ranuradas dentro de los tableros, ductos subterráneos con cajas de inspección y prensaestopas en las entradas de los equipos para mantener su grado de protección. 
      p(data-aos="fade-left") La ocupación de las canalizaciones no debe superar los límites que establecen las normas eléctricas, para facilitar la disipación de calor y futuras ampliaciones (Ministerio de Minas y Energía, 2024).
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 10.
                  span  Tipos de canalización y su aplicación
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 34%") Canalización
                        th(style="width: 33%") Ventaja
                        th(style="width: 33%") Ambiente recomendado
                    tbody
                      tr
                        td Tubería conduit metálica
                        td Alta protección mecánica
                        td Áreas con tránsito de maquinaria
                      tr
                        td Tubería de PVC
                        td Resistente a la corrosión
                        td Zonas húmedas y enterradas
                      tr
                        td Bandeja portacables
                        td Fácil ampliación y ventilación
                        td Plantas y galpones con muchos circuitos
                      tr
                        td Canaleta ranurada
                        td Orden dentro del tablero
                        td Interior de tableros
                      tr
                        td Ducto subterráneo con cajas
                        td Protección y acceso para inspección
                        td Recorridos largos en campo
            //- FinTabla
            //- Título nivel 3 - Imagen
            .titulo-tercer-nivel.mt-3(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Conexionado, etiquetado y marquillado
            //- Título nivel 3 - Imagen
      .row.justify-content-center.align-items-stretch.mb-5
        .col-12.col-md-6.col-lg-5.mb-4.mb-lg-0(data-aos="fade-right")
          .bg-color-3.p-4.rounded-4.h-100.d-flex.align-items-center
            p.mb-0 El conexionado une los conductores a los bornes de los equipos. En cables multifilares se usan terminales tipo puntera prensados con la herramienta adecuada; los bornes de tornillo se aprietan con el torque indicado por el fabricante; y en tableros se organizan borneras por grupos (alimentación, entradas digitales, entradas analógicas, salidas), con puentes y peines para las distribuciones comunes. La pantalla de los cables de instrumentación se conecta a tierra en un solo extremo, normalmente en el tablero.
        .col-12.col-md-6.col-lg-3.mb-4.mb-lg-0(data-aos="zoom-in")
          .h-100.d-flex
            img.rounded-3(src="@/assets/curso/temas/t3/img2.png", alt="", style="width: 100%; height: 100%; object-fit: cover;")
        .col-12.col-md-12.col-lg-4(data-aos="fade-left")
          .h-100.d-flex.flex-column.justify-content-end.ps-lg-4
            .mb-3.d-flex.justify-content-start
              img(src="@/assets/curso/temas/bg/icono.svg", alt="", style="width: 90px; height: 90px; object-fit: contain;")
            p.mb-0 El marquillado identifica cada conductor en ambos extremos con el mismo código que aparece en el plano; el etiquetado identifica equipos, borneras, tableros y cables con placas o etiquetas resistentes. Un esquema común de marquillado combina el número del borne de origen y de destino, o el tag del instrumento y el número de conductor. Las etiquetas deben ser legibles, duraderas frente a la humedad y los productos de limpieza, y coherentes con los planos as-built.
      .row.justify-content-center.mb-5.mt-5(data-aos="fade-left") 
        .col-lg-8.p-4.bg-color-3.rounded-4
          p.fw-bold Ejemplo resuelto
          p El transmisor PT-201 se conecta a la entrada analógica AI0 del PLC a través de la bornera X2. El cable se marquilla en el extremo del transmisor como "PT-201 / X2:1-2" y en el tablero como "X2:1-2 / PT-201". La bornera X2 tiene los bornes 1 (+24 V lazo) y 2 (señal hacia AI0). Si el técnico de mantenimiento encuentra una alarma de PT-201, sabe de inmediato en qué bornes medir los 4–20 mA sin desconectar nada más.
      .row.justify-content-center(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 6.
            span Secuencia de un cableado industrial ordenado
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t3/img3.png", alt='Diagrama de flujo con cinco pasos: selección de conductores, canalización, tendido, conexión y marquillado para garantizar un cableado seguro y organizado. ', data-aos="zoom-in", style="width: 900px;")
      Separador
      //- Inicio Tema3.2
      .row
        #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 3.2 Seguridad industrial, SST y normativa ambiental y legal
      p(data-aos="fade-left") Integrar sistemas automatizados implica trabajar con energía eléctrica, presión, partes en movimiento, alturas y sustancias químicas, y generar residuos electrónicos al final de la vida útil de los equipos. La seguridad de las personas, la protección del ambiente y el cumplimiento de la normativa son condiciones previas a cualquier integración.
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Seguridad industrial, energías peligrosas y bloqueo y etiquetado (LOTO)
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") La seguridad industrial es el conjunto de normas y prácticas que previenen accidentes en los procesos productivos. Una energía peligrosa es cualquier energía que, liberada de forma inesperada, puede causar lesiones, ya sea eléctrica, mecánica (resortes, piezas en movimiento), hidráulica y neumática (fluidos a presión), térmica, química y gravitacional (cargas suspendidas). Antes de intervenir un equipo es necesario identificar todas sus fuentes de energía, no solo la eléctrica, porque una banda transportadora desenergizada puede moverse si queda tensionada, y un cilindro neumático puede desplazarse si conserva aire a presión.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img4.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 El bloqueo y etiquetado (conocido como LOTO, por su sigla en inglés) es el procedimiento que asegura que un equipo permanezca desenergizado mientras se interviene. Sus pasos generales son preparar y avisar a los afectados, apagar el equipo, aislar todas las fuentes de energía, instalar candados personales y etiquetas en los dispositivos de aislamiento, liberar o controlar las energías residuales y verificar la ausencia de energía antes de trabajar. El protocolo de energización es el proceso inverso, que consiste en verificar que el trabajo terminó, retirar herramientas y personas, reinstalar guardas, avisar, retirar bloqueos por quien los instaló y energizar de forma controlada. En Colombia, los trabajos eléctricos deben cumplir además los lineamientos de seguridad y salud en el trabajo para actividades de energía eléctrica (Ministerio del Trabajo, 2019).
      p(data-aos="fade-left") El procedimiento de bloqueo y etiquetado se aplica en la siguiente secuencia.
      //- Linea de tiempo
      .row.justify-content-center
        .col-lg-8
          PasosA.color-acento-contenido.mb-4(tipo="n")
            .row.align-items-center
              .col-12.col-lg
                h4 Paso 1. Preparar y notificar
                p Permite conocer las energías y avisar a los afectados.
              .col-12.col-lg-auto.mt-3.mt-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_1.png').img125
            .row.align-items-center
              .col-12.col-lg-auto.mb-3.mb-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_2.png').img125
              .col-12.col-lg.text-start
                h4 Paso 2. Apagar el equipo
                p Permite detener la operación de forma normal.
            .row.align-items-center
              .col-12.col-lg
                h4 Paso 3. Aislar las fuentes
                p Permite abrir interruptores, cerrar válvulas.
              .col-12.col-lg-auto.mt-3.mt-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_3.png').img125
            .row.align-items-center
              .col-12.col-lg-auto.mb-3.mb-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_4.png').img125
              .col-12.col-lg.text-start
                h4 Paso 4. Bloquear y etiquetar
                p Permite candado personal y etiqueta con nombre.
            .row.align-items-center
              .col-12.col-lg
                h4 Paso 5. Controlar energía residual
                p Permite descargar condensadores, liberar presión, bloquear piezas.
              .col-12.col-lg-auto.mt-3.mt-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_5.png').img125
            .row.align-items-center
              .col-12.col-lg-auto.mb-3.mb-lg-0
                figure
                  img(src='@/assets/curso/temas/t3/tarjeta02_6.png').img125
              .col-12.col-lg.text-start
                h4 Paso 6. Verificar ausencia de energía
                p Permite intentar arranque y medir tensión.
      //- Linea de tiempo
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Seguridad y salud en el trabajo y equipos de protección
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") A continuación, se presenta un pódcast sobre la identificación y el control de riesgos en las tareas de integración de sistemas automatizados, la jerarquía de controles y los protocolos de bioseguridad en granjas y plantas de alimentos.
      //- Inicio Podcast
      .container-fluid.tarjeta.tarjeta--blanca.px-0.mb-2(data-aos="fade-left")
        .row.g-0.align-items-stretch
          .col-12.col-lg-7.mb-3.mb-lg-0.d-flex
            .p-4.p-md-5.bg-custom-dark-teal.w-100.rounded-4.d-flex.align-items-center
              .row.g-3.align-items-center.w-100
                .col-md-5.text-center.mb-4.mb-md-0
                  img.img-fluid(src="@/assets/curso/temas/bg/podcast.svg" style="max-width: 200px;")
                .col-md-7.ps-md-4
                  h2.mb-3.fw-bold(style="color:#000") Pódcast
                  .tarjeta.bg-white.p-3.shadow-sm.border-lemon
                    h5.mb-3.fw-bold Seguridad y salud en el trabajo al integrar sistemas automatizados
                    TarjetaAudio.color-primario(
                      texto="" 
                      :audio="podcast1"
                      @audio-hover="mostrarIndicadorTarjetaAudio = false"
                    )
                      .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
          .col-12.col-lg-5.d-flex.ps-lg-4
            figure.mb-0.w-100
              img.h-100.w-100(src='@/assets/curso/temas/t3/img5.png' alt='' style="object-fit: cover;")
      //- Fin Podcast
      p.mt-5(data-aos="fade-left") Los equipos de emergencia incluyen extintores adecuados para fuegos eléctricos, botiquín, camilla, lavaojos en áreas con químicos y un plan de emergencias con rutas de evacuación y contactos.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 11.
                  span  Elementos de protección personal según la tarea de integración
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 32%") Tarea
                        th(style="width: 30%") Riesgo principal
                        th(style="width: 38%") EPP recomendado
                    tbody
                      tr
                        td Conexionado en tablero energizado
                        td Contacto eléctrico y arco
                        td Guantes dieléctricos, careta, ropa ignífuga, casco dieléctrico
                      tr
                        td Tendido de cable en bandejas altas
                        td Caída de altura
                        td Arnés, línea de vida, casco con barbuquejo
                      tr
                        td Montaje de sensores en tanques
                        td Atrapamiento, superficies húmedas
                        td Guantes, calzado antideslizante, gafas
                      tr
                        td Trabajo en galpones y granjas
                        td Polvo, amoníaco, riesgo biológico
                        td Respirador, overol exclusivo, botas desinfectadas
                      tr
                        td Corte y pelado de cables
                        td Cortes
                        td Guantes de protección mecánica, gafas
            //- FinTabla
      //- Título nivel 3 - Imagen
      .titulo-tercer-nivel.mb-5.mt-3(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/bg/titulos.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Normativa ambiental, legal y técnica y buenas prácticas
      //- Título nivel 3 - Imagen
      p(data-aos="fade-left") La integración de sistemas genera residuos: cables, empaques, recortes metálicos, baterías y equipos electrónicos retirados. Los residuos de aparatos eléctricos y electrónicos (RAEE) contienen metales valiosos y sustancias peligrosas, por lo que no deben mezclarse con residuos ordinarios. En Colombia, la Ley 1672 de 2013 establece los lineamientos de la política pública de gestión integral de RAEE, basada en la responsabilidad extendida del productor y en la obligación de entregarlos a sistemas de recolección y gestores autorizados (Congreso de Colombia, 2013). Los principios generales son reducir, reutilizar cuando sea seguro, separar en la fuente, almacenar temporalmente de forma segura y entregar a gestores autorizados. Ante una emergencia ambiental, como el derrame de aceite de un transformador o de un grupo hidráulico, se contiene con material absorbente, se evita que llegue a fuentes de agua y se reporta.
      .row.bg-fondo-2(data-aos="fade-right")
        .col-12
          .pt-3.pb-5.px-5
            //- Inicio Tabla
            .row.justify-content-center.mb-5(data-aos="fade-right")
              .col-md-auto.col-lg-10
                .titulo-sexto.color-acento-contenido.mb-3
                  h5 Tabla 12.
                  span  Residuos de la integración de sistemas y su disposición
                .tabla-a
                  table
                    thead
                      tr
                        th(style="width: 34%") Residuo
                        th(style="width: 28%") Clasificación
                        th(style="width: 38%") Disposición
                    tbody
                      tr
                        td Tarjetas, PLC, sensores dañados
                        td RAEE
                        td Gestor autorizado o programa posconsumo
                      tr
                        td Baterías y pilas
                        td Peligroso
                        td Programa posconsumo de baterías
                      tr
                        td Recortes de cable
                        td Aprovechable
                        td Reciclaje de cobre y plásticos
                      tr
                        td Empaques de cartón y plástico
                        td Aprovechable
                        td Separación y reciclaje
                      tr
                        td Aceite hidráulico usado
                        td Peligroso
                        td Gestor autorizado de aceites usados
            //- FinTabla
      p.mb-5(data-aos="fade-left") La normatividad legal es obligatoria y la expide el Estado: por ejemplo, el Reglamento Técnico de Instalaciones Eléctricas, que fija los requisitos de seguridad de las instalaciones eléctricas en Colombia (Ministerio de Minas y Energía, 2024), las normas de seguridad y salud en el trabajo y las ambientales. Las normas técnicas son documentos de consenso (ISA, IEC, ISO, NTC) que establecen buenas prácticas y se vuelven obligatorias cuando un reglamento o un contrato las exige. Las buenas prácticas de integración incluyen trabajar con planos actualizados, usar materiales certificados, documentar cada cambio, respetar las instrucciones del fabricante y verificar antes de energizar.
      .row.justify-content-center(data-aos="fade-right")
        .col-md-auto.col-lg-10
          .titulo-sexto.color-acento-contenido.mb-3
            h5 Figura 7.
            span Marco de seguridad, ambiente y normativa en la integración
          figure.mb-0.text-center
            img.mx-auto(src="@/assets/curso/temas/t3/img6.png", alt='Diagrama jerárquico sobre seguridad industrial, seguridad y salud en el trabajo, gestión ambiental y cumplimiento normativo, con sus principales elementos y medidas preventivas. ', data-aos="zoom-in", style="width: 900px;")



</template>

<script>
import podcast1 from '@/assets/curso/temas/audio/podcast.mp3'
export default {
  name: 'Tema3',
  data: () => ({
    podcast1,
    mostrarIndicadorTarjetaAudio: true,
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

