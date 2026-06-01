"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  ArrowRight,
  CalendarDays,
  Clock,
  Crown,
  Flame,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
  Star,
  Utensils,
  Wine,
} from "lucide-react";

import { CustomCursor } from "@/components/custom-cursor";
import { LenisProvider } from "@/components/lenis-provider";
import { Button } from "@/components/ui/button";
import { VideoLoader } from "@/components/video-loader";
import { awards, images, menuItems, storyScenes, testimonials, videos } from "@/data/experience";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const navItems = [
  { label: "Scenes", href: "#scenes" },
  { label: "Menu", href: "#menu" },
  { label: "Chef", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
];

const ritualMoments = [
  {
    label: "Arrival",
    title: "Fog, brass, and candlelight",
    copy: "The first impression tells guests this is not a normal dinner reservation.",
  },
  {
    label: "Cuisine",
    title: "A nine-act culinary film",
    copy: "Every course has a visual cue, aromatic cue, and service cue.",
  },
  {
    label: "Reservation",
    title: "Concierge-led exclusivity",
    copy: "Fast paths to menu discovery and table booking stay visible without breaking immersion.",
  },
];

const dishStages = [
  "Charcoal heat blooms under the plate",
  "Gold dust and citrus vapor move into frame",
  "Truffle, caviar, and saffron assemble around the focal point",
  "The final dish locks into a cinematic spotlight",
];

function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center bg-[#050302]"
          exit={{ opacity: 0, filter: "blur(18px)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 smoke-layer opacity-70" />
          <div className="absolute inset-0 gold-dust opacity-25" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative text-center"
          >
            <div className="mx-auto mb-6 grid size-24 place-items-center rounded-full border border-[#d6b25e]/40 bg-white/[0.04] shadow-[0_0_90px_rgba(214,178,94,0.28)]">
              <Sparkles className="size-8 text-[#d6b25e]" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.65em] text-[#d6b25e]">Nocturne Royale</p>
            <h1 className="mt-4 font-serif text-4xl text-[#fff4d6] md:text-6xl">Opening The Doors</h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[95] h-1 w-full origin-left bg-[linear-gradient(90deg,#54121e,#d6b25e,#fff4d6)] shadow-[0_0_28px_rgba(214,178,94,0.7)]"
      style={{ scaleX }}
    />
  );
}

function AmbientLayers() {
  return (
    <>
      <div className="mouse-aura pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className="noise" />
      <div className="pointer-events-none fixed inset-0 z-0 gold-dust opacity-20" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[62vh] smoke-layer opacity-35" />
      <div className="pointer-events-none fixed inset-0 z-0 volumetric-light opacity-45" />
    </>
  );
}

function PremiumNav() {
  return (
    <header className="fixed left-0 right-0 top-4 z-[94] px-4 sm:px-6">
      <nav className="mx-auto flex max-w-[1760px] items-center justify-between rounded-full border border-[#d6b25e]/20 bg-[#050302]/58 px-4 py-3 shadow-[0_18px_70px_rgba(0,0,0,0.38)] backdrop-blur-2xl md:px-6">
        <Link href="#top" className="group flex items-center gap-3" data-cursor="button" aria-label="Nocturne Royale home">
          <span className="grid size-10 place-items-center rounded-full border border-[#d6b25e]/30 bg-[#d6b25e]/10 text-[#d6b25e] shadow-[0_0_28px_rgba(214,178,94,0.18)]">
            <Crown className="size-4" />
          </span>
          <span>
            <span className="block font-serif text-xl leading-none tracking-[-0.03em] text-[#fff4d6]">Nocturne Royale</span>
            <span className="hidden text-[0.58rem] uppercase tracking-[0.36em] text-[#d6b25e]/70 sm:block">Cinematic Dining</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#f7edd1]/62 transition hover:bg-white/[0.07] hover:text-[#fff4d6]"
              data-cursor="button"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Button asChild size="default" className="h-10 px-5 text-[0.65rem]" data-cursor="button" data-magnetic>
          <Link href="#reservation">
            Reserve
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </nav>
    </header>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-[90] flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <Button asChild size="lg" className="hidden shadow-[0_18px_70px_rgba(84,18,30,0.55)] md:inline-flex" data-cursor="button" data-magnetic>
        <Link href="#reservation">
          <CalendarDays className="size-4" />
          Reserve
        </Link>
      </Button>
      <Button asChild variant="glass" size="icon" className="bg-[#0d0605]/70" data-cursor="button" aria-label="Book on WhatsApp">
        <Link href="https://wa.me/15551234567?text=I%20would%20like%20to%20reserve%20a%20table%20at%20Nocturne%20Royale" target="_blank">
          <MessageCircle className="size-5 text-[#d6b25e]" />
        </Link>
      </Button>
      <Button asChild variant="glass" size="icon" className="bg-[#0d0605]/70" data-cursor="button" aria-label="Back to top">
        <Link href="#top">
          <ArrowUp className="size-5 text-[#f7edd1]" />
        </Link>
      </Button>
    </div>
  );
}

function DishPreview() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <Image
        src={images.dish}
        alt="Signature luxury dish plated under cinematic gold light"
        fill
        sizes="(max-width: 1024px) 100vw, 60vw"
        quality={80}
        loading="lazy"
        unoptimized
        className="absolute inset-0 object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,244,214,0.18),transparent_18rem),radial-gradient(circle_at_center,rgba(214,178,94,0.16),transparent_24rem),linear-gradient(180deg,rgba(0,0,0,0.22),rgba(0,0,0,0.84))]" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(105deg,transparent_0_20%,rgba(255,244,214,0.16)_42%,transparent_62%)] mix-blend-screen" />
      <div className="relative grid size-[min(72vw,28rem)] place-items-center rounded-full border border-[#d6b25e]/25 bg-black/10 shadow-[0_0_90px_rgba(214,178,94,0.22)] backdrop-blur-[1px]">
        <div className="absolute size-[72%] rounded-full border border-[#d6b25e]/25 bg-[radial-gradient(circle,rgba(255,244,214,0.18)_0_10%,rgba(214,178,94,0.16)_11%_14%,rgba(18,8,6,0.34)_15%_54%,transparent_55%)]" />
        <div className="absolute size-[42%] rounded-full border border-[#fff4d6]/15 bg-[radial-gradient(circle,rgba(84,18,30,0.45)_0_35%,rgba(18,8,6,0.55)_36%_100%)] shadow-[0_0_60px_rgba(214,178,94,0.28)]" />
        <div className="absolute -top-8 h-28 w-20 rounded-full bg-[#fff4d6]/16 blur-2xl" />
        {["Truffle", "Gold", "Caviar"].map((label, index) => (
          <span
            key={label}
            className={cn(
              "absolute rounded-full border border-[#d6b25e]/25 bg-black/35 px-4 py-2 text-[0.62rem] uppercase tracking-[0.22em] text-[#f7edd1]/72 backdrop-blur-xl",
              index === 0 && "left-6 top-1/3",
              index === 1 && "right-6 top-1/4",
              index === 2 && "bottom-16 left-1/2 -translate-x-1/2",
            )}
          >
            {label}
          </span>
        ))}
        <div className="absolute bottom-7 max-w-[16rem] text-center">
          <p className="font-serif text-2xl leading-none text-[#fff4d6]">Caviar Moon Garden</p>
          <p className="mt-2 text-[0.62rem] uppercase tracking-[0.24em] text-[#d6b25e]">Visible local dish media</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      <VideoLoader
        src={videos.hero}
        poster={images.exterior}
        className="absolute inset-0 h-full"
        label="Cinematic luxury restaurant hero background"
        priority
        lazy={false}
      />
      <motion.div
        className="hero-camera absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(214,178,94,0.22),transparent_24rem),linear-gradient(90deg,rgba(0,0,0,0.84),rgba(0,0,0,0.36),rgba(0,0,0,0.9))]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 hero-spotlight opacity-80" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1760px] items-center gap-10 px-5 pb-28 pt-32 sm:px-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:px-14">
        <motion.div
          className="max-w-5xl"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.14, delayChildren: 0.35 }}
        >
          <motion.div variants={fadeUp} className="mb-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#d6b25e]/35 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#d6b25e] backdrop-blur-xl">
              Cinematic Tasting Theatre
            </span>
            <span className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#f7edd1]/70">
              42 seats nightly
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="max-w-5xl text-balance font-serif text-[clamp(3.7rem,12vw,12rem)] font-semibold leading-[0.8] tracking-[-0.075em] text-[#fff4d6]"
          >
            A Dining Experience <span className="gold-text">Beyond Imagination</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-[#f7edd1]/78 md:text-2xl md:leading-9">
            Where culinary artistry becomes unforgettable storytelling.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" data-cursor="button" data-magnetic>
              <Link href="#reservation">Reserve Your Table</Link>
            </Button>
            <Button asChild size="lg" variant="glass" data-cursor="button" data-magnetic>
              <Link href="#scenes">
                <Play className="size-4" />
                Explore Experience
              </Link>
            </Button>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              ["42", "Seats per evening"],
              ["9", "Cinematic acts"],
              ["12m", "Concierge response"],
            ].map(([value, label]) => (
              <div key={label} className="luxury-metric rounded-3xl px-5 py-4">
                <p className="font-serif text-4xl leading-none text-[#d6b25e]">{value}</p>
                <p className="mt-2 text-[0.62rem] uppercase tracking-[0.24em] text-[#f7edd1]/52">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.aside
          className="hero-reservation-card luxury-card hidden rounded-[2rem] p-6 lg:block"
          initial={{ opacity: 0, y: 36, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-[0.62rem] uppercase tracking-[0.32em] text-[#d6b25e]">Tonight&apos;s Ritual</span>
            <Flame className="size-5 text-[#d6b25e]" />
          </div>
          <div className="space-y-5">
            {["Golden hour arrival", "Chef ember course", "Cellar pairing", "Private dessert reveal"].map((item, index) => (
              <div key={item} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#d6b25e]/30 bg-[#d6b25e]/10 font-serif text-sm text-[#d6b25e]">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm leading-6 text-[#f7edd1]/70">{item}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="glass" className="mt-8 w-full" data-cursor="button">
            <Link href="#menu">Preview The Menu</Link>
          </Button>
        </motion.aside>
      </div>
      <div className="absolute bottom-9 left-1/2 z-20 hidden -translate-x-1/2 text-center text-[0.65rem] uppercase tracking-[0.5em] text-[#f7edd1]/55 md:block">
        Scroll to enter
        <div className="mx-auto mt-4 h-16 w-px overflow-hidden bg-white/15">
          <motion.div className="h-8 w-px bg-[#d6b25e]" animate={{ y: [0, 64] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      </div>
    </section>
  );
}

function ArrivalRitual() {
  return (
    <section className="relative z-10 px-5 py-16 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-[1760px] gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="luxury-card rounded-[2rem] p-7 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Brand Clarity</p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-none text-[#fff4d6] md:text-6xl">
            Dinner presented as a private cinematic ritual.
          </h2>
          <p className="mt-6 text-pretty text-base leading-8 text-[#f7edd1]/66">
            The site now gives guests immediate orientation: what the brand is, why it is rare, how to explore, and how to reserve without losing the filmic mood.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {ritualMoments.map((moment) => (
            <article key={moment.label} className="luxury-card premium-tilt group rounded-[2rem] p-7">
              <div className="mb-12 flex items-center justify-between">
                <span className="text-[0.62rem] uppercase tracking-[0.32em] text-[#d6b25e]">{moment.label}</span>
                <span className="size-2 rounded-full bg-[#d6b25e] shadow-[0_0_24px_rgba(214,178,94,0.9)]" />
              </div>
              <h3 className="font-serif text-3xl leading-none text-[#fff4d6]">{moment.title}</h3>
              <p className="mt-5 text-sm leading-7 text-[#f7edd1]/62">{moment.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryScenes() {
  return (
    <section id="scenes" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1760px]">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Next Level Scroll Storytelling</p>
            <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-7xl">Every scroll enters another scene.</h2>
          </div>
          <div className="luxury-card rounded-[2rem] p-6">
            <p className="text-sm leading-7 text-[#f7edd1]/62">
              Each act now carries a stronger focal image, scroll-reactive lighting, ingredient choreography, and clearer hospitality context.
            </p>
          </div>
        </div>
        <div className="space-y-12 lg:space-y-20">
          {storyScenes.map((scene, index) => (
            <article
              key={scene.title}
              className={cn(
                "gsap-scene luxury-card group grid min-h-[74vh] overflow-hidden rounded-[2.2rem] lg:grid-cols-[1.08fr_0.92fr]",
                index % 2 === 1 && "lg:grid-cols-[0.92fr_1.08fr]",
              )}
            >
              <div className={cn("relative min-h-[420px] overflow-hidden", index % 2 === 1 && "lg:order-2")}>
                <Image
                  src={scene.image}
                  alt={scene.title}
                  fill
                  loading="lazy"
                  quality={78}
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="scene-image object-cover transition duration-1000 group-hover:scale-110"
                  data-cursor="image"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,transparent,rgba(0,0,0,0.72)),linear-gradient(180deg,transparent,rgba(0,0,0,0.84))]" />
                <div className="scene-light absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(255,244,214,0.32),transparent_18rem)] opacity-0 mix-blend-screen" />
                <div className="absolute inset-0 cinematic-vignette opacity-80" />
                {index === 1 && (
                  <div className="absolute inset-0 grid grid-cols-2 opacity-45">
                    <div className="open-door-left border-r border-[#d6b25e]/25 bg-black/45" />
                    <div className="open-door-right border-l border-[#d6b25e]/25 bg-black/45" />
                  </div>
                )}
                {index === 3 && (
                  <div className="ingredient-orbit absolute inset-0" aria-hidden="true">
                    {["Truffle", "Saffron", "Caviar", "Citrus", "Smoke"].map((ingredient, ingredientIndex) => (
                      <span
                        key={ingredient}
                        className="absolute rounded-full border border-[#d6b25e]/35 bg-black/35 px-4 py-2 text-[0.62rem] uppercase tracking-[0.24em] text-[#fff4d6]/80 shadow-[0_0_28px_rgba(214,178,94,0.28)] backdrop-blur-xl"
                        style={{
                          left: `${16 + ingredientIndex * 15}%`,
                          top: `${24 + (ingredientIndex % 2) * 32}%`,
                        }}
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative flex flex-col justify-between p-8 md:p-12 xl:p-16">
                <div className="absolute right-8 top-8 hidden h-28 w-px overflow-hidden bg-[#d6b25e]/20 md:block">
                  <div className="scene-timeline h-10 w-px bg-[#d6b25e]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">{scene.eyebrow}</p>
                  <h3 className="mt-6 max-w-2xl text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-7xl">{scene.title}</h3>
                  <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-[#f7edd1]/70">{scene.copy}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {["Light cue", "Aroma cue", "Service cue"].map((cue) => (
                      <span key={cue} className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[0.62rem] uppercase tracking-[0.22em] text-[#f7edd1]/50">
                        {cue}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-10 flex items-end justify-between gap-6 border-t border-[#d6b25e]/20 pt-8">
                  <div>
                    <p className="font-serif text-5xl text-[#d6b25e]">{scene.metric}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.28em] text-[#f7edd1]/50">{scene.label}</p>
                  </div>
                  <Sparkles className="plate-reveal size-8 text-[#d6b25e]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoodExplorer() {
  return (
    <section className="relative z-10 overflow-hidden px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-[1760px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Interactive Food Explorer</p>
          <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-8xl">A dish that follows your presence.</h2>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-[#f7edd1]/70">
            Royal gold dust, truffle forms, burgundy reductions, and ivory textures orbit a premium dish in a performance-safe visual theatre.
          </p>
          <div className="mt-10 space-y-4">
            {dishStages.map((stage, index) => (
              <div key={stage} className="luxury-card flex items-start gap-4 rounded-3xl p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d6b25e] font-serif text-lg text-[#120b05]">{index + 1}</span>
                <p className="text-sm leading-7 text-[#f7edd1]/68">{stage}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="luxury-card relative h-[520px] overflow-hidden rounded-[2.2rem] md:h-[680px]" data-cursor="food">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,178,94,0.25),transparent_28rem),linear-gradient(180deg,rgba(84,18,30,0.28),rgba(0,0,0,0.5))]" />
          <DishPreview />
          <div className="absolute left-7 top-7 rounded-full border border-[#d6b25e]/25 bg-black/35 px-5 py-3 text-[0.62rem] uppercase tracking-[0.26em] text-[#d6b25e] backdrop-blur-xl">
            Signature Dish Theatre
          </div>
          <div className="absolute bottom-7 left-7 right-7 grid gap-3 rounded-[1.6rem] border border-[#d6b25e]/25 bg-black/35 p-4 text-xs uppercase tracking-[0.22em] text-[#f7edd1]/70 backdrop-blur-xl sm:grid-cols-3">
            {["Responsive", "Low GPU", "Dynamic light"].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-3 text-center">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LuxuryMenu() {
  return (
    <section id="menu" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1760px]">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Interactive Luxury Menu</p>
            <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-8xl">Courses with a trailer.</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[#f7edd1]/65">
            Hover each course for preview imagery, ingredient breakdowns, kinetic borders, and a sense of theatre before the first bite.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {menuItems.map((item, index) => (
            <motion.article
              key={item.name}
              className="luxury-card group relative min-h-[590px] rounded-[2rem] p-5"
              whileHover={{ y: -12, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
              transition={{ type: "spring", stiffness: 180, damping: 24, mass: 0.8 }}
              data-cursor="food"
            >
              <div className="relative h-72 overflow-hidden rounded-[1.5rem]">
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 25vw" loading="lazy" quality={78} unoptimized className="object-cover transition duration-700 group-hover:scale-110" />
                <div className={cn("motion-preview absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-80", index % 2 ? "motion-preview-ember" : "motion-preview-gold")} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <p className="absolute bottom-4 left-4 rounded-full border border-[#d6b25e]/30 bg-black/45 px-4 py-2 text-[0.65rem] uppercase tracking-[0.28em] text-[#d6b25e] backdrop-blur-xl">
                  {item.accent}
                </p>
              </div>
              <div className="p-3 pt-7">
                <div className="flex items-start justify-between gap-5">
                  <h3 className="text-balance font-serif text-4xl leading-none text-[#fff4d6]">{item.name}</h3>
                  <span className="font-serif text-2xl text-[#d6b25e]">{item.price}</span>
                </div>
                <p className="mt-5 text-sm leading-7 text-[#f7edd1]/64">{item.story}</p>
                <div className="mt-7 grid grid-cols-3 gap-2 text-center text-[0.62rem] uppercase tracking-[0.2em] text-[#f7edd1]/55">
                  {["Aroma", "Fire", "Gold"].map((token) => (
                    <span key={token} className="rounded-full border border-white/10 bg-white/[0.03] py-2">
                      {token}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-[#d6b25e]/15 pt-5">
                  <span className="text-[0.62rem] uppercase tracking-[0.24em] text-[#f7edd1]/42">Signature course</span>
                  <ArrowRight className="size-4 text-[#d6b25e] transition group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChefShowcase() {
  return (
    <section id="chef" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-[1760px] overflow-hidden rounded-[2.5rem] border border-[#d6b25e]/20 bg-[#080504] lg:grid-cols-[1fr_1.05fr]">
        <div className="relative min-h-[620px]">
          <Image src={images.chef} alt="Celebrity chef portrait" fill sizes="(max-width: 1024px) 100vw, 50vw" loading="lazy" quality={82} unoptimized className="object-cover" data-cursor="image" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.92)),radial-gradient(circle_at_50%_20%,transparent,rgba(0,0,0,0.58))]" />
          <VideoLoader
            src={videos.chef}
            poster={images.chef}
            sizes="(max-width: 1024px) calc(100vw - 4rem), 28rem"
            className="absolute bottom-8 left-8 h-48 w-[min(28rem,calc(100%-4rem))] rounded-[1.5rem] border border-[#d6b25e]/25"
          />
          <div className="absolute right-8 top-8 hidden rounded-[1.4rem] border border-[#d6b25e]/25 bg-black/35 p-5 backdrop-blur-xl md:block">
            <p className="text-[0.62rem] uppercase tracking-[0.28em] text-[#d6b25e]">Chef Cam</p>
            <p className="mt-2 font-serif text-3xl text-[#fff4d6]">Live Fire</p>
          </div>
        </div>
        <div className="relative p-8 md:p-14 xl:p-20">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Chef Experience</p>
          <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-8xl">Chef Aurelia Voss.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#f7edd1]/70">
            A fictional culinary auteur trained in Paris, Tokyo, and Copenhagen. Her service turns fire, silence, timing, and story into a single luxury performance.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {awards.map((award) => (
              <div key={award} className="luxury-card rounded-3xl p-5">
                <Star className="mb-5 size-5 text-[#d6b25e]" />
                <p className="text-sm uppercase tracking-[0.18em] text-[#f7edd1]/72">{award}</p>
              </div>
            ))}
          </div>
          <div className="motion-one-glow absolute right-10 top-10 size-44 rounded-full bg-[#d6b25e]/20 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const gallery = [images.table, images.wine, images.dining, images.dessert, images.fire, images.doors];

  return (
    <section id="gallery" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1760px]">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Cinematic Gallery</p>
            <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-8xl">Frames made for reels.</h2>
          </div>
          <p className="text-pretty text-lg leading-8 text-[#f7edd1]/62">
            A more editorial gallery structure gives screen recordings a premium rhythm: tall frames, warm overlays, and restrained zooms.
          </p>
        </div>
        <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
          {gallery.map((image, index) => (
            <motion.div
              key={image}
              className="luxury-card mb-5 break-inside-avoid overflow-hidden rounded-[2rem]"
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.08 }}
              data-cursor="image"
            >
              <div className={cn("relative overflow-hidden", index % 2 ? "h-[560px]" : "h-[400px]")}>
                <Image src={image} alt="Luxury restaurant cinematic gallery" fill sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" quality={76} unoptimized className="object-cover transition duration-700 hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsAndAssistant() {
  return (
    <section className="relative z-10 overflow-hidden py-24">
      <div className="cinematic-mask flex w-[200%] gap-5 marquee-track px-5">
        {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((quote, index) => (
          <div key={`${quote}-${index}`} className="luxury-card w-[28rem] shrink-0 rounded-[2rem] p-8">
            <div className="mb-6 flex gap-1 text-[#d6b25e]">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} className="size-4 fill-current" />
              ))}
            </div>
            <p className="font-serif text-3xl leading-tight text-[#fff4d6]">“{quote}”</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-16 grid max-w-[1760px] gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:px-14">
        <div className="luxury-card rounded-[2rem] p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">AI Dining Assistant</p>
          <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-7xl">Let the concierge choose your evening.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f7edd1]/68">
            A premium assistant concept for pairing moods, occasions, dietary notes, and wine direction with the right tasting journey.
          </p>
        </div>
        <div className="luxury-card rounded-[2rem] p-6">
          {["I want an intimate anniversary dinner.", "Suggested: Burgundy booth, 9-act menu, champagne start.", "Add caviar moon garden and sommelier pairing?"].map((line, index) => (
            <div
              key={line}
              className={cn(
                "mb-4 rounded-3xl px-5 py-4 text-sm leading-6",
                index === 0 ? "ml-8 bg-[#d6b25e] text-[#120b05]" : "mr-8 border border-white/10 bg-white/[0.05] text-[#f7edd1]/76",
              )}
            >
              {line}
            </div>
          ))}
          <Button className="mt-3 w-full" data-cursor="button">
            Begin Concierge Flow
          </Button>
        </div>
      </div>
    </section>
  );
}

function Reservation() {
  return (
    <section id="reservation" className="relative z-10 px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-[1760px] overflow-hidden rounded-[2.5rem] border border-[#d6b25e]/25 bg-[#080504] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[540px]">
          <VideoLoader
            src={videos.experience}
            poster={images.dining}
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="absolute inset-0 h-full"
            label="Luxury dining atmosphere video"
          />
          <div className="absolute bottom-8 left-8 right-8 rounded-[1.6rem] border border-[#d6b25e]/25 bg-black/40 p-5 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-3 text-[0.62rem] uppercase tracking-[0.24em] text-[#f7edd1]/60">
              <MapPin className="size-4 text-[#d6b25e]" />
              Hidden entrance, Mayfair district
            </div>
            <p className="mt-3 font-serif text-3xl leading-none text-[#fff4d6]">Private seating opens nightly at 8:30 PM.</p>
          </div>
        </div>
        <div className="relative p-8 md:p-14 xl:p-20">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#d6b25e]">Reservation Experience</p>
          <h2 className="mt-5 text-balance font-serif text-5xl leading-none text-[#fff4d6] md:text-8xl">Your table awaits behind velvet.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: CalendarDays, label: "Tonight", value: "8:30 PM" },
              { icon: Utensils, label: "Ritual", value: "9 acts" },
              { icon: Wine, label: "Pairing", value: "Reserve cellar" },
            ].map((item) => (
              <div key={item.label} className="luxury-card rounded-3xl p-5">
                <item.icon className="mb-6 size-5 text-[#d6b25e]" />
                <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#f7edd1]/45">{item.label}</p>
                <p className="mt-2 font-serif text-2xl text-[#fff4d6]">{item.value}</p>
              </div>
            ))}
          </div>
          <form className="mt-8 grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="premium-input" placeholder="Name" aria-label="Name" />
              <input className="premium-input" placeholder="Email" aria-label="Email" type="email" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <input className="premium-input" placeholder="Date" aria-label="Date" />
              <input className="premium-input" placeholder="Time" aria-label="Time" />
              <input className="premium-input" placeholder="Guests" aria-label="Guests" />
            </div>
            <Button type="button" size="lg" className="mt-2 w-full" data-cursor="button">
              Request Private Reservation
            </Button>
          </form>
          <div className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-[#f7edd1]/50">
            <Clock className="size-4 text-[#d6b25e]" />
            Confirmation by concierge within 12 minutes
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeExperience() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reducedMotion || mobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.to(".hero-camera", {
        scale: 1.18,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".gsap-scene").forEach((scene) => {
        const image = scene.querySelector(".scene-image");
        const light = scene.querySelector(".scene-light");
        const ingredients = scene.querySelectorAll(".ingredient-orbit span");
        const plateReveal = scene.querySelector(".plate-reveal");
        gsap.fromTo(
          scene,
          { opacity: 0.55, y: 72, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 82%",
              end: "top 22%",
              scrub: 1.2,
            },
          },
        );

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.18 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        if (light) {
          gsap.fromTo(
            light,
            { opacity: 0, scale: 0.9, xPercent: -8 },
            {
              opacity: 0.85,
              scale: 1.12,
              xPercent: 6,
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: scene,
                start: "top 78%",
                end: "bottom 24%",
                scrub: 1.4,
              },
            },
          );
        }

        if (ingredients.length) {
          gsap.fromTo(
            ingredients,
            { opacity: 0, scale: 0.65, x: 120, y: 70, rotation: 12 },
            {
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              rotation: 0,
              stagger: 0.12,
              ease: "back.out(1.8)",
              scrollTrigger: {
                trigger: scene,
                start: "top 68%",
                end: "top 30%",
                scrub: 1,
              },
            },
          );
        }

        if (plateReveal) {
          gsap.fromTo(
            plateReveal,
            { scale: 0.3, rotate: -90, opacity: 0 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: scene,
                start: "top 72%",
                end: "top 38%",
                scrub: 1,
              },
            },
          );
        }
      });
    });

    return () => {
      context.revert();
    };
  }, []);

  return (
    <LenisProvider>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <AmbientLayers />
      <PremiumNav />
      <FloatingActions />
      <main className="relative isolate overflow-x-clip">
        <Hero />
        <ArrivalRitual />
        <StoryScenes />
        <FoodExplorer />
        <LuxuryMenu />
        <ChefShowcase />
        <Gallery />
        <ReviewsAndAssistant />
        <Reservation />
      </main>
    </LenisProvider>
  );
}
