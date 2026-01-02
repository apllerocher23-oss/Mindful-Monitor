import { z } from "zod";

// Analysis Request
export const analyzeRequestSchema = z.object({
  text: z.string().min(1, "Text is required").max(1000, "Text limit is 1000 characters"),
});

// Sentiment/Emotion Data
export const sentimentItemSchema = z.object({
  label: z.string(),
  score: z.number(),
});

export const analyzeResponseSchema = z.object({
  score: z.number(), // Overall sentiment score (0-1)
  label: z.string(), // POSITIVE / NEGATIVE
  riskLevel: z.enum(["Low", "Medium", "High"]),
  isCrisis: z.boolean(),
  breakdown: z.array(z.object({
    name: z.string(),
    value: z.number(),
    fill: z.string(), // Hex color for chart
  })),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;
export type AnalyzeResponse = z.infer<typeof analyzeResponseSchema>;
