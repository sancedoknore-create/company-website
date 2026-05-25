import { BackToTop } from "@/components/BackToTop";
import { LoadingScreen } from "@/components/LoadingScreen";
import { PlanetNav } from "@/components/PlanetNav";
import { SampleVideos } from "@/components/SampleVideos";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StarField } from "@/components/StarField";
import { TeamIntroVideo } from "@/components/TeamIntroVideo";
import { capabilities, metrics, navItems, portfolioTypes, productionSteps, services, site, solutions } from "@/data/site";

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen overflow-hidden text-white">
      <LoadingScreen />
      <StarField />
      <div className="relative z-10">
      {/* Planet Navigation Hero */}
      <PlanetNav />

      <div className="section-divider" />

      <section id="capabilities" className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="glow-orb -left-20 top-20 -z-10 h-72 w-72 bg-cyan-400/10" />
        <ScrollReveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="以 AI 技术重塑漫剧内容生产链路"
            description="围绕精品漫剧与微短剧生产，公司构建技术研发与内容创作双轮驱动体系，兼具规模化产能与精品化制作能力。"
          />
        </ScrollReveal>
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
          {capabilities.map((item, index) => (
            <ScrollReveal key={item.title} delay={index + 1}>
              <article className="glass-panel group rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 h-full">
                <div className="relative mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/30">
                  0{index + 1}
                </div>
                <h3 className="relative text-xl font-semibold text-white">{item.title}</h3>
                <p className="relative mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="solutions" className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
        <ScrollReveal>
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Solutions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              覆盖 2D、3D、仿真人、解说漫、游戏 PV、广告六大形态的内容矩阵
            </h2>
            <div className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              覆盖玄幻重生、都市情感、悬疑反转、轻喜爽剧、历史脑洞、垂类解说、游戏宣发与品牌广告等多元题材，灵活适配不同平台规则、受众偏好与内容发行节奏。
            </p>
          </div>
        </ScrollReveal>
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item, index) => (
            <ScrollReveal key={item} delay={Math.min(index + 1, 5)}>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-100 shadow-xl shadow-slate-950/30 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06]">
                <span className="mr-3 text-cyan-300">◆</span>
                {item}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="samples" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Samples"
            title="AI 漫剧样片展示"
            description=""
          />
        </ScrollReveal>
        <ScrollReveal>
          <SampleVideos />
        </ScrollReveal>
      </section>

      <div className="section-divider" />

      <section id="showcase" className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="glow-orb -right-24 top-12 -z-10 h-80 w-80 bg-violet-500/10" />
        <ScrollReveal>
          <SectionHeading
            eyebrow="Showcase"
            title="六类作品方向，覆盖平台主流内容需求"
            description="以作品类型为展示入口，帮助合作方快速判断题材适配度、视觉风格和制作方向。"
            nowrapTitle={false}
          />
        </ScrollReveal>
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolioTypes.map((item, index) => (
            <ScrollReveal key={item.title} delay={index + 1}>
              <article className="glass-panel group rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 h-full">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl" />
                <p className="relative text-sm font-medium text-cyan-300">{item.tag}</p>
                <h3 className="relative mt-6 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="relative mt-5 text-sm leading-7 text-slate-300">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="process" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Workflow"
            title="AI 漫剧全流程制作体系"
            description="从题材策划到平台发行，每个环节都有明确分工和质量把控，兼顾制作效率与内容完成度。"
          />
        </ScrollReveal>
        <ScrollReveal>
          <div className="glass-panel mx-auto mt-14 max-w-5xl rounded-[2rem] p-6 md:p-8">
            <div className="relative grid gap-4 md:grid-cols-2">
              {productionSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-4 rounded-3xl bg-slate-950/70 p-5 ring-1 ring-white/10 transition hover:bg-cyan-300/[0.06]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cyan-300/10 text-sm font-semibold text-cyan-200 ring-1 ring-cyan-300/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-slate-100">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <div className="section-divider" />

      <section id="services" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Services"
            title="双制作中心协同，支撑精品化与规模化交付"
            description="从内容策划、制作执行到平台发行，形成内容生产与市场运营的完整商业闭环。"
          />
        </ScrollReveal>
        <div className="mx-auto mt-14 grid max-w-7xl gap-6 lg:grid-cols-3">
          {services.map((item, index) => (
            <ScrollReveal key={item.title} delay={index + 1}>
              <article className="glass-panel rounded-[2rem] p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 h-full">
                <h3 className="relative text-2xl font-semibold text-white">{item.title}</h3>
                <p className="relative mt-5 leading-8 text-slate-300">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="team" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Team"
            title="制作团队介绍"
            description="走近叁视漫制作团队，了解精品漫剧背后的创作流程、质量管理与团队协作能力。"
          />
        </ScrollReveal>
        <ScrollReveal>
          <TeamIntroVideo />
        </ScrollReveal>
      </section>

      <div className="section-divider" />

      <section id="about" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <div className="glass-panel mx-auto max-w-7xl rounded-[2.5rem] p-8 backdrop-blur md:p-12">
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">About</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">技术赋能内容，精品引领市场</h2>
              </div>
              <p className="relative text-base leading-9 text-slate-300 sm:text-lg">
                重庆叁视漫科技有限责任公司成立于 2026 年 2 月 13 日，总部位于重庆市沙坪坝区，是一家专注 AI 漫剧内容生产的创新型科技企业。公司坚持精品化内容策略，持续拓展红果漫剧、抖音等平台合作，致力于成为国内领先的 AI 漫剧内容生产商。
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-10">
              {metrics.map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-3xl font-semibold text-cyan-200 sm:text-4xl">{item.value}</div>
                  <div className="mt-2 text-sm text-slate-400">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <div className="section-divider" />

      <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <div className="glass-panel mx-auto max-w-4xl rounded-[2.5rem] p-8 text-center md:p-14">
            <p className="relative text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">Contact</p>
            <h2 className="relative mt-4 text-3xl font-semibold text-white sm:text-5xl">让精品漫剧连接更多观众</h2>
            <p className="relative mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              无论您是平台方、品牌方还是内容合作伙伴，我们都期待与您共同探索 AI 漫剧的无限可能。
            </p>
            <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <span
                className="rounded-full bg-cyan-300 px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-2xl shadow-cyan-400/25"
              >
                电话咨询：{site.contact.phone}
              </span>
              <span
                className="rounded-full border border-white/15 bg-white/[0.03] px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-slate-950/20 backdrop-blur"
              >
                邮箱：{site.contact.email}
              </span>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            {/* brand */}
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-400/15 text-2xl text-cyan-300 ring-1 ring-cyan-300/30 [font-family:HYShangWeiShouShu,serif]">叁</span>
                <span className="text-sm font-semibold tracking-[0.18em] text-white">{site.name}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-400">{site.description}</p>
            </div>
            {/* nav links */}
            <div>
              <h4 className="text-sm font-semibold text-white">快速导航</h4>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-400">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="transition hover:text-cyan-300">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* contact */}
            <div>
              <h4 className="text-sm font-semibold text-white">联系方式</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li>电话：{site.contact.phone}</li>
                <li>邮箱：{site.contact.email}</li>
                <li>微信：{site.contact.wechat}</li>
                <li className="pt-1 text-xs text-slate-500">{site.contact.address}</li>
              </ul>
            </div>
            {/* QR code */}
            <div className="flex flex-col items-center">
              <h4 className="text-sm font-semibold text-white">扫码添加微信</h4>
              <div className="mt-4 rounded-2xl bg-white p-2.5">
                <img src="/images/wechat-qrcode.png" alt="商务微信二维码" className="h-32 w-32" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
            © 2026 {site.fullName}. 保留所有权利。
          </div>
        </div>
      </footer>
      <BackToTop />
      </div>
    </main>
  );
}
