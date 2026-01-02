import { useMutation } from "@tanstack/react-query";
import { api, type AnalyzeRequest } from "@shared/routes";

export function useAnalyzeSentiment() {
  return useMutation({
    mutationFn: async (data: AnalyzeRequest) => {
      const validated = api.sentiment.analyze.input.parse(data);
      
      const res = await fetch(api.sentiment.analyze.path, {
        method: api.sentiment.analyze.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400 || res.status === 500) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Analysis failed');
        }
        throw new Error('Failed to analyze sentiment');
      }

      return api.sentiment.analyze.responses[200].parse(await res.json());
    },
  });
}
