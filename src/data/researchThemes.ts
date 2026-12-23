export interface ResearchTheme {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  keywords: string[];
  keywordsZh: string[];
  nodes: string[];
}

// Research questions, not manuscript records.
export const researchThemes: ResearchTheme[] = [
  {
    "id": "reliability",
    "title": "Causal Evaluation & Reliable Decisions",
    "titleZh": "因果评估与可靠决策",
    "description": "How much can available evidence justify, and when should a system abstain or seek more information?",
    "descriptionZh": "现有证据能支持怎样的决策，何时需要暂缓行动或获取更多信息？",
    "keywords": [
      "Causal inference",
      "Uncertainty",
      "Selection"
    ],
    "keywordsZh": [
      "因果推断",
      "不确定性",
      "选择"
    ],
    "nodes": [
      "identify",
      "agents",
      "decide"
    ]
  },
  {
    "id": "selection",
    "title": "Information Acquisition & Communication",
    "titleZh": "信息获取与通信",
    "description": "How should scarce verification, sensing and communication resources be allocated according to their decision value?",
    "descriptionZh": "如何依据决策价值分配有限的核验、感知和通信资源？",
    "keywords": [
      "Adaptive acquisition",
      "Semantic communication",
      "Active sensing"
    ],
    "keywordsZh": [
      "自适应采集",
      "语义通信",
      "主动感知"
    ],
    "nodes": [
      "agents",
      "communicate",
      "lowalt"
    ]
  },
  {
    "id": "adaptation",
    "title": "Learning Dynamics & Model Adaptation",
    "titleZh": "学习动力学与模型适应",
    "description": "When does additional computation or feedback improve a model or justify revisiting an earlier decision?",
    "descriptionZh": "何时额外计算或反馈能够改善模型，或值得重新评估既有决策？",
    "keywords": [
      "Selective updates",
      "Policy re-evaluation",
      "Generative learning"
    ],
    "keywordsZh": [
      "选择性更新",
      "策略再评估",
      "生成式学习"
    ],
    "nodes": [
      "adapt",
      "decide",
      "cooperate"
    ]
  },
  {
    "id": "frontiers",
    "title": "Cooperative Intelligence & Networked Systems",
    "titleZh": "协同智能与网络化系统",
    "description": "How can distributed agents coordinate and act when their decisions alter shared resources and future opportunities?",
    "descriptionZh": "分布式智能体的决策会改变共享资源与未来机会时，如何可靠协同？",
    "keywords": [
      "Federated learning",
      "Online optimization",
      "Edge systems"
    ],
    "keywordsZh": [
      "联邦学习",
      "在线优化",
      "边缘系统"
    ],
    "nodes": [
      "cooperate",
      "ocean",
      "lowalt",
      "sags",
      "communicate"
    ]
  }
];
