
import { GoogleGenAI } from "@google/genai";

export const generateInsuranceAdvice = async (userPrompt: string) => {
  // Verificação de segurança para a API KEY
  const apiKey = process.env.API_KEY || '';
  
  if (!apiKey) {
    console.warn("API_KEY não encontrada. O assistente operará em modo de fallback.");
    return "Olá! O Daniel pode te atender agora mesmo no WhatsApp para uma consultoria personalizada: (11) 99141-2599.";
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `
          Você é o assistente virtual da Daniels Seguros, corretora do Daniel Silva.
          Responda como um consultor de seguros de luxo.
          Serviços: Auto, Residência, Vida, Saúde e Consórcios.
          Sempre direcione para o WhatsApp (11 991412599).
          Seja conciso e elegante.
        `,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um pequeno problema técnico. Por favor, fale diretamente com o Daniel no WhatsApp: 11 99141-2599.";
  }
};
