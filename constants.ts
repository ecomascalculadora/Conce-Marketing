import { ProposalData } from './types';

export const PROPOSAL_CONTENT: ProposalData = {
  client: "Dra. Carla Villouta",
  provider: "Cristian Norambuena Cares - Conce Marketing",
  area: "Marketing y Comunicaciones",
  service: "Plan Inicial de Construcción de Marca",
  slides: [
    {
      id: 'cover',
      title: "Plan Inicial de Construcción de Marca",
      subtitle: "Propuesta Estratégica para Dra. Carla Villouta",
      type: 'intro',
      content: [
        "Objetivo: Construir una base optimizada desde el inicio de la Marca.",
        "Alcance: Branding, Contenido Orgánico, Asesoría de Negocio y Campañas Publicitarias.",
        "Herramientas: Google Drive + Notion + Carta Gantt para centralización.",
        "Duración Estimada: 6 Meses."
      ],
      context: "Introducción general del proyecto."
    },
    {
      id: 'stage-1',
      title: "Etapa 1: Branding",
      subtitle: "Identidad y Concepto",
      type: 'stage',
      content: [
        "Identidad: Definición del ADN de la marca personal médica.",
        "Público y Segmentos: Análisis de pacientes ideales.",
        "Propuesta de Valor: Qué diferencia a la Dra. Villouta.",
        "Pilares de Identidad & Tono Comunicacional.",
        "Identidad Visual: Marca Gráfica (Logo) y Línea Gráfica.",
        "Diseño y Desarrollo Web + Redes Sociales."
      ],
      context: "Enfocarse en la importancia de la confianza y profesionalismo en el branding médico."
    },
    {
      id: 'stage-2',
      title: "Etapa 2: Contenido Orgánico",
      subtitle: "Estrategia y Gestión",
      type: 'stage',
      content: [
        "Definición de Estrategia: Creación de Pilares de Contenido educativos y comerciales.",
        "Diseño y Desarrollo de piezas para RRSS (Instagram/LinkedIn/TikTok).",
        "Gestión y Dirección con otros profesionales.",
        "Sesiones de Fotos y Piezas Audiovisuales."
      ],
      context: "El contenido médico debe educar para vender. Sugerir tipos de contenido para doctores."
    },
    {
      id: 'stage-3',
      title: "Etapa 3: Asesoría de Negocio",
      subtitle: "Modelo y Estrategia Comercial",
      type: 'stage',
      content: [
        "Revisión del Modelo de Negocios: Enfoque en propuesta diferenciadora.",
        "Estrategia Comercial: Guía para el primer semestre de 2025.",
        "Optimización de servicios médicos ofrecidos."
      ],
      context: "Cómo una doctora puede estructurar su negocio para maximizar rentabilidad y calidad de atención."
    },
    {
      id: 'stage-4',
      title: "Etapa 4: Campañas Publicitarias",
      subtitle: "Posicionamiento y Venta",
      type: 'stage',
      content: [
        "Meta Ads: Configuración de Portfolio, Píxel y API de conversiones.",
        "Google Ads: Configuración de Tag Manager y Seguimiento.",
        "Estrategia de Anuncios: Alcance y Captación de Pacientes.",
        "Informes de Gestión: Análisis de ROI y resultados mensuales."
      ],
      context: "Importancia de la segmentación local para consultas médicas."
    },
    {
      id: 'financial',
      title: "Inversión y Condiciones",
      subtitle: "Propuesta Económica",
      type: 'financial',
      content: [
        "Valor Real: Fee Mensual $650.000 + IVA.",
        "✨ Oferta Pequeña Empresa/Pago Contado: $350.000 + IVA Mensual.",
        "Duración del beneficio: 6 Meses.",
        "Nota: La inversión publicitaria (pago a Google/Meta) es directa del cliente.",
        "Validez: Hasta Diciembre 2025."
      ],
      context: "Resaltar el ahorro significativo y el retorno de inversión."
    }
  ]
};