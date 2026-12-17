<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p.mb-4(data-aos="fade-left") Un sensor de humedad que no se comunica con el controlador de riego, un variador que no recibe la orden del PLC o una pantalla con datos desactualizados son síntomas de un mismo problema, el de sistemas que funcionan por separado pero no están integrados. En la producción agropecuaria moderna, el valor de la automatización aparece cuando sensores, controladores, actuadores, redes y plataformas de supervisión trabajan como un solo sistema, coordinado, seguro y documentado, capaz de responder a las necesidades de un cultivo, de un galpón o de una planta de proceso.
      .row.align-items-center.mb-5(data-aos="fade-right")
        .col-lg-8.order-2.order-lg-1
          .row.g-0.align-items-stretch.bg-color-2.mb-4
            .col-12.col-md-5.px-0
              img(src="@/assets/curso/temas/intro/img1.png", style="width:100%; height:100%; object-fit:cover;")
            .col-12.col-md-7.p-4.d-flex.align-items-center
              p.mb-0 Este componente reúne los conceptos y principios necesarios para disponer las condiciones técnicas, configurar, implementar y validar sistemas integrados de automatización. Recorre los sistemas productivos agrícolas, pecuarios y agroindustriales; los procesos industriales y las fuentes de energía; la electricidad, las señales y los diagramas de automatización; el cableado; la seguridad industrial, la salud en el trabajo y la normativa ambiental y legal; la arquitectura y las comunicaciones industriales; los variadores de velocidad, los controladores programables y los sistemas embebidos; los automatismos; y la seguridad, la supervisión, la simulación, la optimización, el mantenimiento y la documentación técnica.
          p.mb-0 Estos saberes permiten a quien integra sistemas automatizados leer e interpretar la documentación técnica, seleccionar y conectar correctamente los dispositivos, asignar direcciones y variables, entender la lógica de control, aplicar los protocolos de seguridad antes de energizar, diagnosticar fallas de comunicación por capas y documentar los resultados para que el sistema pueda mantenerse y mejorarse en el tiempo. Cada tema incluye tablas de síntesis y ejemplos resueltos con situaciones reales de riego, galpones, ordeño y plantas de proceso del contexto agropecuario colombiano.
        .col-lg-4.order-1.order-lg-2.mb-4.mb-lg-0
          figure.mb-0
            img(src="@/assets/curso/temas/intro/img2.png", data-aos="zoom-in", style="width: 100%; max-width: 360px;").mx-auto


</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
