// TODO: Replace with real Tavily API

export interface BriefData {
  sourceQueries: string[];
  synthesizedBrief: string;
}

const CANNED_BRIEFS: { keywords: string[]; brief: BriefData }[] = [
  {
    keywords: ["ai", "artificial intelligence", "machine learning", "llm"],
    brief: {
      sourceQueries: [
        "latest developments in artificial intelligence 2026",
        "AI industry trends and breakthroughs",
        "impact of large language models on society",
      ],
      synthesizedBrief: `The AI landscape continues to evolve rapidly. Recent developments include significant advances in multimodal models that can process text, images, audio, and video simultaneously. The industry has seen a shift toward smaller, more efficient models that can run on consumer hardware, democratizing access to AI capabilities.

Key trends include the rise of AI agents that can autonomously complete complex tasks, growing regulatory frameworks across the EU and US, and increasing integration of AI into everyday software tools. The debate around AI safety and alignment remains central, with major labs investing heavily in interpretability research.

On the economic front, AI-driven automation is reshaping industries from healthcare diagnostics to software development, with estimates suggesting productivity gains of 20-40% in knowledge work. However, concerns about job displacement and the digital divide persist, prompting calls for reskilling programs and policy interventions.`,
    },
  },
  {
    keywords: ["space", "nasa", "mars", "astronomy", "rocket"],
    brief: {
      sourceQueries: [
        "latest space exploration missions 2026",
        "commercial spaceflight industry updates",
        "new discoveries in astronomy",
      ],
      synthesizedBrief: `Space exploration is experiencing a renaissance driven by both government agencies and private companies. NASA's Artemis program continues progress toward sustained lunar presence, while SpaceX advances Starship development for eventual Mars missions. Blue Origin and Rocket Lab have expanded their launch capabilities significantly.

Recent astronomical discoveries include new insights into dark energy from the James Webb Space Telescope, detection of potentially habitable exoplanets within 50 light-years, and advances in understanding fast radio bursts. The growing commercial space station sector is preparing for the ISS transition period.

The space economy has grown substantially, with satellite internet constellations expanding global connectivity, space-based manufacturing experiments showing promise, and space tourism becoming more accessible. International cooperation and competition both intensify, with multiple nations developing independent launch capabilities.`,
    },
  },
  {
    keywords: ["climate", "environment", "sustainability", "energy", "green"],
    brief: {
      sourceQueries: [
        "climate change latest data and projections 2026",
        "renewable energy adoption global trends",
        "environmental policy breakthroughs",
      ],
      synthesizedBrief: `Climate science continues to refine its understanding of Earth's systems, with recent data showing accelerating changes in Arctic ice coverage and ocean heat content. Global average temperatures have continued to rise, though the rate of emissions growth has slowed in some regions due to renewable energy adoption.

The renewable energy transition is accelerating faster than most projections anticipated. Solar and wind energy costs have dropped to record lows, battery storage technology has improved significantly, and several nations have achieved periods of 100% renewable electricity generation. Nuclear energy is seeing renewed interest through small modular reactor designs.

Policy developments include expanded carbon pricing mechanisms, green finance standards gaining adoption, and growing corporate commitments to net-zero targets. However, significant gaps remain between commitments and actions, and adaptation funding for vulnerable communities continues to lag behind needs.`,
    },
  },
  {
    keywords: ["health", "medicine", "fitness", "wellness", "mental health"],
    brief: {
      sourceQueries: [
        "latest health and wellness research 2026",
        "medical breakthroughs and treatments",
        "mental health trends and approaches",
      ],
      synthesizedBrief: `Health and wellness research has made significant strides across multiple fronts. Advances in personalized medicine, powered by genomic data and AI-driven diagnostics, are enabling more targeted treatments. GLP-1 receptor agonists continue to reshape obesity treatment, with new formulations showing broader metabolic benefits.

Mental health awareness has reached new levels, with increased integration of mental health services into primary care. Digital therapeutics — app-based interventions backed by clinical evidence — have gained regulatory approval for conditions including anxiety, insomnia, and substance use disorders. Workplace mental health programs are becoming standard rather than exceptional.

Preventive health approaches are gaining momentum, with wearable technology providing increasingly sophisticated health monitoring. Research into longevity and aging has produced promising results in cellular senescence and metabolic pathways, though translation to clinical applications remains in early stages.`,
    },
  },
  {
    keywords: ["finance", "money", "investing", "crypto", "economy"],
    brief: {
      sourceQueries: [
        "global economic outlook 2026",
        "investment trends and market analysis",
        "financial technology innovations",
      ],
      synthesizedBrief: `The global economy is navigating a complex landscape of competing forces. Central banks in major economies have adjusted monetary policies in response to evolving inflation dynamics, while fiscal policies increasingly focus on industrial strategy and technology competitiveness. Labor markets show resilience despite ongoing structural shifts from automation.

Investment trends reflect growing interest in AI-related companies, infrastructure spending tied to energy transition, and emerging market opportunities. The venture capital landscape has recalibrated after a correction period, with more disciplined valuations and a focus on profitability over growth at all costs.

Financial technology continues to evolve, with embedded finance, real-time payments, and tokenization of traditional assets gaining traction. Regulatory frameworks for digital assets have matured significantly, providing clearer guidelines for institutional participation while maintaining consumer protections.`,
    },
  },
];

const GENERIC_BRIEF: BriefData = {
  sourceQueries: [
    "latest developments and news on this topic",
    "expert perspectives and analysis",
    "current trends and future outlook",
  ],
  synthesizedBrief: `This is a broad and evolving topic with multiple perspectives worth exploring. Recent developments suggest growing public interest and ongoing debate among experts about the best path forward. Key considerations include the pace of change, the stakeholders involved, and the long-term implications for society.

Various thought leaders have weighed in with different frameworks for understanding the current landscape. Some emphasize the opportunities for innovation and progress, while others highlight risks and the need for careful consideration. The most productive conversations tend to balance optimism with critical thinking.

Understanding the historical context helps frame current debates. What may seem like sudden shifts often have deep roots in earlier trends and decisions. Connecting past patterns to present developments can reveal important insights about where things might be heading.`,
};

export async function prepareBrief(
  topic: string,
  topicNotes?: string | null
): Promise<BriefData> {
  // TODO: Replace with real Tavily API
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const lowerTopic = (topic + " " + (topicNotes ?? "")).toLowerCase();

  for (const entry of CANNED_BRIEFS) {
    if (entry.keywords.some((kw) => lowerTopic.includes(kw))) {
      return entry.brief;
    }
  }

  return GENERIC_BRIEF;
}
