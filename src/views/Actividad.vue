<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de integración de sistemas automatizados agropecuarios',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión de los conceptos de señales, diagramas, seguridad, arquitectura, comunicaciones industriales, variadores, PLC, sistemas embebidos, supervisión, simulación, mantenimiento y documentación que sustentan la integración de sistemas automatizados.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué corresponde al nivel 0 de la arquitectura de automatización?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sensores, actuadores y el proceso físico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El SCADA de la planta.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La gestión empresarial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La programación de riegos por lote.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Qué señal analógica normalizada es la más común en instrumentación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '0 / 24 V c.c.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '4–20 mA.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '220 V c.a.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Pulsos de 5 V.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            'Un sensor PNP entrega tensión positiva al activarse. ¿Con qué tipo de entrada se integra?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Entrada tipo fuente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Entrada de potencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Entrada tipo sumidero (común a 0 V).',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Entrada analógica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: 'En la nomenclatura ISA-5.1, ¿qué indica TT-101?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Temporizador del lazo 101.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Tanque de transferencia 101.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Termostato del tablero 101.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Transmisor de temperatura del lazo 101.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué documento muestra instrumentos, lazos y válvulas de un proceso?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El P&ID.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El diagrama unifilar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El plano de borneras.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El manual de usuario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Cómo deben tenderse los cables de potencia y de señal?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Juntos en la misma canaleta.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Separados y cruzándose en ángulo recto cuando sea inevitable.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Trenzados entre sí.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sin canalización.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto: '¿Cuál es el último paso del bloqueo y etiquetado (LOTO)?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Apagar el equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Bloquear y etiquetar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Verificar la ausencia de energía.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Preparar y notificar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            'En la jerarquía de controles de riesgo, ¿qué ocupa el último lugar?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La eliminación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La sustitución.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Los controles de ingeniería.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Los elementos de protección personal.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Cómo deben disponerse las tarjetas, PLC y sensores dañados?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Como RAEE, mediante un gestor autorizado o programa posconsumo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Con la basura común.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Quemándolos en el predio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Enterrándolos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué topología conecta todos los dispositivos a un mismo cable, como en RS-485?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Estrella.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Bus o línea.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Anillo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Malla.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Entre qué valores se asigna la dirección de un esclavo en Modbus RTU?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '0 y 15.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '1 y 31.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '1 y 247.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '1 y 1.024.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué etapa del variador convierte la corriente alterna de la red en continua?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El inversor.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El bus de corriente continua.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El encoder.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El rectificador.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            '¿Qué modo de variador mantiene una variable del proceso, como la presión de riego?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'PID interno.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Escalar V/f.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Vectorial con encoder.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Manual.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué norma define los lenguajes de programación de los PLC?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'ISA-95.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'IEC 61131-3.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'RETIE.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'ISA-5.1.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué lenguaje de PLC es más adecuado para cálculos y algoritmos?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Diagrama de escalera (LD).',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Diagrama secuencial (SFC).',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Texto estructurado (ST).',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Bloques funcionales (FBD).',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Qué ventaja tiene un sistema embebido frente a un PLC industrial?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mayor robustez en ambientes industriales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Certificación de seguridad incluida.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Soporte técnico del fabricante.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Menor costo y flexibilidad para prototipos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Qué ajusta la parametrización de un automatismo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los valores con que funciona, sin cambiar su lógica.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El cableado de potencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La topología de red.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El programa completo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Por qué el paro de emergencia no debe depender del programa del PLC?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Porque es más económico.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Porque debe funcionar aunque el programa o el PLC fallen.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Porque el PLC no tiene entradas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Porque lo exige el SCADA.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            'Una máquina tuvo disponibilidad del 90 %, rendimiento del 90 % y calidad del 95 %. ¿Cuál es su OEE aproximado?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '95 %.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '90 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '77 %.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '60 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué tipo de mantenimiento cambia rodamientos cuando aumenta la vibración de la bomba?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Correctivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Preventivo por calendario.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'De emergencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Predictivo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
