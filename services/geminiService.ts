import { GoogleGenAI } from "@google/genai";
import { BrandAuditRequest } from "../types";

// Initialize the client only if the key is present (handled gracefully in UI if not)
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateBrandAudit = async (data: BrandAuditRequest): Promise<string> => {
  if (!apiKey) {
    return "API Anahtarı bulunamadı. Lütfen sistem yöneticisiyle iletişime geçin veya demo modunda devam edin.";
  }

  try {
    const prompt = `
      Sen "Marka Kliniği" adında prestijli bir 360 derece iletişim ajansının Baş Stratejistisin.
      Görevin, aşağıdaki marka bilgilerini analiz etmek ve kısa, etkileyici, uygulanabilir bir "Marka Reçetesi" (Stratejik Tavsiye) yazmak.
      
      Marka Adı: ${data.brandName}
      Sektör: ${data.industry}
      Hedef Kitle: ${data.targetAudience}
      Ana Sorun/Hedef: ${data.mainChallenge}

      Lütfen cevabı şu formatta ver (HTML etiketleri kullanmadan, sadece metin):
      1. Teşhis: Markanın mevcut durumuna dair 1 cümlelik keskin bir tespit.
      2. Reçete: İletişim, pazarlama veya markalaşma üzerine 3 maddelik somut öneri listesi.
      3. Dozaj: Motive edici kısa bir kapanış cümlesi.

      Ton: Profesyonel, güven verici, hafif tıbbi metaforlar içeren (klinik temasına uygun) ama modern bir dil.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Şu anda reçetenizi oluşturamıyoruz. Lütfen daha sonra tekrar deneyiniz.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Bir hata oluştu. Lütfen bağlantınızı kontrol edip tekrar deneyin.";
  }
};