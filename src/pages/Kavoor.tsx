import { useState, useEffect, useRef, createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sun,
  Moon,
  MapPin,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Coffee,
  Headphones,
} from "lucide-react";
import logoImg from "@/imports/image-10.png";
import galleryImg1 from "@/imports/image.png";
import galleryImg2 from "@/imports/image-17.png";
import galleryImg3 from "@/imports/image-18.png";
import galleryImg4 from "@/imports/image-16.png";
import galleryImg5 from "@/imports/image-19.png";
import galleryImg6 from "@/imports/image-20.png";
import trainer1Img from "@/imports/image-26.png";
import trainer2Img from "@/imports/WhatsApp_Image_2026-08-16_at_7.24.30_PM.jpeg";
import thareshImg from "@/imports/THARESH.png";
import sujayImg from "@/imports/SUJAY.png";
import gymVideo from "@/imports/ab_abt_reel_k.mp4";
import reelVideo1 from "@/imports/ab_fit_1.mp4";
import reviewsBgVideo from "@/imports/ab_fit_6.mp4";
import abtImg from "@/imports/ABabt.jpeg";
import eventFlyerImg from "@/imports/eventcard.png";
import upcomingEvent1Img from "@/imports/upcoming event1.jpeg";
import offerNewYearImg from "@/imports/offer-new-year.jpg";
import offerRelaxRechargeImg from "@/imports/offer-relax-recharge.jpg";
import offerChristmasNewYearImg from "@/imports/offer-christmas-new-year.jpg";
import GymStatusBadge from "@/components/GymStatusBadge";
import FreeTrialModal from "@/components/FreeTrialModal";
import MobileQuickBar from "@/components/MobileQuickBar";
import GoogleReviewsBadge from "@/components/GoogleReviewsBadge";
import FitnessCalculator from "@/components/FitnessCalculator";
import ActionPill from "@/components/ActionPill";
import AboutPhotoSlider from "@/components/AboutPhotoSlider";

// ─── THEME SYSTEM ─────────────────────────────────────────────────────────────
type Colors = {
  bg: string;
  card: string;
  surface: string;
  orange: string;
  cyan: string;
  lime: string;
  text: string;
  muted: string;
  faint: string;
  border: string;
  borderFaint: string;
  navBg: string;
  navBorder: string;
  mobileMenuBg: string;
  inputBg: string;
  inputBorder: string;
  isDark: boolean;
};

const DARK_C: Colors = {
  bg: "#080808",
  card: "#0f0f0f",
  surface: "#161616",
  orange: "#ff4800",
  cyan: "#00d4ff",
  lime: "#b3ff00",
  text: "#f0f0f0",
  muted: "#888888",
  faint: "#ffffff0a",
  border: "#ffffff10",
  borderFaint: "#ffffff08",
  navBg: "rgba(8,8,8,0.95)",
  navBorder: "#ff480022",
  mobileMenuBg: "#0a0a0a",
  inputBg: "#161616",
  inputBorder: "#ffffff10",
  isDark: true,
};

const LIGHT_C: Colors = {
  bg: "#f4f4f4",
  card: "#ffffff",
  surface: "#ebebeb",
  orange: "#d93c08",
  cyan: "#007aaa",
  lime: "#3d7000",
  text: "#0d0d0d",
  muted: "#666666",
  faint: "#00000007",
  border: "rgba(0,0,0,0.09)",
  borderFaint: "rgba(0,0,0,0.06)",
  navBg: "rgba(244,244,244,0.96)",
  navBorder: "rgba(217,60,8,0.2)",
  mobileMenuBg: "#eeeeee",
  inputBg: "#f9f9f9",
  inputBorder: "rgba(0,0,0,0.12)",
  isDark: false,
};

type ThemeCtx = { isDark: boolean; toggle: () => void };
const ThemeContext = createContext<ThemeCtx>({ isDark: true, toggle: () => {} });
const useTheme = () => useContext(ThemeContext);
const useC = (): Colors => {
  const { isDark } = useTheme();
  return isDark ? DARK_C : LIGHT_C;
};

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("ab-theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const toggle = () => {
    document.documentElement.classList.add("theme-switching");
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("ab-theme", next ? "dark" : "light");
      return next;
    });
    setTimeout(() => document.documentElement.classList.remove("theme-switching"), 450);
  };

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>;
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTilt<T extends HTMLElement = HTMLDivElement>(strength = 12) {
  const ref = useRef<T>(null);
  const onMove = (e: React.MouseEvent<T>) => {
    if (reducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * strength;
    const y = ((e.clientY - top) / height - 0.5) * -strength;
    el.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${y}deg) translateZ(8px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };
  return { ref, onMove, onLeave };
}

function useInView(threshold = 0.12, rootMargin = "0px 0px -48px 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);
  return { ref, visible };
}

// dir: 'up' | 'left' | 'right' | 'scale'
function Reveal({
  children,
  delay = 0,
  dir = "up",
  threshold = 0.12,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  dir?: "up" | "left" | "right" | "scale";
  threshold?: number;
  className?: string;
}) {
  const { ref, visible } = useInView(threshold);
  return (
    <div
      ref={ref}
      className={`rv rv-${dir}${visible ? " in" : ""} ${className}`}
      style={{ "--rv-d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

// ─── SVG ICON LIBRARY ─────────────────────────────────────────────────────────
function Icon({
  name,
  size = 28,
  color,
  className = "",
}: {
  name: string;
  size?: number;
  color: string;
  className?: string;
}) {
  const icons: Record<string, React.ReactElement> = {
    dumbbell: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6.5 6.5h11M6.5 17.5h11" />
        <rect x="2" y="5" width="3" height="14" rx="1.5" />
        <rect x="19" y="5" width="3" height="14" rx="1.5" />
        <rect x="5" y="9" width="2" height="6" rx="1" />
        <rect x="17" y="9" width="2" height="6" rx="1" />
      </svg>
    ),
    calendar: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" fill={color + "11"} />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    time: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    user: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" fill={color + "22"} />
      </svg>
    ),
    message: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          fill={color + "11"}
        />
      </svg>
    ),
    sparkle: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"
          fill={color + "22"}
        />
      </svg>
    ),
    hands: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 12.5c0-1 .8-1.5 1.5-1.5s1.5.5 1.5 1.5v5" />
        <path d="M7.5 12c0-1 .8-1.5 1.5-1.5s1.5.5 1.5 1.5v1" />
        <path d="M10.5 11.5c0-1 .8-1.5 1.5-1.5s1.5.5 1.5 1.5v1" />
        <path d="M13.5 12c0-1 .8-1.5 1.5-1.5s1.5.5 1.5 1.5v5c0 2-1.5 3-3 3h-4c-1.5 0-2.5-1-3-2.5L4 14" />
        <path d="M4 14l-1-1a1.5 1.5 0 0 1 2-2l2 2" />
      </svg>
    ),
    currency: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" fill={color + "11"} />
        <path d="M15 9a3 3 0 0 0-3-3H9v6h3a3 3 0 0 0 0-6z" />
        <path d="M9 12v6" />
        <line x1="7" y1="9" x2="15" y2="9" />
        <line x1="7" y1="15" x2="12" y2="15" />
      </svg>
    ),
    lightning: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill={color + "33"} />
      </svg>
    ),
    fist: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 11V8a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v1" />
        <path d="M14 10V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V8a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v6a8 8 0 0 0 16 0v-5a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v1" />
      </svg>
    ),
    lotus: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="2" />
        <path d="M12 10c-4 2-6 5-6 8h12c0-3-2-6-6-8z" />
        <path d="M6 18c-2-1-4-4-3-7" />
        <path d="M18 18c2-1 4-4 3-7" />
      </svg>
    ),
    running: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="13" cy="4" r="1.5" />
        <path d="M5 21l5-5m4-6l3 3-3 5m-2-9l2-4 4 1-2 4" />
        <path d="M9 12l-4 3" />
      </svg>
    ),
    trophy: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 21h8M12 17v4M7 4H4v2a4 4 0 0 0 3.5 3.97M17 4h3v2a4 4 0 0 1-3.5 3.97" />
        <path d="M7 4h10v6a5 5 0 0 1-10 0V4z" fill={color + "22"} />
      </svg>
    ),
    diamond: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 22 12 12 22 2 12" fill={color + "22"} />
      </svg>
    ),
    group: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="9" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <path d="M1 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
        <path d="M17 11a4 4 0 0 1 4 4v2" />
      </svg>
    ),
    heart: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"
          fill={color + "22"}
        />
      </svg>
    ),
    target: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill={color} />
      </svg>
    ),
    shield: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={color + "22"} />
      </svg>
    ),
    clock: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    location: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill={color + "22"} />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    phone: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1A19.5 19.5 0 0 1 5.8 13.7 19.8 19.8 0 0 1 2.7 5a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.9 10.4a16 16 0 0 0 5.7 5.7l1-1a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.5 2.5z" />
      </svg>
    ),
    mail: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" fill={color + "11"} />
        <polyline points="2,4 12,13 22,4" />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.5">
        <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    arrow: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ),
    flame: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M8.5 14.5A4.5 4.5 0 0 0 12 19a4.5 4.5 0 0 0 3.5-4.5C15.5 11 12 8 12 8s-.5 2-2 3c-1 .7-1.5 2-1.5 3.5z"
          fill={color + "33"}
        />
        <path d="M12 8C12 8 9 5 9 3c3 0 6 2 6 6 0 2-1.5 3.5-1.5 3.5" />
      </svg>
    ),
    kettle: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="14" r="7" fill={color + "11"} />
        <rect x="10" y="4" width="4" height="4" rx="1" />
        <line x1="12" y1="8" x2="12" y2="7" />
      </svg>
    ),
    cup: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" fill={color + "11"} />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
    leaf: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"
          fill={color + "22"}
        />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  };
  return (
    <span className={className} style={{ display: "inline-flex", width: size, height: size }}>
      {icons[name] ?? icons["diamond"]}
    </span>
  );
}

// ─── CINEMATIC INTRO ──────────────────────────────────────────────────────────
const INTRO_SESSION_KEY = "ab-intro-played";

// Timing constants (ms) — easy to tune
const INTRO_TIMING = {
  logoDelay: 0,
  wordmarkDelay: 550,
  quoteDelay: 950,
  progressDelay: 1350,
  exitStart: 2700, // when content starts fading
  unmount: 3380, // when overlay is fully gone
} as const;

function CinematicIntro({ onDone }: { onDone: () => void }) {
  const [logoIn, setLogoIn] = useState(false);
  const [glowActive, setGlowActive] = useState(false);
  const [wordmarkIn, setWordmarkIn] = useState(false);
  const [quoteIn, setQuoteIn] = useState(false);
  const [progressIn, setProgressIn] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // play logo rise immediately
    const t0 = setTimeout(() => setLogoIn(true), INTRO_TIMING.logoDelay);
    const t1 = setTimeout(() => setGlowActive(true), 650);
    const t2 = setTimeout(() => setWordmarkIn(true), INTRO_TIMING.wordmarkDelay);
    const t3 = setTimeout(() => setQuoteIn(true), INTRO_TIMING.quoteDelay);
    const t4 = setTimeout(() => setProgressIn(true), INTRO_TIMING.progressDelay);
    const t5 = setTimeout(() => setExiting(true), INTRO_TIMING.exitStart);
    const t6 = setTimeout(() => onDone(), INTRO_TIMING.unmount);
    return () => [t0, t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden${
        exiting ? " intro-overlay-exit" : ""
      }`}
      style={{ background: "#080808" }}
    >
      {/* Ambient radial — deliberately subtle */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,72,0,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Thin scanline texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Content block */}
      <div
        className={`flex flex-col items-center gap-0 select-none${
          exiting ? " intro-content-exit" : ""
        }`}
      >
        {/* Logo */}
        <div className={`opacity-0${logoIn ? " intro-logo-in" : ""}`}>
          <div className={glowActive ? "intro-logo-glow" : ""} style={{ borderRadius: "50%" }}>
            <img
              src={logoImg}
              alt="AB Fitness Hub"
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                objectFit: "cover",
                display: "block",
                boxShadow: "0 0 0 1.5px rgba(255,72,0,0.5), 0 0 32px rgba(255,72,0,0.2)",
              }}
            />
          </div>
        </div>

        {/* Wordmark */}
        <div className={`mt-5 opacity-0${wordmarkIn ? " intro-wordmark-in" : ""}`}>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(1.1rem, 3.5vw, 1.5rem)",
              fontWeight: 800,
              letterSpacing: "0.35em",
              color: "#ffffff",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            AB FITNESS HUB
          </div>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "0.6rem",
              fontWeight: 700,
              letterSpacing: "0.45em",
              color: "#ff4800",
              textTransform: "uppercase",
              textAlign: "center",
              marginTop: 4,
            }}
          >
            KAVOOR &middot; MANGALORE
          </div>
        </div>

        {/* Divider */}
        <div
          className={`mt-7 mb-6 opacity-0${wordmarkIn ? " intro-wordmark-in" : ""}`}
          style={{ width: 32, height: 1, background: "rgba(255,72,0,0.4)" }}
        />

        {/* Quote */}
        <div className={`opacity-0 px-6${quoteIn ? " intro-quote-in" : ""}`}>
          <p
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
              fontWeight: 700,
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.45)",
              textTransform: "uppercase",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            DISCIPLINE&nbsp;&nbsp;&middot;&nbsp;&nbsp;STRENGTH&nbsp;&nbsp;&middot;&nbsp;&nbsp;CONSISTENCY
          </p>
        </div>

        {/* Progress line */}
        <div
          className={`mt-8 opacity-0${progressIn ? " intro-quote-in" : ""}`}
          style={{
            width: "clamp(100px, 20vw, 140px)",
            height: 1.5,
            background: "rgba(255,255,255,0.08)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            className={progressIn ? "intro-progress-fill" : ""}
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(90deg, #ff4800, #ff8c00)",
              borderRadius: 2,
              transform: "scaleX(0)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  const c = useC();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer"
      style={{
        background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
        border: `1px solid ${c.border}`,
        color: c.text,
      }}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────
function Logo({ size = 42 }: { size?: number }) {
  const c = useC();
  return (
    <img
      src={logoImg}
      alt="AB Fitness Hub"
      width={size}
      height={size}
      className="rounded-full object-cover shrink-0"
      style={{
        boxShadow: c.isDark
          ? `0 0 0 1.5px ${c.orange}66, 0 0 16px ${c.orange}44`
          : `0 0 0 1.5px ${c.orange}55, 0 2px 8px rgba(0,0,0,0.12)`,
      }}
    />
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ onOpenTrial }: { onOpenTrial?: () => void }) {
  const c = useC();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (!exploreOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExploreOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [exploreOpen]);

  const links = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#programs" },
    { label: "Pricing", href: "#memberships" },
    { label: "Calculator", href: "#calculator" },
    { label: "Gallery", href: "#gallery" },
  ];

  const exploreItems = [
    {
      label: "Protein Hub",
      desc: "Shakes, smoothies & bowls",
      path: "/protein-hub",
      icon: <Coffee size={15} />,
    },
    {
      label: "Music Hub",
      desc: "Workout playlists & beats",
      path: "/music-hub",
      icon: <Headphones size={15} />,
    },
    {
      label: "Deralakatte Branch",
      desc: "Switch gym location",
      path: "/deralakatte",
      icon: <MapPin size={15} />,
    },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? c.navBg : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? `1px solid ${c.navBorder}` : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6 h-[68px]">
        {/* Brand + subtle inline live status */}
        <a href="#hero" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap">
          <Logo size={38} />
          <div>
            <div
              className="font-bold text-[14px] tracking-[0.12em] leading-none"
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                color: c.text,
              }}
            >
              AB FITNESS HUB
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="text-[9px] font-semibold tracking-[0.22em] uppercase"
                style={{ color: c.muted }}
              >
                Kavoor
              </span>
              <span className="text-[9px] opacity-30" style={{ color: c.muted }}>
                ·
              </span>
              <GymStatusBadge branch="kavoor" variant="compact" />
            </div>
          </div>
        </a>

        {/* Clean single-line center links */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] font-medium whitespace-nowrap transition-colors duration-200 relative group"
              style={{ color: c.muted }}
              onMouseEnter={(e) => (e.currentTarget.style.color = c.text)}
              onMouseLeave={(e) => (e.currentTarget.style.color = c.muted)}
            >
              {l.label}
              <span
                className="absolute -bottom-1 left-0 h-[1.5px] w-0 group-hover:w-full transition-all duration-300 rounded-full"
                style={{ background: c.orange }}
              />
            </a>
          ))}
        </div>

        {/* Clean right actions: 1 neutral dropdown + 1 icon toggle + 1 solid CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((v) => !v)}
              aria-expanded={exploreOpen}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer"
              style={{
                background: c.isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
                border: `1px solid ${exploreOpen ? c.orange : c.border}`,
                color: c.text,
              }}
            >
              Explore
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${exploreOpen ? "rotate-180" : ""}`}
              />
            </button>

            {exploreOpen && (
              <div
                className="absolute right-0 mt-2.5 w-64 rounded-[18px] p-2 shadow-2xl"
                style={{
                  background: c.card,
                  border: `1px solid ${c.border}`,
                  boxShadow: c.isDark
                    ? "0 20px 50px rgba(0,0,0,0.7)"
                    : "0 16px 40px rgba(0,0,0,0.14)",
                }}
              >
                {exploreItems.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => {
                      setExploreOpen(false);
                      navigate(item.path);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-left transition-colors duration-150 cursor-pointer"
                    style={{ background: "transparent", color: c.text }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = c.isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(0,0,0,0.045)")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <span
                      className="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0"
                      style={{
                        background: c.isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
                        color: c.orange,
                      }}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-tight">{item.label}</div>
                      <div className="text-[11px] mt-0.5 truncate" style={{ color: c.muted }}>
                        {item.desc}
                      </div>
                    </div>
                  </button>
                ))}

                <div
                  className="mt-2 pt-2.5 px-3 pb-1.5 flex items-center justify-center"
                  style={{ borderTop: `1px solid ${c.border}` }}
                >
                  <GymStatusBadge branch="kavoor" variant="pill" className="w-full justify-center" />
                </div>
              </div>
            )}
          </div>

          <ThemeToggle />

          <ActionPill
            label="Free Pass"
            onClick={() => onOpenTrial?.()}
            variant="brand"
            size="sm"
          />
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            className="p-2 cursor-pointer"
            style={{ color: c.text }}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span
              className={`block w-5 h-0.5 mb-1.5 transition-all duration-300 ${
                open ? "rotate-45 translate-y-2" : ""
              }`}
              style={{ background: c.text }}
            />
            <span
              className={`block w-5 h-0.5 mb-1.5 transition-all ${open ? "opacity-0" : ""}`}
              style={{ background: c.text }}
            />
            <span
              className={`block w-5 h-0.5 transition-all duration-300 ${
                open ? "-rotate-45 -translate-y-2" : ""
              }`}
              style={{ background: c.text }}
            />
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[520px]" : "max-h-0"
        }`}
        style={{
          background: c.mobileMenuBg,
          borderTop: open ? `1px solid ${c.navBorder}` : "none",
        }}
      >
        <div className="px-6 py-5 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-3" style={{ borderBottom: `1px solid ${c.border}` }}>
            <GymStatusBadge branch="kavoor" />
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate("/deralakatte");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              style={{ color: c.text, background: "none", border: "none" }}
            >
              <MapPin size={13} color={c.orange} /> Deralakatte Branch
            </button>
          </div>

          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-medium text-sm py-1 transition-colors"
              style={{ color: c.muted }}
            >
              {l.label}
            </a>
          ))}

          <div className="pt-2 flex flex-col gap-2" style={{ borderTop: `1px solid ${c.border}` }}>
            {exploreItems.slice(0, 2).map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate(item.path);
                }}
                className="flex items-center gap-2.5 text-left font-medium text-sm py-2 px-3 rounded-xl cursor-pointer"
                style={{
                  background: c.isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                  color: c.text,
                  border: `1px solid ${c.border}`,
                }}
              >
                <span style={{ color: c.orange }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenTrial?.();
            }}
            className="text-white text-center font-semibold text-sm px-5 py-3 rounded-full mt-2 cursor-pointer"
            style={{ background: c.orange }}
          >
            Claim Free 1-Day Pass
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ onOpenTrial }: { onOpenTrial?: () => void }) {
  const c = useC();
  const contentRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState({ members: 0, trainers: 0, years: 0 });

  // Count-up animation
  useEffect(() => {
    const targets = { members: 300, trainers: 4, years: 2 };
    let frame = 0;
    const t = setInterval(() => {
      frame++;
      const p = Math.min(frame / 80, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount({
        members: Math.round(targets.members * e),
        trainers: Math.round(targets.trainers * e),
        years: Math.round(targets.years * e),
      });
      if (p >= 1) clearInterval(t);
    }, 20);
    return () => clearInterval(t);
  }, []);

  // Subtle hero parallax — content drifts up + fades as user scrolls away
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = contentRef.current;
        if (!el) return;
        const section = el.closest("section") as HTMLElement;
        const progress = Math.max(0, Math.min(window.scrollY / (section?.offsetHeight || 800), 1));
        el.style.opacity = String(1 - progress * 0.65);
        el.style.transform = `translateY(${progress * -36}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const glowStat = (color: string) => (c.isDark ? `0 0 16px ${color}88` : `0 2px 6px ${color}44`);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-[66px]"
      style={{ background: c.bg }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: c.isDark
            ? `linear-gradient(${c.orange}08 1px, transparent 1px), linear-gradient(90deg, ${c.orange}08 1px, transparent 1px)`
            : `linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Animated blobs + orbiting particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Morphing blob 1 */}
        <div
          className="animate-morph absolute top-[15%] left-[8%] w-[380px] h-[380px] opacity-[0.07]"
          style={{
            background: `radial-gradient(circle, ${c.orange}, transparent 70%)`,
            filter: "blur(30px)",
          }}
        />
        {/* Morphing blob 2 */}
        <div
          className="animate-morph absolute bottom-[10%] right-[5%] w-[300px] h-[300px] opacity-[0.06]"
          style={{
            background: `radial-gradient(circle, ${c.cyan}, transparent 70%)`,
            filter: "blur(40px)",
            animationDelay: "-4s",
            animationDirection: "reverse",
          }}
        />
        {/* Floating x blob */}
        <div
          className="animate-float-x absolute top-[50%] right-[20%] w-[200px] h-[200px] opacity-[0.05]"
          style={{
            background: `radial-gradient(circle, ${c.lime}, transparent 70%)`,
            filter: "blur(25px)",
            animationDelay: "-2s",
          }}
        />
        {/* Orbiting dot 1 */}
        <div
          className="animate-orbit absolute top-[30%] left-[50%] w-2 h-2 rounded-full opacity-60"
          style={
            {
              background: c.orange,
              "--orbit-r": "140px",
              "--orbit-dur": "9s",
              boxShadow: `0 0 8px ${c.orange}`,
            } as React.CSSProperties
          }
        />
        {/* Orbiting dot 2 */}
        <div
          className="animate-orbit absolute top-[55%] left-[55%] w-1.5 h-1.5 rounded-full opacity-40"
          style={
            {
              background: c.cyan,
              "--orbit-r": "90px",
              "--orbit-dur": "13s",
              animationDirection: "reverse",
              boxShadow: `0 0 6px ${c.cyan}`,
            } as React.CSSProperties
          }
        />
        {/* Static accent dots */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="animate-float absolute rounded-full opacity-20"
            style={{
              width: [4, 6, 3, 5, 4, 6][i],
              height: [4, 6, 3, 5, 4, 6][i],
              left: `${[15, 70, 40, 85, 25, 60][i]}%`,
              top: `${[20, 35, 65, 55, 80, 15][i]}%`,
              background: [c.orange, c.cyan, c.lime, c.orange, c.cyan, c.lime][i],
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${3.5 + i * 0.6}s`,
            }}
          />
        ))}
      </div>

      <div ref={contentRef} className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-10">
        {/* ─ MOBILE ─ */}
        <div
          className="lg:hidden rounded-2xl overflow-hidden"
          style={{
            background: c.card,
            border: `1px solid ${c.orange}33`,
            boxShadow: c.isDark ? "none" : "0 4px 24px rgba(0,0,0,0.08)",
          }}
        >
          <div className="px-5 sm:px-8 pt-10 pb-6">
            <div
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5"
              style={{
                background: `${c.orange}18`,
                color: c.orange,
                border: `1px solid ${c.orange}33`,
              }}
            >
              <Icon name="flame" size={14} color={c.orange} /> #1 Gym in Kavoor, Mangalore
            </div>
            <h1
              className="font-black leading-[1.05] mb-4"
              style={{
                fontSize: "clamp(2.2rem, 8vw, 4rem)",
                fontFamily: "Barlow Condensed, sans-serif",
                textTransform: "uppercase",
                color: c.text,
              }}
            >
              Shape Your
              <br />
              Body, Shape
              <br />
              <span
                style={{
                  color: c.orange,
                  textShadow: c.isDark ? `0 0 30px ${c.orange}88` : "none",
                }}
              >
                Your Destiny.
              </span>
            </h1>
            <p className="text-[14px] leading-relaxed mb-7" style={{ color: c.muted }}>
              Our mission is to transform your health and fitness through incremental achievements,
              proving that even the smallest steps can lead to significant results.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 text-white font-bold text-[13px] px-5 py-3 rounded-full transition-all hover:scale-105"
                style={{
                  background: c.orange,
                  boxShadow: c.isDark ? `0 0 20px ${c.orange}55` : `0 2px 12px ${c.orange}44`,
                }}
              >
                Explore Courses <Icon name="arrow" size={16} color="#fff" />
              </a>
              <button
                type="button"
                onClick={onOpenTrial}
                className="inline-flex items-center gap-2 font-bold text-[13px] px-5 py-3 rounded-full transition-all hover:scale-105 cursor-pointer"
                style={{ border: `1.5px solid ${c.orange}55`, color: c.orange }}
              >
                Book Free Trial
              </button>
            </div>
            <div className="mb-6">
              <GoogleReviewsBadge branch="kavoor" variant="badge" isDark={c.isDark} />
            </div>
            <div className="flex gap-6 pt-5" style={{ borderTop: `1px solid ${c.border}` }}>
              {[
                { val: `${count.members}+`, label: "Members", col: c.orange },
                { val: `${count.trainers}+`, label: "Trainers", col: c.cyan },
                { val: `${count.years}+`, label: "Years", col: c.lime },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-xl font-black"
                    style={{
                      color: s.col,
                      textShadow: glowStat(s.col),
                      fontFamily: "Barlow Condensed, sans-serif",
                    }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="text-[10px] font-medium mt-0.5 uppercase tracking-wider"
                    style={{ color: c.muted }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="relative h-[240px] sm:h-[300px] overflow-hidden"
            style={{
              background: c.isDark
                ? `linear-gradient(135deg, #1a0a00 0%, #0a0a0a 100%)`
                : `linear-gradient(135deg, #f0e8e4 0%, #f4f4f4 100%)`,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at center, ${c.orange}22 0%, transparent 70%)`,
              }}
            />
            <img
              src="https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?w=700&h=500&fit=crop&auto=format&q=90"
              alt="Athlete at AB Fitness Hub"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{
                opacity: c.isDark ? 0.8 : 0.75,
                maskImage: "linear-gradient(to bottom, transparent 0%, black 20%)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%)",
              }}
            />
            <div className="absolute right-4 bottom-4 w-[64px] h-[64px]">
              <svg
                viewBox="0 0 90 90"
                className="w-full h-full"
                style={{ animation: "spin 14s linear infinite" }}
              >
                <defs>
                  <path id="cpM" d="M 45,45 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0" />
                </defs>
                <text style={{ fontSize: "7.5px", fill: c.orange, fontWeight: 700 }}>
                  <textPath href="#cpM">Focus on Form • Stay Consistent • Progress •</textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: c.card,
                    boxShadow: `0 0 12px ${c.orange}66`,
                  }}
                >
                  <Logo size={28} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─ DESKTOP ─ */}
        <div className="hidden lg:grid grid-cols-2 gap-12 items-center min-h-[560px]">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px w-10 rounded-full"
                style={{
                  background: c.orange,
                  boxShadow: c.isDark ? `0 0 8px ${c.orange}` : "none",
                }}
              />
              <span
                className="text-[11px] font-bold uppercase tracking-[0.35em]"
                style={{ color: c.orange }}
              >
                #1 Gym in Kavoor, Mangalore
              </span>
            </div>
            <h1
              className="font-black leading-[1.03] mb-6 uppercase"
              style={{
                fontSize: "clamp(3rem, 5.5vw, 5rem)",
                fontFamily: "Barlow Condensed, sans-serif",
                color: c.text,
              }}
            >
              Shape Your
              <br />
              Body, Shape
              <br />
              <span
                style={{
                  color: c.orange,
                  textShadow: c.isDark ? `0 0 40px ${c.orange}88` : "none",
                }}
              >
                Your Destiny.
              </span>
            </h1>
            <p className="leading-relaxed mb-8 max-w-md text-[15px]" style={{ color: c.muted }}>
              Our mission is to transform your health and fitness through incremental achievements,
              proving that even the smallest steps can lead to significant results.
            </p>
            <div className="flex gap-4 mb-6">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 text-white font-bold text-[14px] px-7 py-4 rounded-full transition-all hover:scale-105"
                style={{
                  background: c.orange,
                  boxShadow: c.isDark ? `0 0 24px ${c.orange}55` : `0 2px 16px ${c.orange}50`,
                }}
              >
                Explore Courses <Icon name="arrow" size={18} color="#fff" />
              </a>
              <button
                type="button"
                onClick={onOpenTrial}
                className="inline-flex items-center gap-2 font-bold text-[14px] px-7 py-4 rounded-full transition-all hover:scale-105 cursor-pointer"
                style={{ border: `1.5px solid ${c.orange}66`, color: c.orange }}
              >
                Book Free Trial Pass
              </button>
            </div>
            <div className="flex items-center gap-3 mb-8">
              <GymStatusBadge branch="kavoor" variant="pill" />
              <GoogleReviewsBadge branch="kavoor" variant="badge" isDark={c.isDark} />
            </div>
            <div className="flex gap-10 pt-8" style={{ borderTop: `1px solid ${c.border}` }}>
              {[
                {
                  val: `${count.members}+`,
                  label: "Active Members",
                  col: c.orange,
                },
                {
                  val: `${count.trainers}+`,
                  label: "Expert Trainers",
                  col: c.cyan,
                },
                {
                  val: `${count.years}+`,
                  label: "Years Excellence",
                  col: c.lime,
                },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-4xl font-black"
                    style={{
                      color: s.col,
                      textShadow: glowStat(s.col),
                      fontFamily: "Barlow Condensed, sans-serif",
                    }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="text-[11px] font-medium mt-1 uppercase tracking-wider"
                    style={{ color: c.muted }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center items-end h-[560px]">
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{
                background: c.isDark
                  ? `linear-gradient(135deg, #1a0800 0%, ${c.bg} 100%)`
                  : `linear-gradient(135deg, #f0e8e4 0%, #ebebeb 100%)`,
                border: `1px solid ${c.orange}22`,
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 60% 40%, ${c.orange}22 0%, transparent 65%)`,
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?w=700&h=800&fit=crop&auto=format&q=90"
                alt="Athlete at AB Fitness Hub"
                className="w-full h-full object-cover object-top"
                style={{
                  opacity: c.isDark ? 0.9 : 0.8,
                  maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
                }}
              />
            </div>
            <div className="absolute right-4 bottom-4 z-10 w-[90px] h-[90px]">
              <svg
                viewBox="0 0 90 90"
                className="w-full h-full"
                style={{ animation: "spin 14s linear infinite" }}
              >
                <defs>
                  <path id="cp" d="M 45,45 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0" />
                </defs>
                <text style={{ fontSize: "7.5px", fill: c.orange, fontWeight: 700 }}>
                  <textPath href="#cp">Focus on Form • Stay Consistent • Progress •</textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{
                    background: c.card,
                    boxShadow: `0 0 16px ${c.orange}88`,
                  }}
                >
                  <Logo size={34} />
                </div>
              </div>
            </div>
            <div
              className="absolute -left-6 top-1/2 -translate-y-1/2 rounded-2xl p-4 animate-float"
              style={{
                background: c.card,
                border: `1px solid ${c.cyan}44`,
                boxShadow: c.isDark ? `0 0 20px ${c.cyan}22` : `0 4px 16px rgba(0,0,0,0.12)`,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${c.cyan}22` }}
                >
                  <Icon name="group" size={20} color={c.cyan} />
                </div>
                <div>
                  <div
                    className="font-black text-lg"
                    style={{
                      color: c.text,
                      fontFamily: "Barlow Condensed, sans-serif",
                    }}
                  >
                    300+
                  </div>
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: c.cyan }}>
                    Members
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TICKER ───────────────────────────────────────────────────────────────────
function Ticker() {
  const c = useC();
  const items = [
    "Strength Training",
    "CrossFit & HIIT",
    "Boxing & Combat",
    "Yoga & Mobility",
    "Cardio Zone",
    "Personal Training",
    "Bootcamp",
    "Results Guaranteed",
  ];
  const rep = [...items, ...items, ...items];
  return (
    <div
      className="overflow-hidden py-4 relative"
      style={{
        background: c.orange,
        boxShadow: c.isDark ? `0 0 40px ${c.orange}66` : `0 2px 16px ${c.orange}44`,
      }}
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: "ticker 28s linear infinite",
          width: "max-content",
        }}
      >
        {rep.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 text-white text-[13px] font-bold uppercase tracking-wider shrink-0 px-8"
          >
            <Icon
              name={
                i % 4 === 0
                  ? "dumbbell"
                  : i % 4 === 1
                    ? "lightning"
                    : i % 4 === 2
                      ? "target"
                      : "trophy"
              }
              size={16}
              color="#fff"
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION WRAPPERS ─────────────────────────────────────────────────────────
function Section({
  children,
  id = "",
  bg,
  border = false,
}: {
  children: React.ReactNode;
  id?: string;
  bg: string;
  border?: boolean;
}) {
  const c = useC();
  return (
    <section
      id={id || undefined}
      className="py-16 md:py-24"
      style={{
        background: bg,
        borderTop: border ? `1px solid ${c.orange}18` : undefined,
      }}
    >
      {children}
    </section>
  );
}

function SectionLabel({ text, center = false }: { text: string; center?: boolean }) {
  const c = useC();
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
      <div
        className="h-px w-8 rounded-full"
        style={{
          background: c.orange,
          boxShadow: c.isDark ? `0 0 8px ${c.orange}` : "none",
        }}
      />
      <span
        className="text-[11px] font-bold uppercase tracking-[0.35em]"
        style={{ color: c.orange }}
      >
        {text}
      </span>
      {center && (
        <div
          className="h-px w-8 rounded-full"
          style={{
            background: c.orange,
            boxShadow: c.isDark ? `0 0 8px ${c.orange}` : "none",
          }}
        />
      )}
    </div>
  );
}

function Heading({
  children,
  center = false,
  size = "lg",
}: {
  children: React.ReactNode;
  center?: boolean;
  size?: "lg" | "md";
}) {
  const c = useC();
  return (
    <h2
      className={`font-black uppercase leading-tight ${center ? "text-center" : ""}`}
      style={{
        color: c.text,
        fontSize: size === "lg" ? "clamp(1.8rem, 4vw, 3.2rem)" : "clamp(1.5rem, 3.5vw, 2.6rem)",
        fontFamily: "Barlow Condensed, sans-serif",
      }}
    >
      {children}
    </h2>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  const c = useC();
  const [open, setOpen] = useState<number | null>(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const items = [
    {
      icon: "shield",
      title: "Expert Guidance",
      body: "Immerse yourself in a fitness experience like no other. Our modern facilities boast the latest equipment, diverse training areas, and innovative fitness programs.",
    },
    {
      icon: "dumbbell",
      title: "Cutting-Edge Facilities",
      body: "State-of-the-art gym floor, cardio zone, boxing ring, yoga studio, and recovery lounge — everything under one roof in Kavoor, Mangalore.",
    },
    {
      icon: "diamond",
      title: "Flexible Membership Options",
      body: "Monthly, quarterly, and annual plans designed to fit your schedule and budget. First trial session is always free.",
    },
  ];
  return (
    <Section id="about" bg={c.surface} border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <Reveal dir="left" className="relative hidden md:block">
          <div
            className="absolute -inset-3 rounded-[24px] opacity-40 pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${c.orange}22, transparent, ${c.cyan}22)`,
              filter: "blur(10px)",
            }}
          />
          <AboutPhotoSlider
            accent={c.orange}
            intervalMs={1000}
            images={[
              { src: abtImg, alt: "AB Fitness Hub Kavoor team celebration" },
              { src: galleryImg1, alt: "AB Fitness Hub Kavoor gym floor" },
              { src: galleryImg2, alt: "Strength training area at Kavoor" },
              { src: galleryImg3, alt: "Modern gym equipment at Kavoor" },
              { src: galleryImg6, alt: "Cardio & HIIT deck at Kavoor" },
            ]}
          />
          <div
            className="absolute -bottom-5 -right-5 w-[108px] h-[108px] rounded-[20px] flex flex-col items-center justify-center text-white shadow-2xl"
            style={{
              background: c.orange,
              boxShadow: c.isDark ? `0 0 40px ${c.orange}88` : `0 4px 24px ${c.orange}66`,
            }}
          >
            <div
              className="text-3xl font-black"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              2+
            </div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-center leading-tight">
              Years
              <br />
              Excellence
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <SectionLabel text="About Us" />
          </Reveal>
          <Reveal delay={80}>
            <Heading size="md">
              Fitness is not just a destination,{" "}
              <span style={{ color: c.orange }}>it's a journey</span>
            </Heading>
          </Reveal>
          <Reveal delay={160}>
            <p
              className="leading-relaxed my-6 text-[14px] sm:text-[15px]"
              style={{ color: c.muted }}
            >
              Connect with fellow members, participate in group classes, and share your achievements
              as we celebrate success together. AB Fitness Hub in Kavoor has been Mangalore's most
              trusted fitness community since 2016.
            </p>
          </Reveal>
          <div className="space-y-3 mb-8">
            {items.map((item, i) => (
              <Reveal key={i} delay={i * 80 + 200}>
                <div
                  className="rounded-[16px] overflow-hidden transition-all duration-200"
                  style={{
                    background: c.card,
                    border: `1px solid ${open === i ? c.orange + "55" : c.border}`,
                    boxShadow:
                      open === i
                        ? c.isDark
                          ? `0 0 16px ${c.orange}22`
                          : `0 2px 12px ${c.orange}18`
                        : "none",
                  }}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <Icon name={item.icon} size={22} color={open === i ? c.orange : c.muted} />
                      <span
                        className="font-semibold text-[14px]"
                        style={{ color: open === i ? c.orange : c.text }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span
                      className="text-xl font-light shrink-0 transition-transform duration-200"
                      style={{
                        color: c.orange,
                        transform: open === i ? "rotate(45deg)" : "none",
                      }}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      open === i ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    <p
                      className="px-5 pb-5 text-[13px] font-light leading-relaxed"
                      style={{ color: c.muted }}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={400}>
            <ActionPill
              label="Explore Programs"
              href="#programs"
              variant={c.isDark ? "light" : "dark"}
              direction="right"
              size="lg"
            />
          </Reveal>
        </div>
      </div>

      {/* ── VIDEO PLAYER (full-bleed) ── */}
      <Reveal delay={100} className="max-w-5xl mx-auto px-4 sm:px-6 mt-16">
        <div
          className="relative w-full aspect-video max-h-[600px] rounded-[24px] overflow-hidden cursor-pointer group bg-black"
          style={{
            border: `1px solid ${c.orange}33`,
            boxShadow: c.isDark ? `0 0 60px ${c.orange}18` : `0 8px 40px rgba(0,0,0,0.14)`,
          }}
          onClick={togglePlay}
        >
          {/* Full-bleed video filling entire frame */}
          <video
            ref={videoRef}
            src={gymVideo}
            className="w-full h-full object-cover object-center block"
            playsInline
            loop
            preload="metadata"
            onEnded={() => setPlaying(false)}
          />

          {/* overlay + play/pause button */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-300 ${
              playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
            }`}
            style={{ background: "rgba(0,0,0,0.28)" }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
              style={{
                background: c.orange,
                boxShadow: `0 0 40px ${c.orange}88`,
              }}
            >
              {playing ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <rect x="5" y="4" width="4" height="16" />
                  <rect x="15" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white" className="ml-1">
                  <polygon points="6,3 21,12 6,21" />
                </svg>
              )}
            </div>
          </div>

          {/* bottom label */}
          {!playing && (
            <div
              className="absolute inset-x-0 bottom-0 z-20 pt-12 pb-5 px-6 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.2) 65%, transparent 100%)",
              }}
            >
              <div className="text-white font-bold text-[15px] drop-shadow-lg">
                Watch AB Fitness Hub in Action
              </div>
              <div className="text-white/75 text-[12px] font-light">Kavoor, Mangalore · 0:22</div>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

// ─── PROGRAMS ─────────────────────────────────────────────────────────────────
function Programs() {
  const c = useC();
  const programs = [
    {
      icon: "dumbbell",
      title: "Strength Training",
      desc: "Build raw power and muscle with structured progressive overload programs guided by certified coaches.",
      tag: "Popular",
      color: c.orange,
      img: "https://images.unsplash.com/photo-1722925541142-5db2668ca492?w=600&h=400&fit=crop&auto=format&q=80",
    },
    {
      icon: "lightning",
      title: "CrossFit & HIIT",
      desc: "High-intensity functional training that torches calories and builds full-body athletic conditioning.",
      tag: null,
      color: c.cyan,
      img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&h=400&fit=crop&auto=format&q=80",
    },
    {
      icon: "fist",
      title: "Boxing & Combat",
      desc: "Master technique, explosiveness, and reflexes in our fully equipped boxing ring.",
      tag: null,
      color: c.lime,
      img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=600&h=400&fit=crop&auto=format&q=80",
    },
    {
      icon: "lotus",
      title: "Yoga & Mobility",
      desc: "Restore balance, flexibility, and mental clarity with guided yoga and functional mobility.",
      tag: null,
      color: c.cyan,
      img: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=600&h=400&fit=crop&auto=format&q=80",
    },
    {
      icon: "running",
      title: "Cardio Zone",
      desc: "State-of-the-art treadmills, ellipticals, bikes, and rowing machines for every cardio goal.",
      tag: null,
      color: c.orange,
      img: "https://images.unsplash.com/photo-1633394782240-f81aba3f850d?w=600&h=400&fit=crop&auto=format&q=80",
    },
    {
      icon: "trophy",
      title: "Personal Training",
      desc: "One-on-one sessions tailored exclusively to your body composition, goals, and fitness level.",
      tag: "Premium",
      color: c.lime,
      img: "https://images.unsplash.com/photo-1648542036561-e1d66a5ae2b1?w=600&h=400&fit=crop&auto=format&q=80",
    },
  ];
  return (
    <Section id="programs" bg={c.bg} border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <SectionLabel text="Our Services" />
            <Heading>
              Fitness Classes <span style={{ color: c.orange }}>Built for Results</span>
            </Heading>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 font-semibold text-[13px] px-6 py-3 rounded-full transition-all hover:scale-105"
            style={{ border: `1.5px solid ${c.orange}66`, color: c.orange }}
          >
            View All →
          </a>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 70} dir="up">
              <div
                className="group relative rounded-[20px] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 h-full flex flex-col"
                style={{
                  background: c.card,
                  border: `1px solid ${c.borderFaint}`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = p.color + "55";
                  el.style.boxShadow = c.isDark
                    ? `0 0 24px ${p.color}18`
                    : `0 4px 20px ${p.color}20`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = c.borderFaint;
                  el.style.boxShadow = "none";
                }}
              >
                {/* Background image hero */}
                <div className="relative h-40 overflow-hidden shrink-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%)`,
                    }}
                  />
                  {p.tag && (
                    <div
                      className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                      style={{ background: c.orange, color: "#fff" }}
                    >
                      {p.tag}
                    </div>
                  )}
                  <div
                    className="absolute bottom-3 left-3 w-10 h-10 rounded-[12px] flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${p.color}cc`,
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    <Icon name={p.icon} size={20} color="#fff" />
                  </div>
                </div>
                {/* Text content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-[16px] mb-2" style={{ color: c.text }}>
                    {p.title}
                  </h3>
                  <p
                    className="text-[13px] leading-relaxed font-light flex-1"
                    style={{ color: c.muted }}
                  >
                    {p.desc}
                  </p>
                  <div
                    className="mt-4 flex items-center gap-1.5 text-[13px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: p.color }}
                  >
                    Learn More <Icon name="arrow" size={14} color={p.color} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── HOW WE WORK ──────────────────────────────────────────────────────────────
function HowWeWork() {
  const c = useC();
  return (
    <Section bg={c.surface} border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <Reveal dir="left">
          <div>
            <SectionLabel text="How We Work" />
            <Heading size="md">
              Join the Movement, <span style={{ color: c.orange }}>Embrace the Difference</span>
            </Heading>
            <p
              className="leading-relaxed my-6 text-[14px] sm:text-[15px]"
              style={{ color: c.muted }}
            >
              Our team of experienced trainers is here to guide you every step of the way. With a
              wealth of knowledge and passion for helping members succeed, our trainers ensure you
              get the most out of every workout.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                {
                  icon: "diamond",
                  title: "Flexible Membership",
                  desc: "We offer flexible membership options to fit your busy lifestyle and budget.",
                  color: c.orange,
                },
                {
                  icon: "group",
                  title: "Specialized Programs",
                  desc: "Whether you're looking to build muscle, improve endurance, or enhance athletic performance.",
                  color: c.cyan,
                },
              ].map((f, i) => (
                <div
                  key={f.title}
                  className="p-5 rounded-[18px] transition-all duration-200"
                  style={{
                    background: c.card,
                    border: `1px solid ${f.color}33`,
                    transitionDelay: `${i * 80}ms`,
                  }}
                >
                  <Icon name={f.icon} size={28} color={f.color} className="mb-3" />
                  <h4 className="font-bold text-[14px] mb-2" style={{ color: c.text }}>
                    {f.title}
                  </h4>
                  <p className="text-[12px] leading-relaxed font-light" style={{ color: c.muted }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="#programs"
              className="inline-flex items-center gap-2 text-white font-bold text-[14px] px-7 py-4 rounded-full transition-all hover:scale-105"
              style={{
                background: c.orange,
                boxShadow: c.isDark ? `0 0 24px ${c.orange}55` : `0 2px 16px ${c.orange}44`,
              }}
            >
              Explore Programs <Icon name="arrow" size={18} color="#fff" />
            </a>
          </div>
        </Reveal>
        <Reveal dir="right">
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <div
                className="absolute -top-4 -right-4 w-28 h-28 rounded-full pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${c.orange}33, transparent)`,
                  filter: "blur(20px)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1738523686534-7055df5858d6?w=500&h=600&fit=crop&auto=format&q=80"
                alt="Personal training"
                className="relative z-10 w-full h-[420px] object-cover rounded-[20px]"
                style={{ border: `1px solid ${c.orange}33` }}
              />
              <div
                className="absolute z-20 bottom-5 left-5 rounded-[16px] p-4 flex items-center gap-3"
                style={{
                  background: c.card,
                  border: `1px solid ${c.cyan}44`,
                  boxShadow: c.isDark ? `0 0 20px ${c.cyan}22` : `0 4px 16px rgba(0,0,0,0.12)`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: `${c.cyan}22` }}
                >
                  <Icon name="group" size={20} color={c.cyan} />
                </div>
                <div>
                  <div
                    className="font-black text-[14px]"
                    style={{
                      color: c.text,
                      fontFamily: "Barlow Condensed, sans-serif",
                    }}
                  >
                    300+ Members
                  </div>
                  <div className="text-[10px] uppercase tracking-wider" style={{ color: c.cyan }}>
                    Transformed lives
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

// ─── TRAINER CARD (3D tilt) ────────────────────────────────────────────────────
function TrainerCard({
  t,
  c,
  onClick,
  active,
}: {
  t: {
    name: string;
    role: string;
    exp: string;
    cert: string;
    icon: string;
    color: string;
    img: string;
    bio: string;
  };
  c: Colors;
  onClick: () => void;
  active: boolean;
}) {
  const { ref, onMove, onLeave } = useTilt<HTMLButtonElement>(10);
  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className="group rounded-[20px] overflow-hidden h-full tilt-card w-full text-left"
      style={{
        background: c.card,
        border: active ? `1px solid ${t.color}55` : `1px solid ${c.borderFaint}`,
        boxShadow: active ? `0 16px 48px ${t.color}22` : "none",
        transition: "transform 0.18s ease, box-shadow 0.3s ease, border-color 0.3s ease",
      }}
      onMouseMove={onMove}
      onMouseLeave={(e) => {
        onLeave();
        const el = e.currentTarget as HTMLElement;
        if (!active) {
          el.style.borderColor = c.borderFaint;
          el.style.boxShadow = "none";
        }
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        if (!active) {
          el.style.borderColor = t.color + "55";
          el.style.boxShadow = `0 16px 48px ${t.color}22`;
        }
      }}
    >
      <div className="relative overflow-hidden h-60">
        <img
          src={t.img}
          alt={t.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          style={{ filter: "grayscale(20%)" }}
          onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0)")}
          onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(20%)")}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${c.card} 0%, transparent 55%)`,
          }}
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer-bar pointer-events-none" />
        <div
          className="absolute top-3 right-3 w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: `${t.color}33`,
            border: `1px solid ${t.color}66`,
            backdropFilter: "blur(4px)",
          }}
        >
          <Icon name={t.icon} size={16} color={t.color} />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-[15px]" style={{ color: c.text }}>
          {t.name}
        </h3>
        <div className="text-[12px] font-semibold mt-0.5" style={{ color: t.color }}>
          {t.role}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full"
            style={{ background: `${t.color}22`, color: t.color }}
          >
            {t.exp}
          </span>
          <span className="text-[10px]" style={{ color: c.muted }}>
            {t.cert}
          </span>
        </div>
      </div>
    </button>
  );
}

// ─── TRAINERS ─────────────────────────────────────────────────────────────────
function Trainers() {
  const c = useC();
  const [selected, setSelected] = useState<number | null>(null);
  const trainers = [
    {
      name: "SUJAY POOJARY",
      role: "MMA Coach & Gym Trainer",
      exp: "4+ yrs",
      cert: "Mangalore, D.K. | Ph: 8431293951",
      icon: "zap",
      color: c.cyan,
      img: sujayImg,
      bio: "SUJAY POOJARY is a specialized MMA coach and gym trainer with 4+ years of experience. He combines combat sports expertise with functional fitness training to deliver comprehensive athletic development and conditioning.",
    },
    {
      name: "THARESH K U",
      role: "Personal Trainer &  Weight Trainer & Fat Loss & Nutrition",
      exp: "8+ yrs",
      cert: "Mangalore, D.K. | Ph: 7760745826",
      icon: "dumbbell",
      color: c.orange,
      img: thareshImg,
      bio: "THARESH K U specializes in personal trainer, weight training and fat loss, strength training, and muscle building workouts. With 8+ years of lifting experience, he provides customized diet plans, expert exercise techniques, and personalized workout strategies for sustainable results and optimal performance.",
    },
  ];
  const activeTrainer = selected !== null ? trainers[selected] : null;

  return (
    <Section id="trainers" bg={c.bg} border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <SectionLabel text="Expert Team" center />
          <Heading center>
            Meet Our <span style={{ color: c.orange }}>Certified</span> Trainers
          </Heading>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5 relative">
          {trainers.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 90} dir="up">
              <button
                type="button"
                onClick={() => setSelected(idx)}
                className="w-full overflow-hidden rounded-[22px] text-left transition-all"
                style={{
                  background: c.card,
                  border: `1px solid ${c.borderFaint}`,
                  boxShadow: selected === idx ? `0 18px 40px ${t.color}18` : "none",
                }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-full h-full object-cover"
                    style={{ filter: "grayscale(18%)" }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, rgba(0,0,0,0.12), transparent 60%)`,
                    }}
                  />
                </div>

                <div className="p-5">
                  <h3
                    className="font-black text-[26px] leading-none mb-2"
                    style={{ color: c.text }}
                  >
                    {t.name}
                  </h3>
                  <div className="text-[16px] font-semibold mb-3" style={{ color: t.color }}>
                    {t.role}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                      style={{ background: `${t.color}22`, color: t.color }}
                    >
                      {t.exp}
                    </span>
                    <span className="text-[11px]" style={{ color: c.muted }}>
                      {t.cert}
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {activeTrainer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4">
            <div
              className="relative w-full max-w-xl rounded-[26px] p-6"
              style={{
                background: c.card,
                border: `1px solid ${c.borderFaint}`,
                boxShadow: `0 30px 80px rgba(0,0,0,0.2)`,
              }}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full font-bold"
                style={{ background: `${c.orange}18`, color: c.text }}
              >
                ×
              </button>

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={activeTrainer.img}
                  alt={activeTrainer.name}
                  className="h-20 w-20 rounded-[18px] object-cover"
                />
                <div>
                  <div
                    className="text-[11px] font-bold uppercase tracking-widest mb-1"
                    style={{ color: activeTrainer.color }}
                  >
                    {activeTrainer.role}
                  </div>
                  <h3 className="font-black text-[30px] leading-none" style={{ color: c.text }}>
                    {activeTrainer.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                  style={{ background: `${activeTrainer.color}22`, color: activeTrainer.color }}
                >
                  {activeTrainer.exp}
                </span>
                <span className="text-[10px]" style={{ color: c.muted }}>
                  {activeTrainer.cert}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed" style={{ color: c.muted }}>
                {activeTrainer.bio}
              </p>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

// ─── SCHEDULE ─────────────────────────────────────────────────────────────────
function Schedule() {
  const c = useC();
  const [sessionFilter, setSessionFilter] = useState<"all" | "morning" | "evening">("all");
  const [activeClass, setActiveClass] = useState<string>("All");

  const scheduleData = [
    {
      time: "06:00–07:00",
      period: "morning" as const,
      mon: "Strength",
      tue: "Yoga",
      wed: "CrossFit",
      thu: "Cardio",
      fri: "Boxing",
      sat: "Bootcamp",
    },
    {
      time: "07:00–08:00",
      period: "morning" as const,
      mon: "Yoga",
      tue: "CrossFit",
      wed: "Yoga",
      thu: "Strength",
      fri: "Cardio",
      sat: "Kickboxing",
    },
    {
      time: "08:00–09:00",
      period: "morning" as const,
      mon: "CrossFit",
      tue: "Strength",
      wed: "Kickboxing",
      thu: "CrossFit",
      fri: "Yoga",
      sat: "Strength",
    },
    {
      time: "17:00–18:00",
      period: "evening" as const,
      mon: "CrossFit",
      tue: "CrossFit",
      wed: "CrossFit",
      thu: "Yoga",
      fri: "Strength",
      sat: "Bootcamp",
    },
    {
      time: "18:00–19:00",
      period: "evening" as const,
      mon: "Strength",
      tue: "Cardio",
      wed: "CrossFit",
      thu: "Strength",
      fri: "Kickboxing",
      sat: "Yoga",
    },
    {
      time: "19:00–20:00",
      period: "evening" as const,
      mon: "Yoga",
      tue: "Bootcamp",
      wed: "CrossFit",
      thu: "Kickboxing",
      fri: "Strength",
      sat: "Yoga",
    },
  ];

  // Restrained dot accents (clean dark-studio palette — no pastel rainbow pills)
  const classDot: Record<string, string> = {
    Strength: "#ff4800",
    CrossFit: "#a3e635",
    Cardio: "#38bdf8",
    Boxing: "#fb7185",
    Kickboxing: "#fb7185",
    Bootcamp: "#f59e0b",
    Yoga: "#34d399",
  };

  const classOptions = [
    "All",
    "Strength",
    "CrossFit",
    "Cardio",
    "Boxing",
    "Kickboxing",
    "Bootcamp",
    "Yoga",
  ];
  const visibleRows =
    sessionFilter === "all"
      ? scheduleData
      : scheduleData.filter((r) => r.period === sessionFilter);

  return (
    <section
      className="relative py-12 md:py-16 overflow-hidden bg-black"
      style={{ borderTop: `1px solid ${c.orange}22` }}
    >
      {/* Full-bleed muted looping background video (Reel 1) */}
      <video
        src={reelVideo1}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Very light scrim so Reel 1 plays bright and crisp behind the timetable */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.18) 0%, rgba(8,8,8,0.08) 50%, rgba(8,8,8,0.24) 100%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Clean Editorial Header */}
        <Reveal className="text-center mb-6">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.28em] mb-2"
            style={{ color: "#ff6a2b" }}
          >
            Weekly Timetable
          </p>
          <h2
            className="font-black uppercase leading-none tracking-tight text-white"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              textShadow: "0 3px 16px rgba(0,0,0,0.65)",
            }}
          >
            Training Classes <span style={{ color: "#ff5a1f" }}>Schedule</span>
          </h2>
          <p
            className="mt-2 text-[12px] font-medium"
            style={{ color: "rgba(255,255,255,0.88)", textShadow: "0 1px 8px rgba(0,0,0,0.65)" }}
          >
            Monday – Saturday · Morning &amp; evening coach-led batches
          </p>
        </Reveal>

        {/* Minimal Session & Class Filter Bar */}
        <Reveal
          delay={60}
          className="mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
        >
          {/* Session segmented toggle */}
          <div
            className="inline-flex p-1 rounded-full self-start lg:self-auto backdrop-blur-md"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            {(
              [
                { id: "all", label: "All Sessions" },
                { id: "morning", label: "Morning" },
                { id: "evening", label: "Evening" },
              ] as const
            ).map((opt) => {
              const active = sessionFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSessionFilter(opt.id)}
                  className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    background: active ? "#ffffff" : "transparent",
                    color: active ? "#0d0d0d" : "rgba(255,255,255,0.78)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Subtle class highlight chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {classOptions.map((cls) => {
              const active = activeClass === cls;
              const dot = classDot[cls];
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setActiveClass(cls)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer backdrop-blur-md"
                  style={{
                    background: active ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${active ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.12)"}`,
                    color: active ? "#ffffff" : "rgba(255,255,255,0.72)",
                  }}
                >
                  {dot && (
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: dot }}
                    />
                  )}
                  {cls}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Frosted Glass Timetable Grid */}
        <Reveal delay={100}>
          <div
            className="overflow-x-auto rounded-[18px] backdrop-blur-[2px]"
            style={{
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
            }}
          >
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <th
                    className="py-3 px-4 text-left text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: "rgba(255,255,255,0.72)" }}
                  >
                    Time
                  </th>
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                    <th
                      key={d}
                      className="py-3 px-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: "rgba(255,255,255,0.88)" }}
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row, i) => (
                  <tr
                    key={row.time}
                    style={{
                      borderBottom:
                        i < visibleRows.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                    }}
                  >
                    <td
                      className="py-2.5 px-4 font-mono text-[11px] tabular-nums whitespace-nowrap"
                      style={{
                        color: "rgba(255,255,255,0.82)",
                        borderRight: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div>{row.time}</div>
                      <div
                        className="text-[9px] font-sans uppercase tracking-[0.14em]"
                        style={{ color: "rgba(255,255,255,0.5)" }}
                      >
                        {row.period}
                      </div>
                    </td>
                    {(["mon", "tue", "wed", "thu", "fri", "sat"] as const).map((d) => {
                      const cls = row[d];
                      const dot = classDot[cls] || "#ffffff";
                      const isHighlighted = activeClass === "All" || activeClass === cls;
                      return (
                        <td
                          key={d}
                          className="py-2.5 px-2 text-center transition-all duration-200"
                          style={{
                            opacity: isHighlighted ? 1 : 0.25,
                            background:
                              activeClass !== "All" && isHighlighted
                                ? "rgba(255,255,255,0.1)"
                                : "transparent",
                          }}
                        >
                          <div className="inline-flex items-center justify-center gap-1.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: dot }}
                            />
                            <span
                              className="text-[12px] font-semibold text-white whitespace-nowrap"
                              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
                            >
                              {cls}
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── MEMBERSHIPS ──────────────────────────────────────────────────────────────
function Memberships() {
  const c = useC();
  const [category, setCategory] = useState<"general" | "student">("general");

  const plans: Record<
    "general" | "student",
    {
      duration: string;
      months: number;
      price: number;
      perMonth: number;
      saving: number;
      savingPct: number;
      best: boolean;
    }[]
  > = {
    general: [
      {
        duration: "1 Month",
        months: 1,
        price: 1500,
        perMonth: 1500,
        saving: 0,
        savingPct: 0,
        best: false,
      },
      {
        duration: "3 Months",
        months: 3,
        price: 3300,
        perMonth: 1100,
        saving: 1200,
        savingPct: 27,
        best: false,
      },
      {
        duration: "6 Months",
        months: 6,
        price: 5999,
        perMonth: 1000,
        saving: 3001,
        savingPct: 33,
        best: false,
      },
      {
        duration: "12 Months",
        months: 12,
        price: 9999,
        perMonth: 833,
        saving: 8001,
        savingPct: 44,
        best: true,
      },
    ],
    student: [
      {
        duration: "1 Month",
        months: 1,
        price: 1300,
        perMonth: 1300,
        saving: 0,
        savingPct: 0,
        best: false,
      },
      {
        duration: "3 Months",
        months: 3,
        price: 3000,
        perMonth: 1000,
        saving: 900,
        savingPct: 23,
        best: false,
      },
      {
        duration: "6 Months",
        months: 6,
        price: 5500,
        perMonth: 917,
        saving: 2300,
        savingPct: 29,
        best: false,
      },
      {
        duration: "12 Months",
        months: 12,
        price: 8999,
        perMonth: 750,
        saving: 6601,
        savingPct: 42,
        best: true,
      },
    ],
  };

  const features = [
    { icon: "dumbbell", label: "Full gym floor access" },
    { icon: "group", label: "Group classes included" },
    { icon: "shield", label: "Locker room access" },
    { icon: "target", label: "Fitness assessment" },
  ];

  return (
    <Section id="memberships" bg={c.bg} border>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <Reveal className="text-center mb-10">
          <SectionLabel text="Pricing" center />
          <Heading center>
            Simple, <span style={{ color: c.orange }}>Transparent</span> Pricing
          </Heading>
          <p className="mt-3 text-[14px] font-light max-w-md mx-auto" style={{ color: c.muted }}>
            No hidden fees. Choose your membership type and duration.
          </p>
        </Reveal>

        {/* Category toggle */}
        <Reveal delay={80} className="flex justify-center mb-10">
          <div
            className="inline-flex items-center gap-1 rounded-full p-1"
            style={{ background: c.surface, border: `1px solid ${c.orange}33` }}
          >
            {(["general", "student"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="px-7 py-2.5 rounded-full text-[13px] font-bold transition-all capitalize tracking-wide"
                style={
                  category === cat
                    ? {
                        background: c.orange,
                        color: "#fff",
                        boxShadow: c.isDark ? `0 0 16px ${c.orange}66` : `0 2px 10px ${c.orange}44`,
                      }
                    : { color: c.muted }
                }
              >
                {cat === "student" ? "Student" : "General"}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Pricing cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {plans[category].map((plan, i) => (
            <Reveal key={plan.duration} delay={i * 70} dir="up">
              <div
                className="relative rounded-[22px] p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1"
                style={
                  plan.best
                    ? {
                        background: c.orange,
                        boxShadow: c.isDark
                          ? `0 0 40px ${c.orange}55, 0 0 80px ${c.orange}22`
                          : `0 6px 28px ${c.orange}55`,
                        animation: "pulse-glow 2.5s ease-in-out infinite",
                      }
                    : {
                        background: c.card,
                        border: `1px solid ${c.border}`,
                        boxShadow: c.isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
                      }
                }
                onMouseEnter={(e) => {
                  if (!plan.best) {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = c.orange + "55";
                    el.style.boxShadow = c.isDark
                      ? `0 0 20px ${c.orange}18`
                      : `0 4px 20px ${c.orange}22`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!plan.best) {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = c.border;
                    el.style.boxShadow = c.isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)";
                  }
                }}
              >
                {/* Best value badge */}
                {plan.best && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full"
                    style={{
                      background: c.isDark ? "#080808" : "#0d0d0d",
                      color: c.orange,
                    }}
                  >
                    Best Value
                  </div>
                )}

                {/* Saving badge */}
                {plan.savingPct > 0 && (
                  <div
                    className="absolute top-4 right-4 text-[10px] font-black px-2.5 py-1 rounded-full"
                    style={
                      plan.best
                        ? {
                            background: "rgba(255,255,255,0.25)",
                            color: "#fff",
                          }
                        : {
                            background: c.isDark ? `${c.lime}22` : `${c.lime}28`,
                            color: c.lime,
                          }
                    }
                  >
                    -{plan.savingPct}%
                  </div>
                )}

                {/* Duration */}
                <div className="mb-5">
                  <div
                    className="text-[11px] font-bold uppercase tracking-[0.3em] mb-1"
                    style={{
                      color: plan.best ? "rgba(255,255,255,0.7)" : c.muted,
                    }}
                  >
                    {plan.duration}
                  </div>
                  <div
                    className="font-black leading-none"
                    style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: "clamp(2.2rem, 5vw, 2.8rem)",
                      color: plan.best ? "#fff" : c.orange,
                      textShadow: plan.best ? "none" : c.isDark ? `0 0 20px ${c.orange}55` : "none",
                    }}
                  >
                    ₹{plan.price.toLocaleString("en-IN")}
                  </div>
                  <div
                    className="text-[12px] font-medium mt-1"
                    style={{
                      color: plan.best ? "rgba(255,255,255,0.65)" : c.muted,
                    }}
                  >
                    ₹{plan.perMonth.toLocaleString("en-IN")}/month
                  </div>
                </div>

                {/* Divider */}
                <div
                  className="mb-5 h-px"
                  style={{
                    background: plan.best ? "rgba(255,255,255,0.2)" : c.border,
                  }}
                />

                {/* Features */}
                <ul className="space-y-2.5 flex-1 mb-6">
                  {features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2.5">
                      <Icon name="check" size={15} color={plan.best ? "#fff" : c.orange} />
                      <span
                        className="text-[12px]"
                        style={{
                          color: plan.best ? "rgba(255,255,255,0.85)" : c.muted,
                        }}
                      >
                        {f.label}
                      </span>
                    </li>
                  ))}
                  {plan.saving > 0 && (
                    <li className="flex items-center gap-2.5">
                      <Icon name="check" size={15} color={plan.best ? "#fff" : c.orange} />
                      <span
                        className="text-[12px]"
                        style={{
                          color: plan.best ? "rgba(255,255,255,0.85)" : c.muted,
                        }}
                      >
                        Save ₹{plan.saving.toLocaleString("en-IN")} total
                      </span>
                    </li>
                  )}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className="block text-center text-[13px] font-bold py-3 rounded-[14px] transition-all hover:scale-[1.02]"
                  style={
                    plan.best
                      ? {
                          background: "rgba(255,255,255,0.22)",
                          color: "#fff",
                          border: "1.5px solid rgba(255,255,255,0.35)",
                        }
                      : {
                          background: `${c.orange}18`,
                          color: c.orange,
                          border: `1.5px solid ${c.orange}44`,
                        }
                  }
                >
                  Get Started
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom note */}
        <Reveal delay={300} className="text-center">
          <p className="text-[12px] font-light" style={{ color: c.muted }}>
            Student discount available with valid ID &nbsp;·&nbsp; Free trial session for new
            members &nbsp;·&nbsp;
            <a href="tel:+918660563719" className="font-semibold" style={{ color: c.orange }}>
              {" "}
              Call 8660563719
            </a>
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

// ─── REVIEWS ──────────────────────────────────────────────────────────────────
const REVIEWS = [
  {
    name: "Rohish Komarpant",
    reviewCount: 3,
    time: "2 weeks ago",
    stars: 5,
    text: "gym is literally too good, all the machines are worth like heaven. im from just 2 weeks i this gym and i obsessed with this one. trainer and owner also ...",
    initial: "R",
    color: "#ff4800",
  },
  {
    name: "Nityantha H",
    reviewCount: 3,
    time: "10 months ago",
    stars: 5,
    text: "Excellent equipments available with an affordable fee for students and elders",
    initial: "N",
    color: "#007aaa",
  },
  {
    name: "Kamran Akmal",
    reviewCount: 1,
    time: "a year ago",
    stars: 5,
    text: "It's good gym",
    initial: "K",
    color: "#3d7000",
  },
  {
    name: "Shravan Shetty",
    reviewCount: 1,
    time: "2 weeks ago",
    stars: 5,
    text: "Nice gym and very nice environment 👌",
    initial: "S",
    color: "#ff4800",
  },
  {
    name: "RITHWIK P poojary",
    reviewCount: 2,
    time: "2 weeks ago",
    stars: 5,
    text: "Gym sir top mare 💪 10/10",
    initial: "R",
    color: "#007aaa",
  },
  {
    name: "Adarsh K",
    reviewCount: 1,
    time: "2 weeks ago",
    stars: 5,
    text: "it's been a year . It's fun and organised 💪",
    initial: "A",
    color: "#3d7000",
  },
  {
    name: "Ashin Akku",
    reviewCount: 3,
    time: "2 weeks ago",
    stars: 5,
    text: "Good and especially clean and perfect",
    initial: "A",
    color: "#ff4800",
  },
];

function Reviews() {
  const c = useC();
  const [active, setActive] = useState(0);
  const total = REVIEWS.length;

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  // Show 3 cards on desktop (active, active+1, active+2)
  const visible = [0, 1, 2].map((offset) => REVIEWS[(active + offset) % total]);

  return (
    <section
      className="relative py-16 md:py-24 overflow-hidden bg-black"
      style={{ borderTop: `1px solid ${c.orange}22` }}
    >
      {/* Full-bleed muted looping background video (ab_fit_6.mp4) */}
      <video
        src={reviewsBgVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.46) 0%, rgba(8,8,8,0.38) 50%, rgba(8,8,8,0.58) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.35em] mb-3 inline-flex items-center gap-3"
            style={{ color: "#ff6a2b" }}
          >
            <span className="h-px w-8 rounded-full" style={{ background: "#ff6a2b" }} />
            Google Reviews
            <span className="h-px w-8 rounded-full" style={{ background: "#ff6a2b" }} />
          </p>
          <h2
            className="font-black uppercase leading-none tracking-tight text-white"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
              textShadow: "0 3px 18px rgba(0,0,0,0.6)",
            }}
          >
            What Our <span style={{ color: "#ff5a1f" }}>Members</span> Say
          </h2>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Icon key={i} name="star" size={18} color="#f59e0b" />
              ))}
            <span
              className="ml-2 text-[13px] font-bold text-white"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
            >
              5.0
            </span>
            <span
              className="text-[13px]"
              style={{ color: "rgba(255,255,255,0.82)", textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
            >
              · 7 Google Reviews
            </span>
          </div>
        </Reveal>

        {/* Desktop: 3-up carousel */}
        <div className="hidden md:grid grid-cols-3 gap-4 mb-6">
          {visible.map((r, idx) => (
            <ReviewCard key={r.name + idx} r={r} c={c} highlight={idx === 0} />
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-6">
          <ReviewCard r={REVIEWS[active]} c={c} highlight />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer backdrop-blur-md"
            style={{
              background: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(255,255,255,0.4)",
            }}
            aria-label="Previous review"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex gap-1.5">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: i === active ? 20 : 7,
                  height: 7,
                  background: i === active ? "#ff4800" : "rgba(255,255,255,0.45)",
                }}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer backdrop-blur-md"
            style={{
              background: "rgba(255,255,255,0.92)",
              border: "1px solid rgba(255,255,255,0.4)",
            }}
            aria-label="Next review"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#111111"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Trust summary */}
        <TrustSummary c={c} />
      </div>
    </section>
  );
}

function ReviewCard({
  r,
  c,
  highlight,
}: {
  r: (typeof REVIEWS)[0];
  c: Colors;
  highlight: boolean;
}) {
  return (
    <div
      className="rounded-[20px] p-5 flex flex-col gap-3 transition-all duration-300"
      style={{
        background: highlight ? c.card : c.bg,
        border: `1px solid ${highlight ? c.orange + "44" : c.borderFaint}`,
        boxShadow: highlight
          ? c.isDark
            ? `0 0 24px ${c.orange}14`
            : "0 4px 20px rgba(0,0,0,0.08)"
          : "none",
      }}
    >
      {/* Avatar + name */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-[14px] shrink-0"
          style={{ background: r.color }}
        >
          {r.initial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-[13px] truncate" style={{ color: c.text }}>
            {r.name}
          </div>
          <div className="text-[11px]" style={{ color: c.muted }}>
            {r.reviewCount} review{r.reviewCount > 1 ? "s" : ""}
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill={c.isDark ? "#4285f4" : "#4285f4"}>
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </div>

      {/* Stars + time */}
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
        </div>
        <span className="text-[11px]" style={{ color: c.muted }}>
          {r.time}
        </span>
      </div>

      {/* Text */}
      <p className="text-[13px] leading-relaxed font-light flex-1" style={{ color: c.text }}>
        "{r.text}"
      </p>
    </div>
  );
}

function TrustSummary({ c }: { c: Colors }) {
  const points = [
    { icon: "sparkle", color: c.cyan, label: "Great Equipment", sub: "Machines worth like heaven" },
    {
      icon: "shield",
      color: c.lime,
      label: "Clean Environment",
      sub: "Especially clean and perfect",
    },
    { icon: "currency", color: c.orange, label: "Affordable Fees", sub: "For students and elders" },
    { icon: "hands", color: c.cyan, label: "Friendly Atmosphere", sub: "Fun and organised" },
  ];
  return (
    <div
      className="mt-10 rounded-[20px] p-6 sm:p-8"
      style={{ background: c.card, border: `1px solid ${c.border}` }}
    >
      <div
        className="text-[11px] font-black uppercase tracking-[0.3em] text-center mb-6"
        style={{ color: c.muted }}
      >
        What Members Say
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {points.map((p) => (
          <div
            key={p.label}
            className="group flex flex-col items-center text-center gap-3 p-4 rounded-[16px] transition-all duration-300 cursor-default hover:-translate-y-1"
            style={{ border: `1px solid transparent` }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = p.color + "10";
              el.style.borderColor = p.color + "33";
              el.style.boxShadow = c.isDark ? `0 0 20px ${p.color}18` : `0 4px 16px ${p.color}22`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "transparent";
              el.style.borderColor = "transparent";
              el.style.boxShadow = "none";
            }}
          >
            <div
              className="w-12 h-12 rounded-[14px] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
              style={{ background: p.color + "18" }}
            >
              <Icon name={p.icon} size={24} color={p.color} />
            </div>
            <div className="font-bold text-[13px]" style={{ color: c.text }}>
              {p.label}
            </div>
            <div className="text-[11px] font-light" style={{ color: c.muted }}>
              {p.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────
function Gallery() {
  const c = useC();
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const gallery = [
    {
      src: galleryImg1,
      title: "Free Weights & Dumbbell Zone",
      category: "Strength Zone",
      desc: "Full range 5kg–40kg pro hex dumbbells with backlit LED mirror wall",
      tag: "5kg – 40kg Pairs",
      span: "row-span-2 md:row-span-2",
    },
    {
      src: galleryImg2,
      title: "Selectorized Stations",
      category: "Isolation",
      desc: "Commercial cable pulleys and ergonomic muscle isolation units",
      tag: "Precision Targeting",
      span: "",
    },
    {
      src: galleryImg3,
      title: "Commercial Cardio Row",
      category: "Endurance Deck",
      desc: "High-spec Energie Fitness motorized treadmills with live telemetry",
      tag: "Energie Pro Runners",
      span: "",
    },
    {
      src: galleryImg4,
      title: "Nutrition & Supplement Bar",
      category: "Recovery & Fuel",
      desc: "100% certified authentic whey proteins, pre-workouts and BCAAs",
      tag: "Certified Brands",
      span: "",
    },
    {
      src: galleryImg5,
      title: "Member Lounge & Reception",
      category: "Welcome Desk",
      desc: "Signature illuminated AB emblem with trainer consultation desk",
      tag: "Trainer Consultation",
      span: "",
    },
    {
      src: galleryImg6,
      title: "HIIT & Cardio Deck",
      category: "Fat Burn Zone",
      desc: "Shock-absorbent high-traction decks with full wall panoramic mirrors",
      tag: "Shock-Absorbing Decks",
      span: "row-span-2 md:row-span-2",
    },
  ];

  // Lightbox keyboard navigation
  useEffect(() => {
    if (activePhoto === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
      if (e.key === "ArrowLeft") {
        setActivePhoto((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
        );
      }
      if (e.key === "ArrowRight") {
        setActivePhoto((prev) => (prev === null ? null : (prev + 1) % gallery.length));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhoto, gallery.length]);

  return (
    <Section id="gallery" bg="#080808" border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.35em] mb-3 inline-flex items-center gap-3"
            style={{ color: "#ff4800" }}
          >
            <span className="h-px w-8 rounded-full" style={{ background: "#ff4800" }} />
            Gym Floor
            <span className="h-px w-8 rounded-full" style={{ background: "#ff4800" }} />
          </p>
          <h2
            className="font-black uppercase leading-none tracking-tight text-white"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            }}
          >
            Inside <span style={{ color: "#ff4800" }}>AB Fitness</span> Kavoor
          </h2>
          <p className="text-[14px] max-w-lg mx-auto mt-3" style={{ color: "rgba(255,255,255,0.68)" }}>
            Hover or tap any photo to explore our training zones, equipment, and facilities.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[225px]">
          {gallery.map((p, i) => (
            <Reveal key={i} delay={i * 60} dir="scale" className={p.span}>
              <div
                onClick={() => setActivePhoto(i)}
                className="group relative overflow-hidden rounded-[20px] w-full h-full cursor-pointer transition-all duration-300"
                style={{
                  background: c.card,
                  border: `1px solid ${c.borderFaint}`,
                  boxShadow: c.isDark
                    ? "0 4px 20px rgba(0,0,0,0.5)"
                    : "0 4px 20px rgba(0,0,0,0.08)",
                }}
              >
                {/* Image with zoom and smooth filter transition */}
                <img
                  src={p.src}
                  alt={p.title}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-[0.82]"
                />

                {/* Multi-layered cinematic gradient overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.08) 35%, rgba(0,0,0,0.92) 100%)",
                  }}
                />

                {/* Top bar: Category badge + Zoom icon */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0 z-10">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider"
                    style={{
                      background: "rgba(0,0,0,0.7)",
                      color: c.orange,
                      border: `1px solid ${c.orange}66`,
                      backdropFilter: "blur(10px)",
                      boxShadow: `0 0 12px ${c.orange}33`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: c.orange }}
                    />
                    {p.category}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{
                      background: "rgba(0,0,0,0.7)",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.25)",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    <ZoomIn size={14} />
                  </div>
                </div>

                {/* Bottom bar: Title, description, tag */}
                <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-5 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-10">
                  <h4
                    className="font-black text-[15px] sm:text-[18px] uppercase tracking-wide leading-tight text-white mb-1 drop-shadow-md"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {p.title}
                  </h4>
                  <p className="text-[11px] sm:text-[12px] text-gray-200 leading-snug line-clamp-2 mb-2.5 font-normal drop-shadow">
                    {p.desc}
                  </p>
                  <div
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.orange }} />
                    {p.tag}
                  </div>
                </div>

                {/* Glowing neon orange bottom edge indicator */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${c.orange}, transparent)`,
                    boxShadow: `0 0 14px ${c.orange}`,
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ─── FULL-SCREEN LIGHTBOX MODAL ───────────────────────── */}
      {activePhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{
            background: "rgba(0, 0, 0, 0.92)",
            backdropFilter: "blur(16px)",
          }}
          onClick={() => setActivePhoto(null)}
        >
          {/* Modal Container */}
          <div
            className="relative max-w-4xl w-full rounded-[24px] overflow-hidden flex flex-col items-center"
            style={{
              background: c.isDark ? "#0f0f0f" : "#1a1a1a",
              border: `1.5px solid ${c.orange}44`,
              boxShadow: `0 0 60px rgba(0,0,0,0.8), 0 0 30px ${c.orange}22`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Title & Close */}
            <div
              className="w-full flex items-center justify-between px-5 py-3.5"
              style={{
                background: "rgba(0,0,0,0.5)",
                borderBottom: `1px solid ${c.borderFaint}`,
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider"
                  style={{
                    background: `${c.orange}22`,
                    color: c.orange,
                    border: `1px solid ${c.orange}55`,
                  }}
                >
                  {gallery[activePhoto].category}
                </span>
                <span className="text-[12px] text-gray-400">
                  Photo {activePhoto + 1} of {gallery.length}
                </span>
              </div>
              <button
                onClick={() => setActivePhoto(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
                style={{ background: "rgba(255,255,255,0.1)" }}
                aria-label="Close photo"
              >
                <X size={18} />
              </button>
            </div>

            {/* Main Image with Navigation Arrows */}
            <div className="relative w-full flex items-center justify-center bg-black/60 max-h-[68vh] overflow-hidden">
              <img
                src={gallery[activePhoto].src}
                alt={gallery[activePhoto].title}
                className="w-full h-auto max-h-[68vh] object-contain select-none"
              />

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto((prev) =>
                    prev === null ? null : (prev - 1 + gallery.length) % gallery.length,
                  );
                }}
                className="absolute left-3 w-11 h-11 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
                style={{
                  background: "rgba(0,0,0,0.65)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto((prev) => (prev === null ? null : (prev + 1) % gallery.length));
                }}
                className="absolute right-3 w-11 h-11 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
                style={{
                  background: "rgba(0,0,0,0.65)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Bottom Caption & Specs */}
            <div className="w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-black/40 border-t border-white/5">
              <div>
                <h3
                  className="font-black text-[20px] uppercase text-white leading-tight"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  {gallery[activePhoto].title}
                </h3>
                <p className="text-[13px] text-gray-300 mt-0.5">{gallery[activePhoto].desc}</p>
              </div>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold text-white self-start sm:self-auto"
                style={{
                  background: `${c.orange}22`,
                  border: `1px solid ${c.orange}55`,
                  color: c.orange,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.orange }} />
                {gallery[activePhoto].tag}
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const c = useC();
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      q: "How do I know which membership option is right for me?",
      a: "Our team is here to help guide you through the selection process. Whether you're looking for flexible month-to-month options or prefer the savings of an annual plan, we have membership options to suit your needs.",
    },
    {
      q: "Can I try out the gym before committing to a membership?",
      a: "Absolutely! We offer a completely free trial session so you can experience the gym, meet our trainers, and get a feel for the environment before making any commitment.",
    },
    {
      q: "Do you offer personal training services, and how do I get started?",
      a: "Yes, we have certified personal trainers available for one-on-one sessions. Simply contact us or visit the gym and we'll match you with the right trainer for your goals.",
    },
    {
      q: "Do you provide nutritional guidance or meal planning services?",
      a: "Our Elite and Pro plans include nutrition coaching. We also offer standalone nutrition consultation packages with our ISSA-certified nutrition coach Deepa Bhat.",
    },
    {
      q: "What happens if I'm injured or need assistance during a workout?",
      a: "All our trainers are trained in first aid. The gym is equipped with a first aid station and we have a clear emergency protocol. Member safety is our top priority at all times.",
    },
  ];
  return (
    <Section bg={c.surface} border>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <Heading center>
            Frequently Asked <span style={{ color: c.orange }}>Questions</span>
          </Heading>
          <p className="font-light text-[14px] mt-3" style={{ color: c.muted }}>
            Everything you need to know about AB Fitness Hub, Kavoor.
          </p>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 70}>
              <div
                key={i}
                className="rounded-[18px] overflow-hidden transition-all duration-200"
                style={{
                  background: c.card,
                  border: `1px solid ${open === i ? c.orange + "55" : c.border}`,
                  boxShadow:
                    open === i
                      ? c.isDark
                        ? `0 0 16px ${c.orange}18`
                        : `0 2px 12px ${c.orange}12`
                      : "none",
                }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
                >
                  <span
                    className="font-semibold text-[14px] leading-snug"
                    style={{ color: open === i ? c.orange : c.text }}
                  >
                    {i + 1}. {faq.q}
                  </span>
                  <span
                    className="text-2xl font-light shrink-0 transition-transform duration-200"
                    style={{
                      color: c.orange,
                      transform: open === i ? "rotate(45deg)" : "none",
                    }}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    open === i ? "max-h-40" : "max-h-0"
                  }`}
                >
                  <p
                    className="px-5 pb-5 text-[13px] font-light leading-relaxed"
                    style={{ color: c.muted }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── EVENTS DATA ──────────────────────────────────────────────────────────────
type EventItem = {
  id: string;
  type: "upcoming" | "completed";
  title: string;
  subtitle: string;
  image: string;
  date: string;
  time: string;
  location: string;
  phone: string;
  description: string;
  activities: string[];
  prize: string;
  registrationUrl?: string;
  eventDate?: Date;
};

const EVENTS: EventItem[] = [
  {
    id: "annual-2025",
    type: "completed",
    title: "1st Year Annual Celebration",
    subtitle: "Events Building Show",
    image: eventFlyerImg,
    date: "24.08.2025",
    time: "10:00 AM",
    location: "2nd Floor, Durgaprasad Complex, Kavoor, Mangalore",
    phone: "+91 8277299541",
    description:
      "AB Fitness Gym celebrated its 1st year anniversary with an Events Building Show, awarding medals and mementos to all event winners.",
    activities: [
      "Max Pushups",
      "Max Pullups",
      "Max Hanging",
      "Max Plank",
      "Max Crunches",
      "Max Front Barbel Raise",
    ],
    prize: "Medals & Mementos to All Winners",
  },
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
// ─── EVENTS & OFFERS (3-CARD CENTERED AUTO-SLIDER) ───────────────────────────
const OFFER_POSTERS = [
  {
    id: "christmas-new-year-offer",
    title: "Christmas & New Year Offer",
    image: offerChristmasNewYearImg,
  },
  { id: "new-year-offer", title: "New Year Special Offer", image: offerNewYearImg },
  { id: "relax-recharge", title: "Relax & Recharge Therapy", image: offerRelaxRechargeImg },
  {
    id: "dasara-ayudha-pooja-2026",
    title: "Dasara & Ayudha Pooja Celebration",
    image: upcomingEvent1Img,
  },
  { id: "annual-2025", title: "1st Year Annual Celebration", image: eventFlyerImg },
];

function Events() {
  const c = useC();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [zoomed, setZoomed] = useState<(typeof OFFER_POSTERS)[number] | null>(null);
  const touchStartX = useRef<number | null>(null);
  const total = OFFER_POSTERS.length;

  useEffect(() => {
    if (paused || hovered || zoomed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, hovered, zoomed, total]);

  useEffect(() => {
    if (!zoomed) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);
  const goNext = () => setActive((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <Section id="events" bg={c.surface} border>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 overflow-hidden">
        <Reveal className="text-center mb-10">
          <SectionLabel text="Happening Now" center />
          <Heading center>
            Events &amp; <span style={{ color: c.orange }}>Offers</span>
          </Heading>
          <p className="mt-3 text-[14px] font-light max-w-md mx-auto" style={{ color: c.muted }}>
            Festivals, membership deals, challenges, and important gym notices.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="relative mx-auto w-full"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative h-[430px] sm:h-[490px] md:h-[520px] flex items-center justify-center">
              {OFFER_POSTERS.map((poster, idx) => {
                const offset = getOffset(idx);
                const isCenter = offset === 0;
                const isSide = Math.abs(offset) === 1;
                const isVisible = isCenter || isSide;
                const translateX =
                  offset === 0
                    ? "0%"
                    : offset === -1
                      ? "-92%"
                      : offset === 1
                        ? "92%"
                        : offset < 0
                          ? "-170%"
                          : "170%";
                const scale = isCenter ? 1 : isSide ? 0.78 : 0.62;
                const opacity = isCenter ? 1 : isSide ? 0.62 : 0;

                return (
                  <div
                    key={poster.id}
                    onClick={() => {
                      if (isCenter) setPaused((p) => !p);
                      else setActive(idx);
                    }}
                    role="button"
                    tabIndex={isVisible ? 0 : -1}
                    aria-label={
                      isCenter
                        ? paused
                          ? `Resume slideshow (${poster.title})`
                          : `Pause slideshow (${poster.title})`
                        : `Show ${poster.title}`
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isCenter) setPaused((p) => !p);
                        else setActive(idx);
                      } else if (e.key === "ArrowLeft") {
                        goPrev();
                      } else if (e.key === "ArrowRight") {
                        goNext();
                      }
                    }}
                    className="absolute left-1/2 top-1/2 w-[74vw] max-w-[340px] sm:w-[330px] md:w-[360px] aspect-[4/5] rounded-[22px] overflow-hidden cursor-pointer select-none bg-[#0a0a0a]"
                    style={{
                      transform: `translate(-50%, -50%) translateX(${translateX}) scale(${scale})`,
                      opacity,
                      zIndex: isCenter ? 30 : isSide ? 20 : 10,
                      pointerEvents: isVisible ? "auto" : "none",
                      transition:
                        "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease, box-shadow 0.4s ease",
                      border: `2px solid ${isCenter ? c.orange : c.isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
                      boxShadow: isCenter
                        ? c.isDark
                          ? `0 20px 54px rgba(0,0,0,0.75), 0 0 36px ${c.orange}2b`
                          : `0 18px 46px rgba(0,0,0,0.22), 0 0 24px ${c.orange}20`
                        : "0 10px 28px rgba(0,0,0,0.25)",
                      filter: isCenter ? "none" : "brightness(0.82)",
                    }}
                  >
                    <img
                      src={poster.image}
                      alt={poster.title}
                      draggable={false}
                      className="w-full h-full object-cover object-center block"
                    />

                    {isCenter && paused && (
                      <div
                        className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
                        style={{
                          background: "rgba(0,0,0,0.74)",
                          border: `1px solid ${c.orange}88`,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff4800]" />
                        Paused · Tap to Resume
                      </div>
                    )}

                    {isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomed(poster);
                        }}
                        aria-label="Open full-size poster"
                        className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-transform hover:scale-110 cursor-pointer"
                        style={{
                          background: "rgba(0,0,0,0.65)",
                          border: "1px solid rgba(255,255,255,0.22)",
                        }}
                      >
                        <ZoomIn size={16} />
                      </button>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous poster"
                className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
                style={{
                  background: c.isDark ? "rgba(18,18,18,0.92)" : "rgba(255,255,255,0.95)",
                  color: c.text,
                  border: `1.5px solid ${c.orange}55`,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next poster"
                className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all hover:scale-110 cursor-pointer"
                style={{
                  background: c.isDark ? "rgba(18,18,18,0.92)" : "rgba(255,255,255,0.95)",
                  color: c.text,
                  border: `1.5px solid ${c.orange}55`,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {OFFER_POSTERS.map((poster, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`View ${poster.title}`}
                    className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: isActive ? "28px" : "8px",
                      background: isActive
                        ? c.orange
                        : c.isDark
                          ? "rgba(255,255,255,0.22)"
                          : "rgba(0,0,0,0.2)",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(10px)" }}
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
        >
          <button
            type="button"
            onClick={() => setZoomed(null)}
            aria-label="Close poster"
            className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center text-white cursor-pointer"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <X size={20} />
          </button>
          <img
            src={zoomed.image}
            alt={zoomed.title}
            className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
            style={{ border: `1px solid ${c.orange}55` }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </Section>
  );
}

// ─── CTA BANNER ───────────────────────────────────────────────────────────────
function CTABanner() {
  const c = useC();
  return (
    <section className="relative py-24 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1676655079738-af54dfd6318e?w=1600&h=600&fit=crop&auto=format&q=80"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: c.isDark ? 0.3 : 0.15 }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: c.isDark
            ? `linear-gradient(135deg, ${c.bg} 30%, ${c.orange}22 100%)`
            : `linear-gradient(135deg, ${c.bg}ee 30%, ${c.orange}18 100%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: c.isDark
            ? `linear-gradient(${c.orange}08 1px, transparent 1px), linear-gradient(90deg, ${c.orange}08 1px, transparent 1px)`
            : `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      <Reveal dir="up" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <Heading center>
          READY TO{" "}
          <span
            style={{
              color: c.orange,
              textShadow: c.isDark ? `0 0 40px ${c.orange}` : "none",
            }}
          >
            TRANSFORM
          </span>
          <br />
          YOUR LIFE?
        </Heading>
        <p
          className="font-light mt-4 mb-10 max-w-md mx-auto text-[14px] sm:text-[15px]"
          style={{ color: c.muted }}
        >
          Your first trial session is completely free. Visit AB Fitness Hub in Kavoor, Mangalore.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="relative inline-flex items-center gap-2 text-white font-bold text-[14px] px-8 py-4 rounded-full transition-all hover:scale-105"
            style={{
              background: c.orange,
              boxShadow: c.isDark ? `0 0 32px ${c.orange}66` : `0 4px 20px ${c.orange}55`,
            }}
          >
            {/* Pulse rings */}
            <span
              className="animate-pulse-ring absolute inset-0 rounded-full pointer-events-none"
              style={{ border: `2px solid ${c.orange}` }}
            />
            <span
              className="animate-pulse-ring absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: `2px solid ${c.orange}`,
                animationDelay: "0.7s",
              }}
            />
            Book a Free Trial <Icon name="arrow" size={18} color="#fff" />
          </a>
          <a
            href="tel:+918660563719"
            className="inline-flex items-center gap-2 font-semibold text-[14px] px-8 py-4 rounded-full transition-all"
            style={{
              border: `1.5px solid ${c.border}`,
              color: c.text,
              background: c.card,
            }}
          >
            <Icon name="phone" size={16} color={c.orange} /> Call Us Now
          </a>
        </div>
      </Reveal>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const c = useC();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  return (
    <Section id="contact" bg={c.bg} border>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 md:gap-16">
        <Reveal dir="left">
          <div>
            <SectionLabel text="Contact Us" />
            <Heading size="md">
              Visit Us in <span style={{ color: c.orange }}>Kavoor</span>, Mangalore
            </Heading>
            <div className="space-y-5 my-8">
              {[
                {
                  icon: "location",
                  label: "Location",
                  value:
                    "AB Fitness Hub,2nd Floor Durga Prasad Complex, Kavoor, Mangalore, Karnataka – 575015",
                  color: c.orange,
                },
                {
                  icon: "phone",
                  label: "Phone",
                  value: "+91 8660563719 ,8277299541",
                  color: c.cyan,
                },
                {
                  icon: "clock",
                  label: "Hours",
                  value: "Mon–Sat:\n 5:30 AM – 11:00 AM\n3:30 PM – 11:00 PM\nSunday: Holiday",
                  color: c.orange,
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0"
                    style={{
                      background: `${item.color}18`,
                      border: `1px solid ${item.color}33`,
                    }}
                  >
                    <Icon name={item.icon} size={20} color={item.color} />
                  </div>
                  <div>
                    <div
                      className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
                      style={{ color: item.color }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="text-[13px] font-light whitespace-pre-line"
                      style={{ color: c.muted }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              className="h-48 rounded-[18px] overflow-hidden"
              style={{ border: `1px solid ${c.orange}33` }}
            >
              <iframe
                title="AB Fitness Hub"
                src="https://maps.google.com/maps?q=Kavoor+Mangalore+Karnataka&output=embed&z=15"
                className="w-full h-full border-0 opacity-80"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
        <Reveal dir="right">
          <div
            className="rounded-[24px] p-6 sm:p-8"
            style={{
              background: c.card,
              border: `1px solid ${c.orange}33`,
              boxShadow: c.isDark ? `0 0 40px ${c.orange}10` : `0 4px 24px rgba(0,0,0,0.08)`,
            }}
          >
            <h3
              className="font-black text-[22px] mb-1 uppercase"
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                color: c.text,
              }}
            >
              Book a Free Trial
            </h3>
            <p className="text-[13px] font-light mb-7" style={{ color: c.muted }}>
              We'll reach out within 24 hours to confirm your session.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const message = `🏋️ AB FITNESS HUB — FREE TRIAL ENQUIRY

Hello! I'd like to book a free trial.

👤 Name: ${form.name}
📧 Email: ${form.email}
📱 Phone: ${form.phone}
💬 Message: ${form.message || "No message provided"}

Thank you! 🙏`;
                const whatsappUrl = `https://wa.me/918660563719?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, "_blank");
              }}
              className="space-y-4"
            >
              {[
                {
                  id: "name",
                  label: "Full Name",
                  type: "text",
                  placeholder: "Your Name",
                },
                {
                  id: "email",
                  label: "Email Address",
                  type: "email",
                  placeholder: "your@email.com",
                },
                {
                  id: "phone",
                  label: "Phone Number",
                  type: "tel",
                  placeholder: "+91 98765 43210",
                },
              ].map((f) => (
                <div key={f.id}>
                  <label
                    htmlFor={f.id}
                    className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                    style={{ color: c.muted }}
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    required={f.id === "name" || f.id === "phone"}
                    className="w-full px-4 py-3 text-[14px] rounded-[14px] outline-none transition-all"
                    style={{
                      background: c.inputBg,
                      border: `1px solid ${c.inputBorder}`,
                      color: c.text,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = c.orange + "88")}
                    onBlur={(e) => (e.target.style.borderColor = c.inputBorder)}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                  style={{ color: c.muted }}
                >
                  Message (optional)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your fitness goals..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 text-[14px] rounded-[14px] outline-none transition-all resize-none"
                  style={{
                    background: c.inputBg,
                    border: `1px solid ${c.inputBorder}`,
                    color: c.text,
                  }}
                  onFocus={(e) => (e.target.style.borderColor = c.orange + "88")}
                  onBlur={(e) => (e.target.style.borderColor = c.inputBorder)}
                />
              </div>
              <button
                type="submit"
                className="w-full text-white font-bold text-[14px] py-4 rounded-[14px] transition-all hover:scale-[1.01]"
                style={{
                  background: c.orange,
                  boxShadow: c.isDark ? `0 0 24px ${c.orange}44` : `0 2px 16px ${c.orange}44`,
                }}
              >
                Book My Free Trial →
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

// ─── NEWSLETTER ───────────────────────────────────────────────────────────────
function Newsletter() {
  const c = useC();
  return (
    <section
      className="py-12 md:py-16"
      style={{ background: c.surface, borderTop: `1px solid ${c.orange}18` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 items-center">
        <Reveal dir="left">
          <div>
            <h3
              className="font-black leading-tight uppercase"
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                color: c.text,
              }}
            >
              Subscribe to our newsletter
            </h3>
          </div>
        </Reveal>
        <Reveal dir="right" delay={80}>
          <div className="flex items-center justify-end gap-3">
            <p className="text-[14px] font-medium" style={{ color: c.muted }}>
              Follow us on Instagram
            </p>
            <a
              href="https://www.instagram.com/abfitnesshub_official/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-[52px] h-[52px] flex items-center justify-center rounded-[14px] transition-all hover:scale-105"
              style={{
                background: c.orange,
                boxShadow: c.isDark ? `0 0 16px ${c.orange}55` : `0 2px 10px ${c.orange}44`,
              }}
              aria-label="Open Instagram"
              title="Instagram"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const navigate = useNavigate();
  const fText = "#ffffff";
  const fMuted = "rgba(255,255,255,0.62)";
  const fSubtle = "rgba(255,255,255,0.45)";
  const fBorder = "rgba(255,255,255,0.08)";
  const fOrange = "#ff4800";

  return (
    <footer style={{ background: "#080808", borderTop: `1px solid ${fBorder}` }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size={40} />
              <div>
                <div
                  className="font-bold text-[13px] uppercase"
                  style={{
                    fontFamily: "Barlow Condensed, sans-serif",
                    letterSpacing: "0.1em",
                    color: fText,
                  }}
                >
                  AB FITNESS HUB
                </div>
                <div
                  className="text-[9px] font-bold uppercase tracking-widest"
                  style={{ color: fOrange }}
                >
                  Kavoor · Mangalore
                </div>
              </div>
            </div>
            <p className="text-[12px] leading-relaxed font-light mb-5" style={{ color: fMuted }}>
              Mangalore's premier fitness destination, transforming bodies and minds since 2016.
            </p>
            <div className="flex gap-2 flex-wrap">
              <a
                href="https://www.instagram.com/abfitnesshub_official/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,72,0,0.12)",
                  border: "1px solid rgba(255,72,0,0.45)",
                }}
                title="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={fOrange}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill={fOrange} stroke="none" />
                </svg>
              </a>
            </div>
          </div>
          {[
            {
              title: "Our Services",
              links: [
                { label: "Personal Training", href: "#programs" },
                { label: "Strength & Cardio", href: "#programs" },
                { label: "Functional Training", href: "#programs" },
                { label: "Weight Loss / Gain", href: "#programs" },
                { label: "Diet & Nutrition", href: "#programs" },
              ],
            },
            {
              title: "Our Branches",
              links: [
                { label: "Kavoor Branch (Here)", href: "#hero" },
                { label: "Deralakatte Branch", href: "/deralakatte", isRoute: true },
                { label: "AB Protein Hub Menu", href: "/protein-hub", isRoute: true },
                { label: "AB Music Hub", href: "/music-hub", isRoute: true },
                { label: "Choose Branch", href: "/", isRoute: true },
              ],
            },
            {
              title: "Quick Links",
              links: [
                { label: "About Us", href: "#about" },
                { label: "Membership Plans", href: "#memberships" },
                { label: "Gym Gallery", href: "#gallery" },
                { label: "Contact Us", href: "#contact" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                className="font-bold text-[13px] mb-4 uppercase tracking-wider"
                style={{ color: fText }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.isRoute ? (
                      <button
                        onClick={() => navigate(l.href)}
                        className="text-[12px] font-light transition-colors text-left"
                        style={{
                          color: fMuted,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = fOrange)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = fMuted)}
                      >
                        {l.label}
                      </button>
                    ) : (
                      <a
                        href={l.href}
                        className="text-[12px] font-light transition-colors"
                        style={{ color: fMuted }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = fOrange)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = fMuted)}
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="rounded-[18px] p-4 mb-8 flex flex-wrap gap-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${fBorder}`,
          }}
        >
          {[
            {
              icon: "instagram",
              val: "@abfitnesshub_official",
              col: "#b3ff00",
              href: "https://www.instagram.com/abfitnesshub_official/",
            },
            { icon: "phone", val: "+91 8660563719 ,8277299541", col: "#00d4ff" },
            {
              icon: "location",
              val: "2nd Floor Durga Prasad Complex,Kavoor, Mangalore, Karnataka",
              col: fOrange,
            },
          ].map((item) => (
            <div key={item.val} className="flex items-center gap-3">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center"
                >
                  <Icon name={item.icon} size={16} color={item.col} />
                </a>
              ) : (
                <Icon name={item.icon} size={16} color={item.col} />
              )}
              <span className="text-[12px]" style={{ color: fMuted }}>
                {item.val}
              </span>
            </div>
          ))}
        </div>
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{
            borderTop: `1px solid ${fBorder}`,
            paddingTop: "1.5rem",
          }}
        >
          <p className="text-[12px]" style={{ color: fSubtle }}>
            © 2024 AB Fitness Hub,2nd Floor Durga Prasad Complex, Kavoor, Mangalore. All rights
            reserved.
          </p>
          <a
            href="#"
            className="text-[12px] transition-colors"
            style={{ color: fSubtle }}
            onMouseEnter={(e) => (e.currentTarget.style.color = fText)}
            onMouseLeave={(e) => (e.currentTarget.style.color = fSubtle)}
          >
            Terms &amp; Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
function AppInner() {
  const c = useC();

  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [trialModalOpen, setTrialModalOpen] = useState(false);

  const handleIntroDone = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      /* ok */
    }
    setShowIntro(false);
  };

  useEffect(() => {
    document.title = "AB Fitness Hub - Kavoor | Gym in Kavoor, Mangalore";
  }, []);

  return (
    <div
      style={{
        background: c.bg,
        minHeight: "100vh",
        width: "100%",
        maxWidth: "100%",
        margin: 0,
        padding: 0,
      }}
    >
      {showIntro && <CinematicIntro onDone={handleIntroDone} />}
      <Nav onOpenTrial={() => setTrialModalOpen(true)} />
      <Hero onOpenTrial={() => setTrialModalOpen(true)} />
      <Ticker />
      <About />
      <Programs />
      <HowWeWork />
      <Trainers />
      <Schedule />
      <Memberships />
      <section id="calculator" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <FitnessCalculator isDark={c.isDark} onBookTrial={() => setTrialModalOpen(true)} />
      </section>
      <Reviews />
      <Gallery />
      <Events />
      <FAQ />
      <CTABanner />
      <Contact />
      <Newsletter />
      <Footer />
      <MobileQuickBar
        branch="kavoor"
        onOpenTrial={() => setTrialModalOpen(true)}
        isDark={c.isDark}
      />
      <FreeTrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        defaultBranch="kavoor"
        theme={c.isDark ? "dark" : "light"}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
