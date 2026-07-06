"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { aigcCreativeItems, type AigcCreativeItem } from "@/content/aigc-creative";
import { FadeIn } from "@/components/ui/motion";

function CreativeCard({
  item,
  index,
}: {
  item: AigcCreativeItem;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const showVideo = hovered && item.media?.type === "video";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.06,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group overflow-hidden rounded-2xl border border-black/[0.04] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {showVideo ? (
          <video
            src={item.media!.url}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.cover}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[10px] font-medium text-[var(--accent-secondary)] backdrop-blur-sm">
          {item.tool}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-sm font-bold tracking-[-0.01em]">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
          {item.subtitle}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--accent-secondary)]/[0.08] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function AigcCreativeSection() {
  return (
    <section id="aigc" className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              AIGC Creative
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-lg font-bold text-[var(--accent-secondary)]">•</span>
              <h2 className="text-2xl font-bold tracking-[-0.02em]">AIGC 创意</h2>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">
              探索 AI 生成式创意在不同业务场景下的视觉表达——从图像、视频到品牌视觉，将 AIGC
              能力转化为可感知的创意产出。
            </p>
          </div>
        </FadeIn>

        {aigcCreativeItems.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aigcCreativeItems.map((item, index) => (
              <CreativeCard key={item.id} item={item} index={index} />
            ))}
          </div>
        ) : (
          <FadeIn delay={0.1}>
            <div className="mt-10 flex aspect-[4/3] max-w-md items-center justify-center rounded-2xl border border-dashed border-black/[0.08] bg-white/50">
              <p className="text-sm text-[var(--muted)]">视频作品即将上线</p>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
