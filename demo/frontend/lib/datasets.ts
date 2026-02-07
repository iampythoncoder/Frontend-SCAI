export interface DatasetConfig {
  id: string;
  name: string;
  description: string;
  accentGroups: string[];
  approxClips: number;
  noiseLevel: "low" | "medium" | "high";
  socialImpact: string;
  source: string;
  channel: string;
  expectedFailureModes: string[];
  limitations: string[];
}

export const DATASETS: DatasetConfig[] = [
  {
    id: "librispeech",
    name: "LibriSpeech",
    description: "Clean, studio-quality speech from audiobooks",
    accentGroups: ["us", "england", "indian", "african", "australian"],
    approxClips: 100,
    noiseLevel: "low",
    socialImpact: "Widely used ASR benchmark but lacks diversity",
    source: "https://www.openslr.org/12",
    channel: "Studio recordings",
    expectedFailureModes: ["Accent bias", "Background noise"],
    limitations: ["Limited to read speech", "Narrow speaker demographics"],
  },
  {
    id: "mozilla-cv",
    name: "Mozilla Common Voice",
    description: "Diverse, crowd-sourced speech from volunteers",
    accentGroups: ["us", "england", "indian", "african", "australian"],
    approxClips: 80,
    noiseLevel: "medium",
    socialImpact: "Community-driven dataset for inclusive ASR",
    source: "https://commonvoice.mozilla.org/",
    channel: "Variable",
    expectedFailureModes: ["Background noise", "Recording quality"],
    limitations: ["Variable quality", "Uneven accent representation"],
  },
  {
    id: "fisher",
    name: "Fisher",
    description: "Telephone speech from conversational phone calls",
    accentGroups: ["us", "england", "indian", "african", "australian"],
    approxClips: 120,
    noiseLevel: "high",
    socialImpact: "Telephone speech benchmark for IVR systems",
    source: "https://catalog.ldc.upenn.edu/LDC2004S13",
    channel: "Telephone",
    expectedFailureModes: ["Bandwidth limitations", "Cross-talk"],
    limitations: ["Telephone quality", "Limited non-US accents"],
  },
  {
    id: "switchboard",
    name: "Switchboard",
    description: "Conversational telephony speech with multiple speakers",
    accentGroups: ["us", "england", "indian", "african", "australian"],
    approxClips: 90,
    noiseLevel: "medium",
    socialImpact: "Conversational speech benchmark for dialogue systems",
    source: "https://catalog.ldc.upenn.edu/LDC97S62",
    channel: "Telephone",
    expectedFailureModes: ["Overlapping speech", "Speaker diarization"],
    limitations: ["Telephone bandwidth", "Limited demographic diversity"],
  },
];

