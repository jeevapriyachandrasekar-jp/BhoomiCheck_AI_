import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeLandRecord(village: string, surveyNumber: string): Promise<SearchResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the legal risk for land in village "${village}" with survey number "${surveyNumber}". 
    Generate a realistic search result including land record details, ownership lineage (last 30 years), 
    any simulated court cases (historical or ongoing), and a predictive risk analysis score.
    The response should be in JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          landRecord: {
            type: Type.OBJECT,
            properties: {
              surveyNumber: { type: Type.STRING },
              village: { type: Type.STRING },
              district: { type: Type.STRING },
              state: { type: Type.STRING },
              ownerName: { type: Type.STRING },
              area: { type: Type.STRING },
              landType: { type: Type.STRING },
              encumbranceStatus: { type: Type.STRING, enum: ["Clear", "Pending", "Disputed"] },
              ownershipLineage: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    year: { type: Type.INTEGER },
                    owner: { type: Type.STRING },
                    transferType: { type: Type.STRING }
                  },
                  required: ["year", "owner", "transferType"]
                }
              }
            },
            required: ["surveyNumber", "village", "district", "state", "ownerName", "area", "landType", "encumbranceStatus", "ownershipLineage"]
          },
          courtCases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                caseNumber: { type: Type.STRING },
                court: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["Ongoing", "Resolved", "Appealed"] },
                parties: { type: Type.STRING },
                summary: { type: Type.STRING },
                year: { type: Type.INTEGER }
              },
              required: ["caseNumber", "court", "status", "parties", "summary", "year"]
            }
          },
          riskAnalysis: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.INTEGER, description: "0-100, where 100 is high risk" },
              litigationProbability: { type: Type.NUMBER },
              factors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    score: { type: Type.INTEGER },
                    description: { type: Type.STRING }
                  },
                  required: ["label", "score", "description"]
                }
              },
              recommendation: { type: Type.STRING }
            },
            required: ["overallScore", "litigationProbability", "factors", "recommendation"]
          }
        },
        required: ["landRecord", "courtCases", "riskAnalysis"]
      }
    }
  });

  const text = response.text;
  return JSON.parse(text);
}
