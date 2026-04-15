import type { LucideIcon } from "lucide-react";
import {
  Brain,
  Cpu,
  Camera,
  Mic,
  FileText,
  Database,
  ShieldCheck,
  Radio,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  "generative-ai": Brain,
  "machine-learning-core": Cpu,
  "computer-vision": Camera,
  "speech-audio": Mic,
  "nlp-text": FileText,
  "data-platform": Database,
  "mlops-reliability": ShieldCheck,
  "industrial-edge": Radio,
};

export function getCategoryIcon(key: string): LucideIcon {
  return map[key] ?? Cpu;
}
