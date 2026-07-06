export type AigcCreativeItem = {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  media?: {
    type: "image" | "video";
    url: string;
  };
  tags: string[];
  tool: string;
};

export const aigcCreativeItems: AigcCreativeItem[] = [
  {
    id: "meiling-creative-suite",
    title: "美灵 AI 创意工具集",
    subtitle: "多模态 AIGC 能力聚合的视觉与交互探索",
    cover: "/media/MLAI/ML封面.png",
    media: { type: "video", url: "/media/MLAI/美灵-1.mp4" },
    tags: ["AIGC 平台", "多模态", "工具聚合"],
    tool: "Midjourney · SD · 自研模型",
  },
  {
    id: "food-card-illustration",
    title: "美食玩法卡插画",
    subtitle: "AI 辅助生成的抽卡插画与视觉体系",
    cover: "/media/food-card/visual-design.png",
    media: { type: "video", url: "/media/food-card/flip-card-demo.mp4" },
    tags: ["插画", "互动营销", "品牌视觉"],
    tool: "Midjourney · Figma",
  },
  {
    id: "flower-season-visual",
    title: "赏花活动视觉",
    subtitle: "春日氛围感场景与花瓣动效创意",
    cover: "/media/flower/cover.png",
    media: { type: "video", url: "/media/flower/demo-video.mp4" },
    tags: ["活动视觉", "场景设计", "C 端增长"],
    tool: "AI 生图 · Framer Motion",
  },
  {
    id: "frog-brand-visual",
    title: "蛙蛙品牌视觉",
    subtitle: "Vibe Coding 驱动的品牌官网视觉语言",
    cover: "/media/frog-writing/final-result.png",
    media: { type: "video", url: "/media/frog-writing/design-solution.mp4" },
    tags: ["品牌官网", "视觉系统", "0→1"],
    tool: "CatDesk · CatPaw",
  },
  {
    id: "geo-content-creative",
    title: "GEO 内容创意",
    subtitle: "AI 搜索优化场景下的内容视觉表达",
    cover: "/media/GEO/c818ee98629096f274f27e6d64547a95.png",
    media: { type: "video", url: "/media/GEO/geo-1.mp4" },
    tags: ["B 端平台", "内容营销", "AI 搜索"],
    tool: "AI 文案 · 自研生成",
  },
  {
    id: "food-card-hero",
    title: "外卖互动视觉",
    subtitle: "3D 翻卡交互与卡面视觉的创意组合",
    cover: "/media/food-card/hero-overview.png",
    media: { type: "video", url: "/media/food-card/full-demo.mp4" },
    tags: ["H5 互动", "3D 动效", "增长实验"],
    tool: "Cursor · AI Coding",
  },
];
