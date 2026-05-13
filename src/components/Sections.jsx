import {
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Check,
  CircleAlert,
  Globe2,
  LayoutDashboard,
  MessageCircleMore,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container, Reveal, SectionHeading } from "./ui";
import { whatsappLink } from "../data/translations";

const benefitIcons = [Store, BadgeDollarSign, Users, Sparkles, BarChart3, MessageCircleMore];
// Reference rate used for ES display: 1 USD = 4.92 BRL, checked on 2026-05-12.
const brlPerUsd = 4.92;

function formatPrice(priceBRL, lang) {
  if (lang === "es") {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(priceBRL / brlPerUsd);
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(priceBRL);
}

function PremiumGrowthChart({ t }) {
  const points = "0,120 44,102 86,94 128,70 170,82 212,48 254,56 296,22";
  const area = `0,120 ${points} 296,120`;
  const bars = [42, 58, 54, 74, 68, 88, 84, 106];

  return (
    <div className="neon-strong mt-6 overflow-hidden rounded-[1.5rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-sand/50">{t.demo.directSales}</div>
          <div className="mt-1 text-2xl font-extrabold text-sand">+28.4%</div>
        </div>
        <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">
          Uptrend
        </div>
      </div>

      <div className="relative h-40 rounded-[1.25rem] border border-white/6 bg-[#0b0a09] p-3">
        <div className="absolute inset-0 rounded-[1.25rem] bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <svg viewBox="0 0 296 120" className="relative z-10 h-full w-full">
          <defs>
            <linearGradient id="chartArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d6b181" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#d6b181" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="chartLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f6ead0" />
              <stop offset="50%" stopColor="#d6b181" />
              <stop offset="100%" stopColor="#7c5732" />
            </linearGradient>
            <filter id="chartGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <polyline fill="url(#chartArea)" points={area} />
          <polyline
            fill="none"
            stroke="url(#chartLine)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
            filter="url(#chartGlow)"
          />

          {[44, 86, 128, 170, 212, 254, 296].map((x, index) => {
            const yValues = [102, 94, 70, 82, 48, 56, 22];
            const y = yValues[index];
            return (
              <g key={x}>
                <circle cx={x} cy={y} r="4.5" fill="#f6ead0" />
                <circle cx={x} cy={y} r="9" fill="#f6ead0" fillOpacity="0.14" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-8 gap-2">
        {bars.map((height, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <motion.div
              initial={{ height: 0, opacity: 0.5 }}
              whileInView={{ height, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="w-full rounded-full bg-gradient-to-t from-[#7c5732] via-[#d6b181] to-[#f6ead0]"
            />
            <span className="text-[10px] uppercase tracking-[0.16em] text-sand/42">
              {["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"][index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveMarginRadar({ t }) {
  return (
    <div className="neon-strong rounded-[1.8rem] border border-brass/20 bg-[linear-gradient(180deg,rgba(214,177,129,0.08),rgba(255,255,255,0.03))] p-5">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div>
          <div className="text-xs uppercase tracking-[0.24em] text-brass">{t.common.noFeeLabel}</div>
          <div className="mt-2 font-display text-3xl text-sand">{t.labels.livePanel.title}</div>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-sand/70">
          Premium View
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="neon-card rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-white/8 bg-black/18 p-4 text-center">
              <div className="text-[10px] uppercase tracking-[0.18em] text-sand/44">Model</div>
              <div className="mt-3 max-w-[160px] text-sm font-bold leading-5 text-sand">{t.common.fixedMonthlyFee}</div>
            </div>
            <div className="flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-white/8 bg-black/18 p-4 text-center">
              <div className="text-[10px] uppercase tracking-[0.18em] text-sand/44">Canal</div>
              <div className="mt-3 max-w-[160px] text-sm font-bold leading-5 text-sand">Direct</div>
            </div>
            <div className="flex min-h-[112px] flex-col items-center justify-center rounded-2xl border border-white/8 bg-black/18 p-4 text-center">
              <div className="text-[10px] uppercase tracking-[0.18em] text-sand/44">Status</div>
              <div className="mt-3 max-w-[160px] text-sm font-bold leading-5 text-brass">{t.common.noFeeLabel}</div>
            </div>
          </div>
        </div>

        <div className="neon-strong rounded-[1.5rem] border border-brass/20 bg-brass/8 p-5 text-center text-sm leading-7 text-sand/74">
          {t.labels.centralizeText}
        </div>

        <div className="neon-card rounded-[1.5rem] border border-white/8 bg-black/22 p-5 text-center text-sm leading-7 text-sand/70">
          {t.labels.livePanel.footer}
        </div>
      </div>
    </div>
  );
}

function ButtonPrimary({ children, href = whatsappLink }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-full button-glow px-6 py-4 text-sm font-extrabold uppercase tracking-[0.16em] text-abyss shadow-glow transition hover:scale-[1.02]"
    >
      {children}
      <ArrowRight size={18} />
    </a>
  );
}

function ButtonGhost({ children, href }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-4 text-sm font-semibold text-sand transition hover:border-brass/30 hover:bg-white/10"
    >
      {children}
    </a>
  );
}

function HeroMockup({ t, lang }) {
  const plates = t.labels.demoDishes;

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.15 }}
      className="relative mx-auto max-w-xl"
    >
      <div className="absolute -left-10 top-8 hidden h-36 w-36 rounded-full bg-brass/20 blur-3xl sm:block" />
      <div className="absolute -right-12 bottom-10 h-40 w-40 rounded-full bg-wine/30 blur-3xl" />
      <motion.div className="relative mx-auto w-[320px] rounded-[2.4rem] border border-brass/30 bg-[#1a140f] p-3 shadow-panel sm:w-[380px]" animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity }}>
        <div className="gold-ring overflow-hidden rounded-[2rem] bg-[#100d0a]">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#2b2017] to-[#100d0a] p-5">
            <div className="noise-overlay" />
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.28em] text-brass">{t.common.fixedMonthlyFee}</div>
                <div className="font-display text-3xl text-sand">GourmetPro</div>
              </div>
              <div className="rounded-full border border-brass/30 bg-brass/10 px-3 py-1 text-[11px] font-semibold text-brass">
                {t.common.noFeeLabel}
              </div>
            </div>

            <div className="rounded-[1.6rem] border border-white/8 bg-black/20 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-sand/55">{t.labels.demoBrand}</div>
                  <div className="font-display text-2xl text-sand">{t.labels.digitalMenu}</div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-brass/70 to-[#f6d7a1] px-3 py-2 text-xs font-bold text-abyss">
                  +28%
                </div>
              </div>

              <div className="space-y-3">
                {plates.map((plate) => (
                  <div key={plate.name} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3">
                    <img
                      src={plate.image}
                      alt={plate.name}
                      className="h-14 w-14 rounded-2xl object-cover"
                      loading="lazy"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-sand">{plate.name}</div>
                      <div className="text-sm text-sand/55">{plate.desc}</div>
                    </div>
                    <div className="text-sm font-bold text-brass">{formatPrice(plate.priceBRL, lang)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-sand/52">{t.common.directOrder}</div>
                <div className="mt-2 text-3xl font-extrabold text-sand">24/7</div>
              </div>
              <div className="rounded-2xl border border-brass/20 bg-brass/8 p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-brass">{t.labels.roiChannel}</div>
                <div className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-sand">
                  <BarChart3 className="text-brass" size={24} />
                  {t.labels.growthUp}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection({ t, id, stepsId, lang }) {
  return (
    <section id={id} className="relative overflow-hidden pt-36">
      <div className="ambient-orb left-[10%] top-32 h-40 w-40 bg-brass/30" />
      <div className="ambient-orb right-[8%] top-44 h-52 w-52 bg-wine/20" />
      <Container className="relative z-10 py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <div className="mb-6 inline-flex rounded-full border border-brass/25 bg-brass/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-brass">
                {t.hero.badge}
              </div>
              <h1 className="max-w-4xl font-display text-5xl leading-[0.92] text-sand sm:text-6xl lg:text-7xl">
                <span className="text-gradient">{t.hero.title}</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-sand/75 sm:text-xl">{t.hero.subtitle}</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <ButtonPrimary>{t.hero.primaryCta}</ButtonPrimary>
                <ButtonGhost href={`#${stepsId}`}>{t.hero.secondaryCta}</ButtonGhost>
              </div>
              <div className="mt-8 text-sm font-medium uppercase tracking-[0.25em] text-sand/48">{t.hero.microcopy}</div>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {t.hero.stats.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-sand/70">
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
          <HeroMockup t={t} lang={lang} />
        </div>
      </Container>
    </section>
  );
}

export function ProblemSection({ t, id }) {
  return (
    <section id={id} className="relative section-grid py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.labels.marketplacePressure} title={t.problem.title} text={t.problem.text} />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {t.problem.points.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <div className="card-push neon-card h-full rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6">
                <CircleAlert className="mb-5 text-brass" size={22} />
                <div className="text-lg font-semibold text-sand">{item}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function SolutionSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <SectionHeading eyebrow="GourmetPro" title={t.solution.title} text={t.solution.text} />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="gold-ring neon-strong rounded-[2rem] bg-gradient-to-br from-white/[0.04] to-white/[0.02] p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {t.solution.benefits.map((item) => (
                  <div key={item} className="neon-card rounded-[1.5rem] border border-white/8 bg-black/20 p-4 text-sm text-sand/80">
                    <div className="mb-3 inline-flex rounded-full bg-brass/10 p-2 text-brass">
                      <Check size={18} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function ControlSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.common.fixedMonthlyFee} title={t.control.title} text={t.control.subtitle} center />
        </Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="neon-max rounded-[2rem] border border-brass/20 bg-gradient-to-b from-brass/12 to-white/[0.02] p-7 shadow-glow">
              <div className="mb-5 inline-flex rounded-full bg-brass px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-abyss">
                {t.common.fixedMonthlyFee}
              </div>
              <div className="space-y-4">
                {t.control.bullets.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/18 p-4">
                    <ShieldCheck className="mt-0.5 shrink-0 text-brass" size={20} />
                    <div className="text-sand/78">{item}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <ButtonPrimary>{t.control.cta}</ButtonPrimary>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="grid gap-5 md:grid-cols-2">
              {[t.control.compareA, t.control.compareB].map((column, index) => (
                <div
                  key={column.title}
                  className={`${index === 0 ? "neon-card border border-white/8 bg-white/[0.03]" : "neon-max gold-ring bg-gradient-to-b from-brass/12 to-white/[0.02]"} rounded-[2rem] p-6`}
                >
                  <div className={`mb-4 inline-flex rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.24em] ${index === 0 ? "bg-white/6 text-sand/75" : "bg-brass text-abyss"}`}>
                    {column.title}
                  </div>
                  <div className="space-y-4">
                    {column.items.map((item) => (
                      <div key={item} className="rounded-2xl border border-white/8 bg-black/20 p-4 text-sm text-sand/78">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function BenefitsSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.labels.luxuryGrowthEngine} title={t.benefits.title} center />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {t.benefits.items.map((item, index) => {
            const Icon = benefitIcons[index];
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="card-push neon-card group h-full rounded-[1.8rem] border border-white/8 bg-white/[0.035] p-6 hover:border-brass/30 hover:shadow-glow">
                  <div className="mb-5 inline-flex rounded-2xl border border-brass/25 bg-brass/10 p-3 text-brass transition group-hover:scale-110">
                    <Icon size={22} />
                  </div>
                  <div className="text-2xl font-semibold text-sand">{item.title}</div>
                  <p className="mt-3 text-base leading-7 text-sand/72">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function StepsSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.labels.simpleOperation} title={t.steps.title} center />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {t.steps.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="card-push neon-card relative h-full rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brass text-lg font-black text-abyss">
                  {index + 1}
                </div>
                <div className="text-2xl font-semibold text-sand">{item.title}</div>
                <p className="mt-3 text-base leading-7 text-sand/72">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function DemoSection({ t, id, lang }) {
  const dishes = t.labels.demoDishes;

  return (
    <section id={id} className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <SectionHeading eyebrow={t.common.directOrder} title={t.demo.title} text={t.demo.subtitle} />
            <div className="mt-8 flex flex-wrap gap-3">
              {t.demo.categories.map((item) => (
                <div key={item} className="rounded-full border border-brass/25 bg-brass/10 px-4 py-2 text-sm text-brass">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="neon-max relative rounded-[2rem] border border-white/8 bg-gradient-to-br from-[#17120f] to-[#0e0b09] p-6 shadow-panel">
              <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr]">
                <div className="neon-strong rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-5">
                  <div className="font-display text-3xl text-sand">{t.labels.demoBrand}</div>
                  <div className="mt-1 text-sm text-sand/56">{t.labels.fineDiningMenu}</div>
                  <div className="mt-6 space-y-4">
                    {dishes.map((dish) => (
                      <div key={dish.name} className="card-push neon-card rounded-2xl border border-white/8 bg-black/24 p-4">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="mb-4 h-32 w-full rounded-2xl object-cover"
                          loading="lazy"
                        />
                        <div className="text-sm text-sand/50">{dish.desc}</div>
                        <div className="mt-1 font-semibold text-sand">{dish.name}</div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-bold text-brass">{formatPrice(dish.priceBRL, lang)}</span>
                          <button className="ml-3 rounded-full border border-brass/30 bg-brass/10 px-2.5 py-1.5 text-[11px] font-bold text-brass">
                            {t.demo.order}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-5">
                  <div className="neon-strong rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold text-sand">{t.labels.premiumMenu}</div>
                      <LayoutDashboard className="text-brass" size={20} />
                    </div>
                    <PremiumGrowthChart t={t} />
                  </div>
                  <LiveMarginRadar t={t} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection({ t }) {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.labels.decisionClarity} title={t.comparison.title} center />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-push neon-card rounded-[2rem] border border-white/8 bg-white/[0.03] p-7">
              <div className="mb-5 inline-flex rounded-full bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-sand/75">
                {t.comparison.leftTitle}
              </div>
              <div className="space-y-4">
                {t.comparison.left.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/20 p-4">
                    <CircleAlert className="mt-0.5 shrink-0 text-brass" size={18} />
                    <div className="text-sand/74">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card-push neon-max gold-ring rounded-[2rem] bg-gradient-to-b from-brass/12 to-white/[0.02] p-7 shadow-glow">
              <div className="mb-5 inline-flex rounded-full bg-brass px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-abyss">
                {t.comparison.rightTitle}
              </div>
              <div className="space-y-4">
                {t.comparison.right.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-brass/20 bg-black/20 p-4">
                    <Check className="mt-0.5 shrink-0 text-brass" size={18} />
                    <div className="text-sand/78">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function PlansSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.common.fixedMonthlyFee} title={t.plans.title} text={t.plans.subtitle} center />
        </Reveal>
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {t.plans.items.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.06}>
              <div className={`card-push ${plan.featured ? "neon-max gold-ring bg-gradient-to-b from-brass/14 to-white/[0.03] shadow-glow" : "neon-card border border-white/8 bg-white/[0.03]"} h-full rounded-[2rem] p-7`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-display text-4xl text-sand">{plan.name}</div>
                    <p className="mt-3 text-base leading-7 text-sand/70">{plan.text}</p>
                  </div>
                  {plan.featured ? (
                    <div className="rounded-full bg-brass px-4 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-abyss">
                      {t.common.featured}
                    </div>
                  ) : null}
                </div>
                <div className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-black/18 p-4 text-sm text-sand/78">
                      <Check className="mt-0.5 shrink-0 text-brass" size={18} />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <ButtonPrimary>{t.common.requestProposal}</ButtonPrimary>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection({ t }) {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.labels.socialProofPlaceholder} title={t.testimonials.title} center />
        </Reveal>
        <div className="mt-4 text-center text-xs uppercase tracking-[0.24em] text-brass">{t.common.placeholderNotice}</div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {t.testimonials.items.map((item, index) => (
            <Reveal key={item} delay={index * 0.05}>
              <div className="card-push neon-card h-full rounded-[1.8rem] border border-white/8 bg-white/[0.03] p-6">
                <div className="mb-4 text-brass">
                  <Sparkles size={22} />
                </div>
                <p className="text-base leading-7 text-sand/76">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FAQSection({ t }) {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="FAQ" title={t.faq.title} center />
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4">
          {t.faq.items.map((item, index) => (
            <Reveal key={item.q} delay={index * 0.03}>
              <details className="group neon-card rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-6">
                <summary className="cursor-pointer list-none text-lg font-semibold text-sand marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-4 text-base leading-7 text-sand/72">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FinalCTASection({ t }) {
  return (
    <section className="relative py-24 sm:py-28">
      <Container>
        <Reveal>
          <div className="gold-ring relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-brass/14 via-white/[0.03] to-wine/12 px-6 py-14 text-center shadow-glow sm:px-10">
            <div className="ambient-orb left-16 top-10 h-24 w-24 bg-brass/40" />
            <div className="ambient-orb bottom-10 right-10 h-28 w-28 bg-wine/35" />
            <div className="relative z-10 mx-auto max-w-4xl">
              <div className="mb-4 inline-flex rounded-full border border-brass/20 bg-brass/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-brass">
                GourmetPro
              </div>
              <h2 className="font-display text-4xl leading-tight text-sand sm:text-6xl">{t.cta.title}</h2>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-sand/75">{t.cta.subtitle}</p>
              <div className="mt-9">
                <ButtonPrimary>{t.cta.button}</ButtonPrimary>
              </div>
              <div className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-sand/56">{t.cta.support}</div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function ContactSection({ t, id }) {
  return (
    <section id={id} className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <SectionHeading eyebrow={t.common.contact} title={t.contact.title} text={t.contact.subtitle} />
            <div className="mt-8 space-y-4">
              {[
                { icon: MessageCircleMore, text: `${t.common.whatsappLabel}: +55 00 00000-0000` },
                { icon: Globe2, text: `${t.common.instagramLabel}: @gourmetpro.delivery` },
                { icon: Store, text: t.labels.idealRestaurants },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sand/76">
                    <Icon className="mt-0.5 shrink-0 text-brass" size={20} />
                    {item.text}
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <form className="neon-strong rounded-[2rem] border border-white/8 bg-white/[0.03] p-6 sm:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {t.contact.fields.slice(0, 4).map((field) => (
                  <label key={field} className="block">
                    <span className="mb-2 block text-sm font-semibold text-sand/78">{field}</span>
                    <input
                      type="text"
                      placeholder={field}
                      className="w-full rounded-2xl border border-white/10 bg-black/24 px-4 py-3 text-sand outline-none transition focus:border-brass/40"
                    />
                  </label>
                ))}
              </div>
              <div className="mt-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-sand/78">{t.contact.fields[4]}</span>
                  <input
                    type="text"
                    placeholder={t.contact.fields[4]}
                    className="w-full rounded-2xl border border-white/10 bg-black/24 px-4 py-3 text-sand outline-none transition focus:border-brass/40"
                  />
                </label>
              </div>
              <div className="mt-4">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-sand/78">{t.contact.fields[5]}</span>
                  <textarea
                    rows="5"
                    placeholder={t.contact.fields[5]}
                    className="w-full rounded-2xl border border-white/10 bg-black/24 px-4 py-3 text-sand outline-none transition focus:border-brass/40"
                  />
                </label>
              </div>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <ButtonPrimary>{t.contact.button}</ButtonPrimary>
                <ButtonGhost href={whatsappLink}>{t.common.talkToExpert}</ButtonGhost>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Footer({ t, ids, setLang, lang }) {
  return (
    <footer className="border-t border-white/8 py-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <div className="font-display text-4xl text-sand">GourmetPro</div>
            <p className="mt-4 max-w-lg text-base leading-7 text-sand/68">{t.brandDescription}</p>
          </div>
          <div>
            <div className="text-sm font-extrabold uppercase tracking-[0.24em] text-brass">{t.common.links}</div>
            <div className="mt-4 space-y-3">
              {t.nav.map((item, index) => (
                <a key={item} href={`#${ids[index]}`} className="block text-sand/70 transition hover:text-brass">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-extrabold uppercase tracking-[0.24em] text-brass">{t.common.languages}</div>
            <div className="mt-4 flex gap-3">
              {["pt", "es"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-4 py-2 text-sm font-bold uppercase ${lang === code ? "bg-brass text-abyss" : "border border-white/10 text-sand/70"}`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-extrabold uppercase tracking-[0.24em] text-brass">{t.common.contact}</div>
            <div className="mt-4 space-y-3 text-sand/70">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="block transition hover:text-brass">
                WhatsApp
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="block transition hover:text-brass">
                Instagram
              </a>
              <span className="block">contato@gourmetpro.com</span>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/8 pt-6 text-sm text-sand/48">
          © {new Date().getFullYear()} GourmetPro. {t.footer.rights}
        </div>
      </Container>
    </footer>
  );
}
