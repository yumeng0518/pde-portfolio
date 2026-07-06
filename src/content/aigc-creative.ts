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

/**
 * 上传作品步骤：
 * 1. 将封面图与视频放入 public/media/aigc/
 * 2. 按下方模板取消注释并填写条目
 *
 * 模板示例：
 * {
 *   id: "unique-id",
 *   title: "作品标题",
 *   subtitle: "作品描述",
 *   cover: "/media/aigc/cover.png",
 *   media: { type: "video", url: "/media/aigc/demo.mp4" },
 *   tags: ["标签1", "标签2"],
 *   tool: "Midjourney · Runway",
 * }
 */
export const aigcCreativeItems: AigcCreativeItem[] = [];
