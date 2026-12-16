export default {
  global: {
    Name: 'Integración de sistemas automatizados agropecuarios',
    Description:
      'Desarrolla los conceptos para integrar sistemas automatizados en procesos agrícolas, pecuarios y agroindustriales, que abarcan señales, diagramas, cableado, seguridad, normativa, arquitectura, comunicaciones industriales, variadores, PLC, sistemas embebidos, automatismos, supervisión, simulación, optimización, mantenimiento y documentación técnica.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.svg',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.svg',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Sistemas productivos, procesos industriales y energía',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Sistemas productivos agrícolas y pecuarios',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Sistemas agroindustriales de niveles 0 y 1 y otros sistemas productivos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Procesos industriales y fuentes de energía',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Electricidad, señales y diagramas de automatización',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Electricidad, electrónica aplicada y variables de control',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Diagramas de automatización industrial',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Cableado industrial, seguridad y normativa',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Cableado industrial',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Seguridad industrial, SST y normativa ambiental y legal',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Arquitectura y comunicaciones industriales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Arquitectura de sistemas de automatización',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Comunicaciones industriales',
            hash: 't_4_2',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Variadores de velocidad y controladores lógicos programables',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Variadores de velocidad',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Controladores lógicos programables',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Sistemas embebidos y automatismos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Sistemas embebidos',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Automatismos: tipos, integración y parametrización',
            hash: 't_6_2',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Seguridad funcional, supervisión y optimización',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Protocolos de seguridad y pruebas de conectividad',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Supervisión, simulación y optimización de sistemas',
            hash: 't_7_2',
          },
        ],
      },
      {
        nombreRuta: 'tema8',
        numero: '8',
        titulo: 'Mantenimiento, documentación e informes técnicos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '8.1',
            titulo:
              'Mantenimiento de sistemas automatizados y plan de mantenimiento',
            hash: 't_8_1',
          },
          {
            numero: '8.2',
            titulo: 'Documentación técnica e informes técnicos',
            hash: 't_8_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Bus de campo',
      significado:
        'Red digital que conecta dispositivos de campo con el controlador mediante un único cable de comunicación.',
    },
    {
      termino: 'Direccionamiento',
      significado:
        'Asignación de una identificación única a cada dispositivo o dato dentro de una red.',
    },
    {
      termino: 'Enclavamiento',
      significado:
        'Condición programada o cableada que impide acciones incompatibles o peligrosas.',
    },
    {
      termino: 'Escalamiento',
      significado:
        'Conversión del valor bruto de una señal en unidades de ingeniería.',
    },
    {
      termino: 'HMI',
      significado:
        'Interfaz hombre-máquina que permite al operador supervisar y operar un proceso.',
    },
    {
      termino: 'LOTO',
      significado:
        'Procedimiento de bloqueo y etiquetado que asegura que un equipo permanezca desenergizado.',
    },
    {
      termino: 'Modbus',
      significado:
        'Protocolo abierto de comunicación industrial basado en consultas a registros.',
    },
    {
      termino: 'OEE',
      significado:
        'Eficiencia general de los equipos, calculada como el producto de la disponibilidad, el rendimiento y la calidad.',
    },
    {
      termino: 'Paro de emergencia',
      significado:
        'Función de seguridad que detiene el equipo de forma rápida y segura ante una situación de peligro.',
    },
    {
      termino: 'PLC',
      significado:
        'Controlador lógico programable, computador industrial diseñado para controlar máquinas y procesos.',
    },
    {
      termino: 'RAEE',
      significado:
        'Residuos de aparatos eléctricos y electrónicos que requieren una gestión diferenciada.',
    },
    {
      termino: 'SCADA',
      significado:
        'Sistema de supervisión, control y adquisición de datos de uno o varios procesos industriales.',
    },
    {
      termino: 'Sistema embebido',
      significado:
        'Sistema de cómputo dedicado a una tarea específica e integrado en el equipo que controla.',
    },
    {
      termino: 'Topología',
      significado:
        'Forma en que se conectan los dispositivos de una red, como bus, estrella, anillo o malla.',
    },
    {
      termino: 'Variador de frecuencia',
      significado:
        'Equipo que controla la velocidad de un motor mediante la variación de la frecuencia de alimentación.',
    },
  ],
  referencias: [
    {
      referencia:
        'Congreso de Colombia. (2013). Ley 1672 de 2013, por la cual se establecen los lineamientos para la adopción de una política pública de gestión integral de residuos de aparatos eléctricos y electrónicos (RAEE).',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53825',
    },
    {
      referencia:
        'Creus, A. (2010). Instrumentación industrial (8.ª ed.). Marcombo.',
      link: '',
    },
    {
      referencia:
        'International Electrotechnical Commission. (2013). IEC 61131-3:2013 Programmable controllers. Part 3: Programming languages.',
      link: 'https://webstore.iec.ch/en/publication/4552',
    },
    {
      referencia:
        'International Society of Automation. (s. f.). ISA-95 standard: Enterprise-control system integration.',
      link: 'https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard',
    },
    {
      referencia:
        'Ministerio de Minas y Energía. (2024). Resolución 40117 de 2024, por la cual se expide el Reglamento Técnico de Instalaciones Eléctricas (RETIE).',
      link: 'https://www.minenergia.gov.co/documents/11563/Resoluci%C3%B3n_40117_de_2024.pdf',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2015). Decreto 1072 de 2015, Decreto Único Reglamentario del Sector Trabajo.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=72173',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2019). Resolución 5018 de 2019, lineamientos en seguridad y salud en el trabajo en los procesos de generación, transmisión, distribución y comercialización de la energía eléctrica.',
      link: 'https://gestornormativo.creg.gov.co/gestor/entorno/docs/resolucion_mtra_5018_2019.htm',
    },
    {
      referencia:
        'Modbus Organization. (2012). MODBUS application protocol specification V1.1b3.',
      link: 'https://www.modbus.org/modbus-specifications',
    },
    {
      referencia: 'The Things Network. (s. f.). What are LoRa and LoRaWAN?',
      link: 'https://www.thethingsnetwork.org/docs/lorawan/what-is-lorawan/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06  <br> Responsable Ecosistema Virtual de Recursos Educativos Digitales  ',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Eliana Audrey Manchola Pérez ',
          cargo: 'Experto temático ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
        {
          nombre: 'Paola Alexandra Moya ',
          cargo: 'Evaluadora instruccional ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Juan Jose Calderon Gutierrez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Henry Alvarez Astudillo',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta ',
          cargo: 'Intérprete lenguaje de señas  ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura ',
          cargo: 'Intérprete lenguaje de señas ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada ',
          cargo: 'Animador y productor audiovisual ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Maria Carolina Tamayo Lopez ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos ',
          cargo: 'Locución ',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa ',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
