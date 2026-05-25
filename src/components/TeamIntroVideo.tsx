"use client";

import Image from "next/image";
import { useState } from "react";
import { VideoModal } from "@/components/VideoModal";

const teamVideos = [
  {
    title: "制作部主管介绍",
    name: "何雪花",
    role: "制作部主管",
    description: "深耕红果短剧赛道，代表作累计热度突破6000万。代表作《修仙游戏入侵，氪金十亿当大帝》斩获3121万红果站内热度，登顶平台玄幻/重生类短剧榜首。另有《被考古曝光，全球都以为我是上仙》（1371万）、《全民修仙：开局加载金色词条》（1951万）等多部100集精品短剧成功上线。",
    src: "/videos/team-intro.mp4",
    cover: "/images/team-intro-cover.png",
  },
  {
    title: "团队风采展示",
    name: "刘芳余",
    role: "精品制作部主管",
    description: "深耕红果短剧赛道，资深精品漫剧制作。精通热血逆袭、古言穿书、都市玄门、悬疑深渊、玄幻CG、无限流规则等主流热门题材。深谙平台流量与观众爽点，以高节奏叙事、强人设、高能反转为核心，追求高留存、高完播、高转化。代表作：《穿书替嫁：世子妃飒爆全京城》（古风穿书，热度1400万+）。",
    src: "/videos/team-4.mp4",
    cover: "/images/team-1-cover.jpg",
  },
  {
    title: "团队风采展示",
    name: "赵双双",
    role: "编辑部主管",
    description: "深耕内容创作，原创小说《别惹那台情绪修复仪》与《实习生她不装了》两部作品总字数突破百万在番茄平台连载，分别覆盖科幻治愈、职场逆袭题材。另有改编小说《穿书替嫁：世子妃飒爆全京城》其短剧刚上线即在红果平台获得1450万热度。",
    src: "/videos/team-2.mp4",
    cover: "/images/team-2-cover.jpg",
  },
  {
    title: "团队风采展示",
    name: "姚茂雪",
    role: "剪辑部主管",
    description: "一位用画面讲故事的创作者。热爱剪辑与影像创作，擅长用细腻的镜头、流畅的节奏、恰到好处的音效，让平凡素材焕发生机。工作耐心专注，善于沟通理解需求，用心雕琢每一处细节，始终坚持用热爱与专业，做好每一部片子。",
    src: "/videos/team-3.mp4",
    cover: "/images/team-3-cover.jpg",
  },
  {
    title: "团队风采展示",
    name: "叶韦佳",
    role: "制作部组长",
    description: "红果漫剧制作者，擅长热血逆袭古言穿书、都市玄门、萌娃爽剧、悬疑深渊等爆款题材，精准把控平台流量与用户爽点。样片代表作《都市玄门：镇世灵妖》《神锤萌娃：谁敢惹我》《他来自深渊》等多部精品漫剧。",
    src: "/videos/team-1.mp4",
    cover: "/images/team-4-cover.jpg",
  },
  {
    title: "团队风采展示",
    name: "彭羽含",
    role: "制作部组长",
    description: "专注挖掘高热度、快节奏的精品漫剧，单剧热度覆盖1400万~3900万+。代表作《替嫁王妃是福星》热度3910万、《气运擂台：带领历史名将威震八方》热度3822万。专注推荐制作精良、剧情上头的优质漫剧。",
    src: "/videos/team-5.mp4",
    cover: "/images/team-5-cover.jpg",
  },
  {
    title: "团队风采展示",
    name: "胡浩",
    role: "制作部组长",
    description: "红果漫剧资深内容创作者，擅于制作热血逆袭、古言穿书、都市玄门、萌娃爽剧、悬疑深渊等爆款仿真人赛道。仿真人代表《穿书替嫁：世子妃飒爆全京城》热度破1400万，打造《他来自深渊》《满级舅舅，把我宠上天》等精品样片。",
    src: "/videos/team-6.mp4",
    cover: "/images/team-6-cover.jpg",
  },
];

export function TeamIntroVideo() {
  const [activeVideo, setActiveVideo] = useState<(typeof teamVideos)[number] | null>(null);
  const [videoError, setVideoError] = useState(false);

  return (
    <>
      {/* 所有团队视频，一排两个统一排版 */}
      <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2">
        {teamVideos.map((video) => (
          <div key={video.src} className="glass-panel grid gap-6 rounded-[2.5rem] p-5 sm:grid-cols-[1.2fr_0.8fr] sm:p-6">
            <button
              type="button"
              onClick={() => { setActiveVideo(video); setVideoError(false); }}
              aria-label={`播放 ${video.name} 介绍视频`}
              className="group relative aspect-video overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-cyan-950/70 to-violet-950/60 text-left ring-1 ring-white/10"
            >
              {video.cover ? (
                <Image src={video.cover} alt={`${video.name} ${video.role}`} fill sizes="(min-width: 768px) 28vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <video
                  src={video.src}
                  muted
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:opacity-80 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-slate-950/25" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.18),transparent_55%)]" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-cyan-300 text-xl text-slate-950 shadow-2xl shadow-cyan-400/40 transition duration-300 group-hover:scale-110">
                  <span className="absolute inset-0 rounded-full border border-cyan-100/60 animate-ping" />
                  ▶
                </span>
              </div>
            </button>
            <div className="relative flex flex-col justify-center p-1 sm:p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">{video.role}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">{video.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <VideoModal
        open={!!activeVideo}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.name ?? ""}
        label="制作团队介绍"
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
