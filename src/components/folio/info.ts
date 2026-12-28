import { featuredProjects } from "@/content/projects";

export const asset = (file:string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + file;
export const groups = ["全部", "AI 产品", "交互设计", "品牌官网"];
const descriptors: Record<string, [number, string, string]> = {
  "geo-portal": [1, "美团 GEO 门户", "把搜索意图分析、策略生成和内容分发放进同一个工作台。"],
  "meiling-ai-tools": [1, "美团创意中心 · 美灵 AI", "让员工和外部供应商在各自的权限范围内使用 AI 创作工具。"],
  "flower-destination-recommend": [2, "赏花目的地推荐", "结合花期、实拍和地图，帮用户选出周末值得去的赏花地点。"],
  "food-play-card": [2, "美食玩法卡", "用一次翻卡，把浏览外卖菜单变成轻松的选择。"],
  "frog-writing-platform": [3, "蛙蛙写作平台", "重新组织官网内容，让首次访问的用户更快找到写作入口。"],
};

export const works = featuredProjects.map(project => {
  const [group, title, line] = descriptors[project.slug] ?? [0, project.title, project.subtitle];
  return { project, group, title, line, href: "/work/" + project.slug + "/" };
});

export const practice = [
  ["产品研究", "先弄清楚用户在哪一步停下来。做美灵 AI 时，我分别梳理了员工和供应商的创作流程，找出了工具权限和素材送审的差异。"],
  ["交互设计", "我用能点、能切换的原型验证关键操作。比如在赏花项目里，用户点地图或滑动地点卡片，都能看到同一处花期和实拍信息。"],
  ["开发与验证", "我会用 React 和 AI 辅助编程把方案做出来。做 GEO 门户时，我先用脚本验证重复任务，再把可复用的步骤放到工作台里。"],
];
