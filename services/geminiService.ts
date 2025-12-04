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
    Contexto: Presentación del "Plan Inicial de Construcción de Marca" para la Dra. Carla Villouta (Rubro Médico/Salud).
    Diapositiva Actual: ${slide.title}
    Subtítulo: ${slide.subtitle || ''}
    Contenido visible en la lámina: ${slide.content.join(', ')}
    Contexto interno: ${slide.context || ''}

    ROL:
    Actúa como un estratega de marketing médico senior redactando la sección de "Racional Estratégico" de un informe final.

    TAREA:
    Genera un párrafo de profundización técnica que complemente los puntos visibles. NO repitas lo que ya dice la lámina. Explica la estrategia subyacente.

    REGLAS DE FORMATO Y TONO:
    1. Estilo: Redacción técnica, ejecutiva y directa. Estilo "Informe de Consultoría".
    2. Perspectiva: Totalmente impersonal y objetiva. NUNCA uses "yo", "nosotros", "te recomiendo", "hola", "Cristian".
    3. Enfoque: Céntrate en el beneficio comercial, la autoridad médica y la conversión de pacientes.
    4. Estructura: Un solo párrafo sólido o dos breves. Usa **negritas** para resaltar conceptos de alto valor (ej: **retorno de inversión**, **autoridad digital**, **pacientes cualificados**).
    5. Longitud: Máximo 60-70 palabras.

    Ejemplo de salida deseada:
    "La consolidación de una **Identidad Visual** coherente no es meramente estética; establece la primera barrera de confianza con el paciente. Al definir pilares claros, se facilita la **captación orgánica** y se diferencia la práctica médica en un mercado saturado."
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Análisis estratégico no disponible.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Cargando análisis complementario...";
  }
};