/**
 * Contextual internal links from blog posts to service detail pages.
 * Expand as new posts are added.
 */
export const blogPostRelatedServiceSlugs: Record<string, string[]> = {
  "from-pilot-to-scale-ml": ["ml-ci-cd-pipelines", "model-monitoring-drift", "anomaly-detection"],
  "rag-without-chaos": ["rag-enterprise", "semantic-search-internal", "llm-guardrails"],
  "computer-vision-qc": ["visual-quality-inspection", "object-detection-tracking", "video-analytics-occupancy"],
  "data-catalog-governance-playbook": ["data-governance-catalog", "data-warehouse-lakehouse", "privacy-preserving-ml"],
  "streaming-pipelines-reliability": ["real-time-streaming-pipelines", "anomaly-detection", "data-warehouse-lakehouse"],
  "feature-store-and-leakage": ["feature-store-ml", "ml-ci-cd-pipelines", "model-monitoring-drift"],
  "edge-inference-rollout-checklist": ["edge-inference-iot", "model-compression", "predictive-maintenance"],
  "voice-of-customer-nlp": ["sentiment-intent-analysis", "speech-to-text-farsi", "document-classification-routing"],
  "predictive-maintenance-beyond-accuracy": ["predictive-maintenance", "time-series-forecasting", "digital-twin-simulation-lite"],
  "llm-evaluation-beyond-benchmarks": ["llm-evaluation-harness", "llm-fine-tuning", "llm-guardrails"],
};

/** Blog slugs that reference a given service (inverse of blogPostRelatedServiceSlugs). */
export function getRelatedBlogSlugsForService(serviceSlug: string): string[] {
  const slugs: string[] = [];
  for (const [blogSlug, services] of Object.entries(blogPostRelatedServiceSlugs)) {
    if (services.includes(serviceSlug)) slugs.push(blogSlug);
  }
  return slugs;
}
