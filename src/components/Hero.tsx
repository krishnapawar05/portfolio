import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Download, ArrowRight, Award, Mail, GraduationCap } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { VideoBackground } from "./VideoBackground";
import { PORTFOLIO_DATA } from "../data/portfolio";


interface HeroProps {
  isReady?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isReady = true }) => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  // GSAP Entrance
  useEffect(() => {
    if (!isReady || !heroRef.current) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.fromTo(
        ".hero-intro-item",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.1 }
      ).fromTo(
        ".hero-portrait-slot",
        { opacity: 0, scale: 0.96, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 1.0 },
        0.25
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const emailHref = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${PORTFOLIO_DATA.personal.emailSubject}`;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative isolate flex min-h-svh flex-col overflow-hidden px-4 pb-6 pt-20 sm:px-8 md:pt-28 lg:px-[5vw]"
    >
      <VideoBackground />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-black/60 to-transparent md:hidden" />

      <div className="relative mx-auto my-auto grid w-full max-w-[1280px] items-center gap-8 md:grid-cols-[1.45fr_1fr] lg:gap-12">
        <div className="flex min-w-0 flex-col items-center gap-4 text-center md:items-start md:text-left lg:gap-6">
          {/* Eyebrow & Academic / Achievement Labels */}
          <div className="hero-intro-item flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-2.5">
            {/* Academic Tag */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101827]/85 border border-[#4E85BF]/30 text-[#89AACC] text-[10px] sm:text-xs font-mono uppercase tracking-wider backdrop-blur-md shadow-[0_0_15px_-3px_rgba(78,133,191,0.25)]">
              <GraduationCap className="shrink-0 w-3.5 h-3.5 text-[#89AACC]" />
              <span>CSE UNDERGRADUATE &bull; KLE INSTITUTE OF TECHNOLOGY &bull; 2027</span>
            </div>

            {/* Achievement Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/35 border border-amber-500/30 text-amber-300 text-[10px] sm:text-xs font-mono uppercase tracking-wider backdrop-blur-md">
              <Award className="shrink-0 w-3.5 h-3.5 text-amber-400" />
              <span>1ST PLACE &bull; NAIN 2.0</span>
            </div>
          </div>

          {/* Name & Role */}
          <div className="hero-intro-item space-y-2">
            {/* Display Name: Krishna Pawar (no 'G.') */}
            <h1
              className="font-display italic text-text-primary tracking-tight leading-[0.92]"
              style={{ fontSize: "clamp(2.75rem, 5.2vw, 5.25rem)" }}
            >
              Krishna Pawar
            </h1>

            {/* Primary Professional Role */}
            <p className="text-[clamp(0.875rem,4.3vw,1.25rem)] sm:text-xl md:text-[clamp(1rem,2.3vw,1.625rem)] justify-center md:justify-start font-light text-text-primary tracking-tight flex items-center gap-2 flex-wrap">
              <span>Full-Stack Developer</span>
              <span className="hidden min-[350px]:inline text-[#89AACC]/40">&bull;</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#89AACC] via-[#7B9FE0] to-[#A78BFA] font-normal">
                AI Enthusiast
              </span>
            </p>
          </div>

          {/* Short Introduction */}
          <p className="hero-intro-item text-sm sm:text-base text-muted max-w-xl leading-relaxed font-normal">
            Building web applications and AI-powered solutions with a focus on practical functionality, thoughtful interfaces, and meaningful problem-solving.
          </p>

          {/* Primary Action Buttons & Social Links Cluster */}
          <div className="hero-intro-item flex w-full flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-4 pt-1">
            {/* Primary CTA: Explore My Work */}
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="relative group rounded-full text-xs sm:text-sm font-medium p-[2px] min-h-11 bg-text-primary transition-all duration-300 hover:scale-[1.03] active:scale-95 overflow-hidden shadow-lg shadow-black/50 cursor-pointer inline-flex items-center gap-2"
            >
              <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 p-[2px]" />
              <span className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary px-3 min-[375px]:px-5 sm:px-7 py-3 sm:py-3.5 transition-colors duration-300">
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            {/* Secondary CTA: Get Resume */}
            <a
              href={PORTFOLIO_DATA.personal.resumeUrl}
              download={PORTFOLIO_DATA.personal.resumeFilename}
              aria-label="Download Krishna Pawar's Resume (PDF)"
              className="relative group rounded-full text-xs sm:text-sm font-medium px-3 min-[375px]:px-5 sm:px-6 py-3 sm:py-3.5 transition-all duration-300 hover:scale-[1.03] active:scale-95 border border-[#89AACC]/40 bg-[#4E85BF]/10 text-text-primary hover:bg-[#4E85BF]/25 hover:border-[#89AACC]/70 inline-flex items-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4 text-[#89AACC] group-hover:-translate-y-0.5 transition-transform" />
              <span>Get Resume</span>
            </a>

            {/* Social Icons Group (Secondary) */}
            <div className="flex w-full justify-center md:justify-start items-center gap-2 xl:w-auto xl:pl-2 xl:border-l border-stroke/70">
              <a
                href={emailHref}
                aria-label="Send email to Krishna"
                className="w-11 h-11 xl:w-10 xl:h-10 rounded-full flex items-center justify-center bg-[#101827]/80 border border-stroke text-muted hover:text-text-primary hover:border-[#89AACC]/50 hover:bg-[#101827] transition-all hover:scale-105"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Krishna's GitHub Profile"
                className="w-11 h-11 xl:w-10 xl:h-10 rounded-full flex items-center justify-center bg-[#101827]/80 border border-stroke text-muted hover:text-text-primary hover:border-[#89AACC]/50 hover:bg-[#101827] transition-all hover:scale-105"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={PORTFOLIO_DATA.socials[1].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Krishna's LinkedIn Profile"
                className="w-11 h-11 xl:w-10 xl:h-10 rounded-full flex items-center justify-center bg-[#101827]/80 border border-stroke text-muted hover:text-text-primary hover:border-[#89AACC]/50 hover:bg-[#101827] transition-all hover:scale-105"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-portrait-slot order-first flex justify-center md:order-last">
          <div className="group relative w-[clamp(8.4rem,20svh,11.55rem)] md:w-full md:max-w-[min(26.25rem,51.5svh)]">
            <div className="overflow-hidden rounded-full border border-white/10 bg-[#080c14] shadow-2xl md:rounded-[2rem]">
              <img
                src={encodeURI("/Krishna Passport size white.png")}
                onError={(e) => {
                  e.currentTarget.src = "/krishna-profile.png";
                }}
                alt="Krishna Pawar — Full-Stack Developer and AI Enthusiast"
                className="aspect-square w-full contrast-[1.02] brightness-[0.99] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02] md:aspect-[4/5]"
                loading="eager"
              />
            </div>

            {/* Available Pill Tag (Anchored at Bottom Center of Portrait) */}
            <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
              <div className="inline-flex items-center gap-2 px-3.5 lg:px-4 py-1.5 rounded-full bg-[#0a0e17]/95 backdrop-blur-md border border-white/15 shadow-[0_8px_25px_rgba(0,0,0,0.85)] text-[10px] lg:text-[11px] font-mono uppercase tracking-wider text-text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-medium text-slate-200">AVAILABLE &bull; OPEN TO WORK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection("projects")}
        className="relative z-10 hidden md:flex flex-col items-center gap-2.5 cursor-pointer pt-6 pb-1 opacity-70 hover:opacity-100 transition-opacity mx-auto mt-2"
        aria-label="Scroll down to projects"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-300 font-medium">
          SCROLL
        </span>
        <div className="relative w-px h-8 bg-stroke overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 accent-gradient animate-scroll-down rounded-full" />
        </div>
      </button>
    </section>
  );
};
