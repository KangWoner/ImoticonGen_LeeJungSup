
import { GoogleGenAI } from "@google/genai";
import { Persona, EmoticonTheme } from "../types";
import { STYLE_GUIDE } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

// 지연 함수
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 재시도 로직을 포함한 생성 함수
const callGenerateWithRetry = async (prompt: string, retries = 5, initialBackoff = 5000): Promise<string> => {
  let backoff = initialBackoff;
  for (let i = 0; i < retries; i++) {
    try {
      const ai = getAI(); // 최신 API 키 반영을 위해 매번 인스턴스 생성 권장
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "1:1" } },
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("이미지 데이터가 응답에 포함되지 않았습니다.");
    } catch (error: any) {
      const isRateLimit = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
      
      if (i === retries - 1) {
        throw new Error(isRateLimit ? "API 할당량이 일시적으로 소진되었습니다. 잠시 후 다시 시도해주세요." : "이미지 생성 오류가 발생했습니다.");
      }

      // 할당량 초과인 경우 더 긴 대기 시간 적용
      const waitTime = isRateLimit ? backoff : 2000;
      console.warn(`Attempt ${i + 1} failed (${isRateLimit ? 'Rate Limit' : 'Error'}). Retrying after ${waitTime}ms...`);
      
      await delay(waitTime);
      if (isRateLimit) backoff *= 2; // 지수 백오프 적용
    }
  }
  throw new Error("재시도 횟수를 초과했습니다.");
};

export const generateEmoticonImage = async (
  persona: Persona,
  theme: EmoticonTheme,
  customSubject?: string,
  caption?: string
): Promise<string> => {
  const prompt = `
    Artistic emoticon image in the classical style of Korean master painter Lee Jung-seop. 
    Subject: A stylized ${persona.name} character representing "${theme.name}" (${theme.description}).
    ${customSubject ? `Context: ${customSubject}.` : ""}
    ${caption ? `Include calligraphic Korean text: "${caption}".` : ""}
    
    Character characteristics: ${persona.characteristics}
    Expression/Action: ${theme.examples}
    
    Visual Style:
    - ${STYLE_GUIDE.positivePrompts.join(", ")}
    - IMPORTANT: Use abstract, expressive, and artistic forms only. 
    - The style should be reminiscent of early 20th-century modern art, focusing on dynamic strokes and raw textures.
    
    Avoid: ${STYLE_GUIDE.negativePrompts.join(", ")}
  `.trim();

  return await callGenerateWithRetry(prompt);
};

export const editEmoticonImage = async (
  originalImageUrl: string,
  newCaption: string,
  persona: Persona,
  theme: EmoticonTheme
): Promise<string> => {
  const ai = getAI();
  const base64Data = originalImageUrl.split(',')[1];
  
  const prompt = `
    Modify the provided artwork. Maintain the exact same Lee Jung-seop painting style, composition, and persona. 
    Update the message/text in the image to the Korean phrase: "${newCaption}".
    The text must be integrated as part of the painting, appearing as if scratched or painted with a thick brush.
    Keep the thick black outlines and earthy ochre/cerulean color palette.
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: 'image/png' } },
          { text: prompt }
        ],
      },
      config: { imageConfig: { aspectRatio: "1:1" } },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data during edit");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};
