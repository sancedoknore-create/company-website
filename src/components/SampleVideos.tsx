"use client";

import { useState } from "react";
import { LazyVideo } from "@/components/LazyVideo";
import { VideoModal } from "@/components/VideoModal";
import { sampleVideos } from "@/data/site";

function VideoCard({ video, onClick }: { video: (typeof sampleVideos)[number]; onClick: () => void }) {
  return (
    <article className="glass-panel group rounded-[2rem] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
      <button
        type="button"
        onClick={onClick}
        aria-label={`播放 ${video.title}`}
        className="relative aspect-video w-full overflow-hidden rounded-t-[2rem] bg-gradient-to-br from-slate-900 via-cyan-950/70 to-violet-950/60 text-left"
      >
        <LazyVideo
          src={video.src}
          muted
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:opacity-80 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-full bg-cyan-300 text-xl text-slate-950 shadow-2xl shadow-cyan-400/40 transition duration-300 group-hover:scale-110">
            <span className="absolute inset-0 rounded-full border border-cyan-100/60 animate-ping" />
            ▶
          </span>
        </div>
      </button>
      <div className="relative p-5">
        <p className="text-xs font-medium text-cyan-300">{video.type}</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{video.title}</h3>
      </div>
    </article>
  );
}

export function SampleVideos() {
  const [activeVideo, setActiveVideo] = useState<(typeof sampleVideos)[number] | null>(null);
  const [videoError, setVideoError] = useState(false);

  const fangzhen = sampleVideos.filter((v) => v.type === "仿真人精品漫");
  const sanD = sampleVideos.filter((v) => v.type === "3D 漫剧");
  const jieshuo = sampleVideos.filter((v) => v.type === "解说漫");

  const categories = [
    {
      label: "仿真人精品漫",
      description: "以 AI 拟真影像呈现人物表演与沉浸式剧情氛围，展示仿真人微漫剧的视觉质感与制作完成度。",
      videos: fangzhen,
    },
    {
      label: "3D 漫剧",
      description: "以三维角色、CG 场景和镜头调度呈现更强空间感与视觉冲击力，展示 3D 漫剧在玄幻、冒险、动作等题材中的表现力。",
      videos: sanD,
    },
    {
      label: "解说漫",
      description: "围绕剧情解说、内容二创和系列化栏目生产，适配短视频平台的高频分发需求，以高效率、强节奏实现平台传播。",
      videos: jieshuo,
    },
  ];

  return (
    <>
      {categories.map((cat) => (
        <div key={cat.label} className="mx-auto mt-14 max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1.5 text-sm font-semibold text-cyan-200">
              {cat.label}
            </span>
            <p className="text-sm text-slate-400">{cat.description}</p>
          </div>
          <div className={`grid gap-6 ${cat.videos.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : cat.videos.length === 2 ? "sm:grid-cols-2" : ""}`}>
            {cat.videos.map((video) => (
              <VideoCard
                key={video.src}
                video={video}
                onClick={() => { setActiveVideo(video); setVideoError(false); }}
              />
            ))}
          </div>
        </div>
      ))}

      <VideoModal
        open={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title ?? ""}
        label={activeVideo?.type ?? ""}
      >
        {videoError ? (
          <div className="grid aspect-video w-full place-items-center rounded-2xl bg-slate-900 text-center">
            <div>
              <p className="text-lg font-medium text-slate-400">视频加载失败</p>
              <p className="mt-2 text-sm text-slate-500">请检查网络连接后重试</p>
              <button
                type="button"
                onClick={() => setVideoError(false)}
                className="mt-4 rounded-full border border-cyan-300/40 px-5 py-2 text-sm text-cyan-200 transition hover:bg-cyan-300/10"
              >
                重试
              </button>
            </div>
          </div>
        ) : activeVideo ? (
          <video
            src={activeVideo.src}
            controls
            autoPlay
            className="aspect-video w-full rounded-2xl bg-black"
            onError={() => setVideoError(true)}
          />
        ) : null}
      </VideoModal>
    </>
  );
}
