"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Language } from "@/data/translations";
import { AppDownloadStrip } from "./AppDownloadStrip";

const HERO_SLIDE_IMAGES = [
  "/images/hero-banner.jpg",
  "/images/hero-slide-2.jpg",
  "/images/hero-slide-3.jpg",
  "/images/hero-slide-4.jpg",
] as const;

interface HeroLeader {
  id: string;
  image?: string;
  initials: string;
  name: Record<Language, string>;
  designation: Record<Language, string>;
}

const HERO_LEADERS: HeroLeader[] = [
  {
    id: "mohan-majhi",
    image: "/image/persons/mohan_majhi.jpg",
    initials: "MM",
    name: {
      en: "Shri Mohan Charan Majhi",
      or: "ଶ୍ରୀ ମୋହନ ଚରଣ ମାଝି",
      hi: "श्री मोहन चरण माझी",
    },
    designation: {
      en: "Chief Minister, Odisha",
      or: "ମୁଖ୍ୟମନ୍ତ୍ରୀ, ଓଡ଼ିଶା",
      hi: "मुख्यमंत्री, ओडिशा",
    },
  },
  {
    id: "kv-singh-deo",
    image: "/image/persons/Shri K V Singh Deo.jpg",
    initials: "KV",
    name: {
      en: "Shri K V Singh Deo",
      or: "ଶ୍ରୀ କେ. ଭି. ସିଂହ ଦେଓ",
      hi: "श्री के. वी. सिंह देव",
    },
    designation: {
      en: "Deputy Chief Minister, Odisha",
      or: "ଉପ-ମୁଖ୍ୟମନ୍ତ୍ରୀ, ଓଡ଼ିଶା",
      hi: "उप-मुख्यमंत्री, ओडिशा",
    },
  },
  {
    id: "pravati-parida",
    image: "/image/persons/prabhati-parida.jpg",
    initials: "PP",
    name: {
      en: "Smt. Pravati Parida",
      or: "ଶ୍ରୀମତୀ ପ୍ରଭାତୀ ପରିଡ଼ା",
      hi: "श्रीमती प्रभाती परिडा",
    },
    designation: {
      en: "Deputy Chief Minister, Odisha",
      or: "ଉପ-ମୁଖ୍ୟମନ୍ତ୍ରୀ, ଓଡ଼ିଶା",
      hi: "उप-मुख्यमंत्री, ओडिशा",
    },
  },
  {
    id: "m-mahaling",
    image: "/image/persons/Dr. M Mahaling.jpg",
    initials: "MM",
    name: {
      en: "Dr. M Mahaling",
      or: "ଡଃ ଏମ୍. ମହାଲିଙ୍ଗ",
      hi: "डॉ. एम. महालिंग",
    },
    designation: {
      en: "Minister of Health and Family Welfare, Odisha",
      or: "ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ମନ୍ତ୍ରୀ, ଓଡ଼ିଶା",
      hi: "स्वास्थ्य एवं परिवार कल्याण मंत्री, ओडिशा",
    },
  },
  {
    id: "collector-balangir",
    image: "/image/persons/dm1.jpeg",
    initials: "GS",
    name: {
      en: "Shri Gaurav Shivaji Isalwar",
      or: "ଶ୍ରୀ ଗୌରବ ଶିବାଜୀ ଇସାଲୱାର",
      hi: "श्री गौरव शिवाजी इसालवार",
    },
    designation: {
      en: "Collector & DM, Balangir",
      or: "ଜିଲ୍ଲାପାଳ ଓ ଡିଏମ୍, ବଲାଙ୍ଗୀର",
      hi: "कलेक्टर एवं डीएम, बलांगीर",
    },
  },
];

const AUTOPLAY_INTERVAL_MS = 4500;

/* Semicircle arc coordinates (desktop lg+) curving leftward for the 5 leaders with labels on the right */
const HALF_CIRCLE_POSITIONS = [
  { top: "12%", leftClass: "lg:left-[120px] xl:left-[150px] 2xl:left-[180px]" },
  { top: "31%", leftClass: "lg:left-[44px] xl:left-[56px] 2xl:left-[68px]" },
  { top: "50%", leftClass: "lg:left-[10px] xl:left-[14px] 2xl:left-[18px]" },
  { top: "69%", leftClass: "lg:left-[44px] xl:left-[56px] 2xl:left-[68px]" },
  { top: "88%", leftClass: "lg:left-[120px] xl:left-[150px] 2xl:left-[180px]" },
] as const;

export function HeroSection() {
  const { language, t } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [taglineCycle, setTaglineCycle] = useState(0);

  const slideCount = HERO_SLIDE_IMAGES.length;
  const taglineWords = t.hero.tagline.split(" ");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const replayTimer = window.setInterval(() => {
      setTaglineCycle((prev) => prev + 1);
    }, 5000);

    return () => window.clearInterval(replayTimer);
  }, [language]);

  useEffect(() => {
    if (isHovered) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isHovered, slideCount]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-br from-surface-hero-start via-surface-base to-surface-hero-end"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-accent/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-brand-primary/8 blur-3xl"
        aria-hidden="true"
      />

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t.hero.title}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHovered(false);
          }
        }}
        className="relative w-full overflow-hidden bg-brand-primary-dark"
      >
        {/* Desktop Full-Section Bleed Background Images */}
        <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden">
          {HERO_SLIDE_IMAGES.map((src, idx) => {
            const isActive = idx === activeSlide;
            const slideMeta = t.hero.slides[idx] ?? t.hero.slides[0];
            return (
              <div
                key={src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-105 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt={slideMeta.imageAlt}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}

          {/* Full-Section Readability Gradient Overlay */}
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-[#0e2447]/78 via-[#173b70]/52 to-[#173b70]/22"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0e2447]/55 via-transparent to-[#0e2447]/15"
            aria-hidden="true"
          />
        </div>

        {/* Mobile & Tablet Separate Fitted Hero Image Banner */}
        <div className="lg:hidden relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-brand-primary-dark">
          {HERO_SLIDE_IMAGES.map((src, idx) => {
            const isActive = idx === activeSlide;
            const slideMeta = t.hero.slides[idx] ?? t.hero.slides[0];
            return (
              <div
                key={`mobile-slide-${src}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={src}
                  alt={slideMeta.imageAlt}
                  fill
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            );
          })}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 z-20 bg-gradient-to-t from-[#0e2447]/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content + Half-Circle Leadership Arrangement */}
        <div className="relative z-30 flex flex-col lg:flex-row items-stretch lg:min-h-[calc(100svh-7rem)] bg-gradient-to-br from-[#0e2447] via-[#173b70] to-[#102a52] lg:bg-none">
          {/* Left Content Area */}
          <div className="flex-1 min-w-0 flex flex-col justify-between lg:min-h-full p-5 sm:p-6 lg:p-8 2xl:p-10 gap-4">
            {/* Top Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 2xl:px-4 2xl:py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm 2xl:text-base font-semibold">
                <ShieldCheck className="w-4 h-4 2xl:w-5 2xl:h-5 text-brand-amber shrink-0" aria-hidden="true" />
                <span>{t.hero.badge}</span>
              </div>
            </div>

            {/* Center Hero Heading, Tagline, Intro & CTAs */}
            <div className="space-y-4 sm:space-y-5 my-auto">
              <div>
                <h1
                  id="hero-heading"
                  className="text-[clamp(1.2rem,5.4vw,2rem)] sm:text-4xl lg:text-[2rem] xl:text-[2.5rem] 2xl:text-[3rem] font-extrabold tracking-tight leading-[1.15] whitespace-nowrap drop-shadow-sm"
                >
                  <span className="text-brand-accent-light drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                    {t.hero.fullName}
                  </span>{" "}
                  <span className="text-white">{t.hero.title}</span>
                </h1>
              </div>

              <div className="relative pl-4 2xl:pl-5 py-1" aria-label={t.hero.tagline}>
                <span
                  key={`bar-${language}-${taglineCycle}`}
                  className="animate-tagline-bar absolute left-0 top-0 bottom-0 w-1 2xl:w-1.5 rounded-full bg-gradient-to-b from-brand-accent-light to-brand-amber"
                  aria-hidden="true"
                />
                <span className="sr-only">{t.hero.tagline}</span>
                <p
                  key={`tagline-${language}-${taglineCycle}`}
                  aria-hidden="true"
                  className="text-base sm:text-xl 2xl:text-2xl font-semibold text-white/95 leading-snug drop-shadow-xs"
                >
                  {taglineWords.map((word, idx) => {
                    const isLast = idx === taglineWords.length - 1;
                    return (
                      <React.Fragment key={`${idx}-${word}`}>
                        <span
                          className={`animate-tagline-word ${isLast ? "whitespace-nowrap" : ""}`}
                          style={{ animationDelay: `${idx * 110}ms` }}
                        >
                          {word}
                          {isLast && (
                            <span
                              className="animate-tagline-cursor inline-block w-0.5 2xl:w-1 h-5 2xl:h-7 align-middle ml-1.5 rounded-full bg-brand-amber"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        {!isLast ? " " : ""}
                      </React.Fragment>
                    );
                  })}
                </p>
              </div>

              <p className="text-sm sm:text-base 2xl:text-lg text-white/90 leading-relaxed max-w-2xl 2xl:max-w-3xl">
                {t.hero.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 2xl:gap-5 pt-1">
                <Link
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 2xl:px-8 2xl:py-3.5 rounded-xl bg-gradient-to-r from-brand-accent to-brand-accent-dark text-white font-semibold text-sm sm:text-base 2xl:text-lg shadow-md shadow-black/25 hover:brightness-110 transition"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 2xl:px-8 2xl:py-3.5 rounded-xl bg-white text-brand-primary hover:bg-brand-amber font-semibold text-sm sm:text-base 2xl:text-lg shadow-md shadow-black/20 transition"
                >
                  <PhoneCall className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Desktop Right Side: Half-Circle Arrangement of Circular Leader Portraits */}
          <aside
            aria-label={t.leadership.title}
            className="hidden lg:block relative lg:w-[390px] xl:w-[460px] 2xl:w-[530px] shrink-0 min-h-full"
          >
            {HERO_LEADERS.map((leader, idx) => {
              const pos = HALF_CIRCLE_POSITIONS[idx] ?? HALF_CIRCLE_POSITIONS[0];
              return (
                <article
                  key={leader.id}
                  style={{ top: pos.top }}
                  className={`group absolute -translate-y-1/2 ${pos.leftClass} flex flex-row items-center`}
                >
                  {/* Circular Portrait Frame with Gradient Border */}
                  <div className="relative z-10 w-16 h-16 xl:w-[74px] xl:h-[74px] 2xl:w-[84px] 2xl:h-[84px] rounded-full p-[2.5px] bg-gradient-to-br from-brand-accent-light via-brand-accent to-brand-secondary shadow-lg shadow-black/25 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <div className="relative w-full h-full rounded-full bg-white p-[2px] overflow-hidden">
                      <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                        {leader.image ? (
                          <Image
                            src={leader.image}
                            alt={leader.name[language]}
                            fill
                            sizes="88px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white flex items-center justify-center font-extrabold text-sm xl:text-base tracking-wide">
                            {leader.initials}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Overlapping White Pill with Leader Name & Designation */}
                  <div className="-ml-6 pl-8 pr-4 py-2 xl:py-2.5 rounded-r-full bg-white/95 backdrop-blur-sm shadow-lg shadow-black/15 border border-white/90 min-w-[175px] max-w-[210px] xl:min-w-[195px] xl:max-w-[235px] 2xl:max-w-[255px] text-left">
                    <h3 className="text-[11px] xl:text-xs 2xl:text-[13px] font-extrabold text-brand-primary leading-tight">
                      {leader.name[language]}
                    </h3>
                    <p className="text-[9.5px] xl:text-[10.5px] 2xl:text-[11px] font-semibold text-brand-accent leading-tight mt-0.5">
                      {leader.designation[language]}
                    </p>
                  </div>
                </article>
              );
            })}
          </aside>

          {/* Mobile & Tablet Fallback: Matching Website Circle + Pill Hierarchy */}
          <aside
            aria-label={t.leadership.title}
            className="lg:hidden bg-[#0e2447]/80 border-t border-white/15 px-4 py-5 sm:px-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {HERO_LEADERS.map((leader) => (
                <article
                  key={`mobile-${leader.id}`}
                  className="group flex flex-row items-center"
                >
                  {/* Circular Portrait Frame with Gradient Border */}
                  <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full p-[2.5px] bg-gradient-to-br from-brand-accent-light via-brand-accent to-brand-secondary shadow-lg shadow-black/25 shrink-0">
                    <div className="relative w-full h-full rounded-full bg-white p-[2px] overflow-hidden">
                      <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                        {leader.image ? (
                          <Image
                            src={leader.image}
                            alt={leader.name[language]}
                            fill
                            sizes="64px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white flex items-center justify-center font-extrabold text-sm tracking-wide">
                            {leader.initials}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Overlapping White Pill with Leader Name & Designation */}
                  <div className="-ml-5 pl-7 pr-4 py-2 rounded-r-full bg-white/95 shadow-lg shadow-black/15 border border-white/90 flex-1 min-w-0 text-left">
                    <h3 className="text-xs font-extrabold text-brand-primary leading-tight">
                      {leader.name[language]}
                    </h3>
                    <p className="text-[10.5px] font-semibold text-brand-accent leading-tight mt-0.5">
                      {leader.designation[language]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </aside>
        </div>
      </div>

      {/* App Download Strip */}
      <AppDownloadStrip />

      {/* District Highlights Ribbon */}
      <div className="bg-gradient-to-r from-brand-primary-dark via-brand-primary to-brand-secondary text-white border-t border-white/10">
        <div className="site-container home-large-bleed py-5 2xl:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 2xl:gap-8">
            {t.hero.highlights.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center lg:items-start text-center lg:text-left px-3 py-1.5 2xl:px-5 2xl:py-3 rounded-lg bg-white/5 border border-white/10"
              >
                <span className="text-lg sm:text-xl 2xl:text-3xl font-extrabold text-brand-amber">
                  {item.value}
                </span>
                <span className="text-xs sm:text-sm 2xl:text-base text-white/90 font-medium mt-0.5">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
