import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

const HF_API_URL = "https://api-inference.huggingface.co/models/distilbert-base-uncased-finetuned-sst-2-english";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.sentiment.analyze.path, async (req, res) => {
    try {
      const { text } = api.sentiment.analyze.input.parse(req.body);

      // Call Hugging Face API
      const response = await fetch(HF_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Note: For public free tier, no token is strictly required but rate limits apply.
          // If a token were available, it would go here: "Authorization": `Bearer ${process.env.HF_TOKEN}`
        },
        body: JSON.stringify({ inputs: text }),
      });

      if (!response.ok) {
        throw new Error(`Hugging Face API error: ${response.statusText}`);
      }

      const result = await response.json();
      // Expected result shape for this model: [[{label: 'NEGATIVE', score: 0.9}, {label: 'POSITIVE', score: 0.1}]]
      // It returns an array of arrays.

      if (!Array.isArray(result) || !Array.isArray(result[0])) {
        throw new Error("Invalid response format from HF API");
      }

      const scores = result[0];
      const negative = scores.find((s: any) => s.label === 'NEGATIVE');
      const positive = scores.find((s: any) => s.label === 'POSITIVE');

      const negScore = negative ? negative.score : 0;
      const posScore = positive ? positive.score : 0;

      // Risk Logic
      let riskLevel: "Low" | "Medium" | "High" = "Low";
      let isCrisis = false;

      if (negScore > 0.9) {
        riskLevel = "High";
        isCrisis = true;
      } else if (negScore > 0.6) {
        riskLevel = "Medium";
      }

      // Breakdown for chart
      const breakdown = [
        { name: "Positive", value: Math.round(posScore * 100), fill: "#4ade80" }, // green-400
        { name: "Negative", value: Math.round(negScore * 100), fill: "#f87171" }, // red-400
      ];

      const output = {
        score: posScore, // Overall sentiment score (higher is better/positive)
        label: posScore > negScore ? "POSITIVE" : "NEGATIVE",
        riskLevel,
        isCrisis,
        breakdown
      };

      res.json(output);

    } catch (err) {
      console.error("Analysis failed:", err);
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid input" });
      } else {
        res.status(500).json({ message: "Analysis service unavailable" });
      }
    }
  });

  return httpServer;
}
