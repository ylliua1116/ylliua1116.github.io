export type ResearchNode = {
 id: string; stage: string; title: string; title_zh: string;
 eyebrow: string; eyebrow_zh: string; detail: string; detail_zh: string;
 tags: string[]; tags_zh: string[]; paper?: string | null;
};
export const nodes: ResearchNode[] = [
  {
    "id": "identify",
    "stage": "upstream",
    "title": "Causal Evidence & Evaluation",
    "title_zh": "因果证据与评估",
    "eyebrow": "What can be inferred?",
    "eyebrow_zh": "能够推断什么？",
    "detail": "Study identification and policy evaluation with incomplete observations, uneven causal support and interference. Distinguish reliable evidence from predictions and examine how estimation uncertainty affects the final decision.",
    "detail_zh": "研究不完整观测、因果证据支持不均和网络干扰下的识别与策略评估，区分预测与可靠证据，并分析估计不确定性如何影响最终决策。",
    "tags": [
      "Causal inference",
      "Off-policy evaluation",
      "Uncertainty"
    ],
    "tags_zh": [
      "因果推断",
      "离线策略评估",
      "不确定性"
    ],
    "paper": "causal"
  },
  {
    "id": "agents",
    "stage": "upstream",
    "title": "Decision-Relevant Evidence",
    "title_zh": "决策相关证据",
    "eyebrow": "What is worth checking?",
    "eyebrow_zh": "哪些证据值得核验？",
    "detail": "Investigate how candidate actions, noisy observations and model outputs can be evaluated under limited verification budgets. Related exploratory work studies active visual evidence under occlusion and the limits of language-model evaluation under ambiguity.",
    "detail_zh": "研究有限核验预算下如何评估候选行动、带噪观测和模型输出；相关探索包括遮挡场景下的主动视觉证据，以及歧义条件下语言模型评估的局限。",
    "tags": [
      "Evidence acquisition",
      "Candidate evaluation",
      "Visual & language evidence"
    ],
    "tags_zh": [
      "证据获取",
      "候选评估",
      "视觉与语言证据"
    ],
    "paper": null
  },
  {
    "id": "communicate",
    "stage": "upstream",
    "title": "Communication & Information Value",
    "title_zh": "通信与信息价值",
    "eyebrow": "What is worth transmitting?",
    "eyebrow_zh": "哪些信息值得传输？",
    "detail": "Study how task relevance, semantic dependencies, and link reliability determine the information to transmit or protect under bandwidth, latency and energy constraints.",
    "detail_zh": "研究任务相关性、语义依赖及链路可靠性如何决定带宽、时延和能耗约束下值得传输或保护的信息。",
    "tags": [
      "Semantic communication",
      "Link adaptation",
      "Task value"
    ],
    "tags_zh": [
      "语义通信",
      "链路自适应",
      "任务价值"
    ],
    "paper": "semantic"
  },
  {
    "id": "decide",
    "stage": "midstream",
    "title": "Reliable Sequential Decisions",
    "title_zh": "可靠序贯决策",
    "eyebrow": "When is an action justified?",
    "eyebrow_zh": "何时可以采取行动？",
    "detail": "Study uncertainty-aware action selection and constrained online learning. Examine how evidence availability and action-dependent future states limit which policies can be compared and what guarantees are possible.",
    "detail_zh": "研究不确定性感知的行动选择与约束在线学习，分析证据可用性及行动改变未来状态时，哪些策略可以比较以及能够获得何种保证。",
    "tags": [
      "Online learning",
      "Regret",
      "Decision guarantees"
    ],
    "tags_zh": [
      "在线学习",
      "遗憾分析",
      "决策保证"
    ],
    "paper": "causal"
  },
  {
    "id": "adapt",
    "stage": "midstream",
    "title": "Learning Dynamics & Adaptation",
    "title_zh": "学习动力学与适应",
    "eyebrow": "When is an update useful?",
    "eyebrow_zh": "何时值得更新？",
    "detail": "Study selective model updates and re-evaluation of prior decisions under delayed feedback, drift and limited computation. Related work on generative learning distinguishes statistical visibility, fitting difficulty and the value of an update.",
    "detail_zh": "研究延迟反馈、分布漂移和计算受限条件下的选择性模型更新与既有决策复核；生成式学习相关研究区分统计可辨识性、拟合难度与更新价值。",
    "tags": [
      "Selective adaptation",
      "Policy re-evaluation",
      "Learning dynamics"
    ],
    "tags_zh": [
      "选择性适应",
      "策略再评估",
      "学习动力学"
    ],
    "paper": "causal"
  },
  {
    "id": "cooperate",
    "stage": "midstream",
    "title": "Distributed & Cooperative Learning",
    "title_zh": "分布式与协同学习",
    "eyebrow": "How should agents coordinate?",
    "eyebrow_zh": "智能体如何协作？",
    "detail": "Study cooperative decisions and federated policy learning when agents share bandwidth, energy and sensing tasks. Investigate when locally useful updates remain useful at the system level.",
    "detail_zh": "研究智能体共享带宽、能量和感知任务时的协同决策与联邦策略学习，分析局部有效的更新何时仍对系统整体有益。",
    "tags": [
      "Federated learning",
      "Multi-agent coordination",
      "Shared resources"
    ],
    "tags_zh": [
      "联邦学习",
      "多智能体协作",
      "共享资源"
    ],
    "paper": "offloading"
  },
  {
    "id": "ocean",
    "stage": "downstream",
    "title": "Maritime Edge & Robotic Sensing",
    "title_zh": "海洋边缘智能与机器人感知",
    "eyebrow": "System testbeds",
    "eyebrow_zh": "系统验证场景",
    "detail": "Use maritime sensing, UAV–USV offloading and robotic inspection as application settings for resource-aware coordination and perception. Distinguish computational evaluation from physical deployment.",
    "detail_zh": "以海洋感知、无人机—无人艇任务卸载及机器人检测作为资源感知协作与感知的应用场景，区分计算实验与真实部署。",
    "tags": [
      "Maritime IoT",
      "Edge computing",
      "Robotic inspection"
    ],
    "tags_zh": [
      "海洋物联网",
      "边缘计算",
      "机器人检测"
    ],
    "paper": "offloading"
  },
  {
    "id": "lowalt",
    "stage": "downstream",
    "title": "Autonomous & Mobile Systems",
    "title_zh": "自主与移动系统",
    "eyebrow": "Decisions under partial observability",
    "eyebrow_zh": "部分可观测下的决策",
    "detail": "Explore how mobile and autonomous agents acquire information and coordinate under partial observability, time constraints and changing environments. A research direction includes decision-relevant sensing for occluded scenes.",
    "detail_zh": "探索移动与自主智能体在部分可观测、时间约束和动态环境下的信息获取与协作；研究方向包括遮挡场景中的决策相关感知。",
    "tags": [
      "Mobile agents",
      "Active sensing",
      "Partial observability"
    ],
    "tags_zh": [
      "移动智能体",
      "主动感知",
      "部分可观测"
    ],
    "paper": "offloading"
  },
  {
    "id": "sags",
    "stage": "downstream",
    "title": "Heterogeneous Network Optimization",
    "title_zh": "异构网络优化",
    "eyebrow": "Resource-constrained infrastructure",
    "eyebrow_zh": "资源受限的网络基础设施",
    "detail": "Investigate routing, inventory-aware resource allocation and communication reliability in heterogeneous networks, including secure key delivery. Cross-domain integration is a longer-term research direction.",
    "detail_zh": "研究异构网络中的路由、库存感知资源分配及通信可靠性，包括安全密钥交付；跨域网络融合是长期研究方向。",
    "tags": [
      "Routing",
      "Resource allocation",
      "Secure communication"
    ],
    "tags_zh": [
      "路由",
      "资源分配",
      "安全通信"
    ],
    "paper": null
  }
] as ResearchNode[];
