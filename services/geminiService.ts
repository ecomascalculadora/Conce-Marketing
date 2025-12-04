import { GoogleGenAI } from "@google/genai";
import { SlideData } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSlideInsights = async (slide: SlideData): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Error: API Key faltante. Por favor configure su API Key.";

  const prompt = `
    Contexto: Propuesta de "Plan Inicial de Construcción de Marca" para la Dra. Carla Villouta (Rubro Médico/Salud).
    Diapositiva Actual: ${slide.title}
    Subtítulo: ${slide.subtitle || ''}
    Puntos Clave: ${slide.content.join(', ')}
    Contexto adicional: ${slide.context || ''}

    TAREA:
    Genera un texto complementario que profundice técnicamente en esta etapa.
    
    OBJETIVO:
    Explicar el valor estratégico y el "por qué" de estos puntos para una marca médica profesional. No saludes ni te despidas.
    
    Reglas de estilo:
    1. Tono: Profesional, corporativo, estratégico y experto.
    2. Perspectiva: Impersonal (evita "yo", "nosotros", "te explico"). Usa frases como "Esta etapa permite...", "El objetivo es...", "Estratégicamente se busca...".
    3. Contenido: Expande la información de los bullets, no la repitas. Enfócate en beneficios tangibles (posicionamiento, autoridad, captación).
    4. Extensión: Entre 50 y 80 palabras. Conciso.
    5. Formato: Texto plano. Usa negritas (**) para resaltar 1 o 2 conceptos clave de marketing.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No se pudo generar el análisis.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Generando análisis estratégico complementario...";
  }
};