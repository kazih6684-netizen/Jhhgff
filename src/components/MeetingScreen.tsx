import React, { useState, useEffect, useRef, memo } from 'react';
import { MeetingState, MeetingMode, SessionPart } from '../types';
import {
  Settings,
  Maximize2,
  Clock,
  PlayCircle,
  CheckCircle2,
  RotateCcw,
  Plus,
  Moon,
  Sun,
  Layers,
  Award,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playPleasantNotificationSound } from '../lib/soundGenerator';
import { MeetingShowcaseStrip } from './MeetingShowcaseStrip';

interface Props {
  state: MeetingState;
  onChange?: (newState: MeetingState) => void;
  onOpenSettings: () => void;
  isPlayingAudio: boolean;
}

const LiveClock = memo(({ className = '' }: { className?: string }) => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatted = now.toLocaleTimeString('bn-BD', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {formatted}
    </span>
  );
});

LiveClock.displayName = 'LiveClock';

/**
 * Executive Geometric Seminar Stage Graphic:
 * Clean architectural horizon rail with sweeping light streaks, inward-flowing
 * chevrons, diamond milestone nodes, and a slowly rotating geometric core emblem.
 * Strictly GPU transform + opacity for 60fps smooth screen sharing.
 */
const SeminarStageGraphic = memo(
  ({ isDeep, variant = 'live' }: { isDeep: boolean; variant?: 'live' | 'standby' }) => {
    const isStandby = variant === 'standby';

    const dotGridClass = isDeep
      ? 'bg-[radial-gradient(rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:18px_18px]'
      : 'bg-[radial-gradient(rgba(100,116,139,0.18)_1px,transparent_1px)] [background-size:18px_18px]';

    const containerClass = isDeep
      ? 'bg-[#090F1D]/90 border-slate-800/90'
      : 'bg-slate-50/90 border-slate-200/90';

    const railBg = isDeep ? 'bg-slate-800' : 'bg-slate-200';

    const beamPrimary = isDeep
      ? 'from-transparent via-sky-400 to-transparent'
      : isStandby
        ? 'from-transparent via-blue-600 to-transparent'
        : 'from-transparent via-blue-600 to-transparent';

    const beamSecondary = isDeep
      ? 'from-transparent via-amber-300/90 to-transparent'
      : isStandby
        ? 'from-transparent via-emerald-500 to-transparent'
        : 'from-transparent via-amber-500/80 to-transparent';

    const chevronColor = isDeep
      ? 'text-sky-400'
      : isStandby
        ? 'text-blue-600'
        : 'text-blue-600';

    const nodeBorder = isDeep
      ? 'border-sky-400/75 bg-[#0C1426]'
      : isStandby
        ? 'border-blue-600/75 bg-white'
        : 'border-blue-600/75 bg-white';

    const nodeAccentBorder = isDeep
      ? 'border-amber-300/80 bg-[#0C1426]'
      : isStandby
        ? 'border-emerald-500/80 bg-white'
        : 'border-amber-500/80 bg-white';

    const coreOuterRing = isDeep
      ? 'border-sky-400/45'
      : isStandby
        ? 'border-blue-500/45'
        : 'border-blue-600/45';

    const coreHalo = isDeep
      ? 'border-amber-300/60'
      : isStandby
        ? 'border-emerald-500/55'
        : 'border-amber-500/60';

    const coreDiamond = isDeep
      ? 'bg-amber-300 border-amber-100/70'
      : isStandby
        ? 'bg-blue-600 border-emerald-200'
        : 'bg-amber-500 border-amber-200';

    const cornerBracket = isDeep ? 'border-sky-400/35' : 'border-blue-500/30';

    return (
      <div
        className={`relative w-full h-16 sm:h-20 rounded-xl border overflow-hidden flex items-center justify-center px-5 sm:px-10 ${containerClass}`}
        aria-hidden="true"
      >
        {/* Subtle Static Architectural Dot Grid */}
        <div className={`absolute inset-0 opacity-60 pointer-events-none ${dotGridClass}`} />

        {/* Subtle Corner Frame Brackets */}
        <span className={`absolute top-2 left-2.5 w-2.5 h-2.5 border-t border-l ${cornerBracket}`} />
        <span className={`absolute top-2 right-2.5 w-2.5 h-2.5 border-t border-r ${cornerBracket}`} />
        <span className={`absolute bottom-2 left-2.5 w-2.5 h-2.5 border-b border-l ${cornerBracket}`} />
        <span className={`absolute bottom-2 right-2.5 w-2.5 h-2.5 border-b border-r ${cornerBracket}`} />

        {/* Horizontal Dual-Light Corridor */}
        <div className="relative z-10 w-full max-w-4xl flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Rail + Inward Cascading Chevrons + Nodes */}
          <div className="relative flex-1 flex items-center justify-end gap-3 sm:gap-5">
            {/* Base hairline track */}
            <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] overflow-hidden rounded-full ${railBg}`}>
              <div className={`w-1/2 h-full bg-gradient-to-r ${beamSecondary} animate-seminar-beam-rev`} />
            </div>

            {/* Far Left Diamond Node */}
            <span
              className={`relative z-10 w-2 h-2 rotate-45 border animate-seminar-node shrink-0 ${nodeBorder}`}
              style={{ animationDelay: '0ms' }}
            />

            {/* Cascading Right-Pointing Chevrons */}
            <div className={`relative z-10 flex items-center gap-0.5 sm:gap-1 ${chevronColor}`}>
              {[0, 1, 2].map((idx) => (
                <svg
                  key={`l-${idx}`}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-seminar-chevron-l"
                  style={{ animationDelay: `${idx * 220}ms` }}
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path
                    d="M3.5 2L8 6L3.5 10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
            </div>

            {/* Inner Left Accent Diamond Node */}
            <span
              className={`relative z-10 w-2.5 h-2.5 rotate-45 border animate-seminar-node shrink-0 hidden sm:inline-block ${nodeAccentBorder}`}
              style={{ animationDelay: '450ms' }}
            />
          </div>

          {/* Center Architectural Geometric Emblem */}
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
            {/* Expanding Halo Ring */}
            <span
              className={`absolute w-8 h-8 sm:w-9 sm:h-9 rounded-full border animate-seminar-halo ${coreHalo}`}
            />
            <span
              className={`absolute w-8 h-8 sm:w-9 sm:h-9 rounded-full border animate-seminar-halo ${coreOuterRing}`}
              style={{ animationDelay: '1.4s' }}
            />

            {/* Slowly Rotating Outer Octagonal/Square Frame */}
            <span
              className={`absolute w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-dashed animate-seminar-rotate ${coreOuterRing}`}
            />

            {/* Crisp Static Inner Rotated Frame */}
            <span
              className={`absolute w-6 h-6 sm:w-7 sm:h-7 rotate-45 border ${
                isDeep ? 'border-sky-300/65 bg-[#0C1426]' : 'border-blue-600/50 bg-white'
              }`}
            />

            {/* Glowing Focal Diamond Core */}
            <span
              className={`relative z-10 w-2.5 h-2.5 sm:w-3 sm:h-3 rotate-45 border ${coreDiamond} animate-gpu-pulse`}
            />
          </div>

          {/* Right Rail + Inward Cascading Chevrons + Nodes */}
          <div className="relative flex-1 flex items-center justify-start gap-3 sm:gap-5">
            {/* Base hairline track */}
            <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] overflow-hidden rounded-full ${railBg}`}>
              <div className={`w-1/2 h-full bg-gradient-to-r ${beamPrimary} animate-seminar-beam`} />
            </div>

            {/* Inner Right Accent Diamond Node */}
            <span
              className={`relative z-10 w-2.5 h-2.5 rotate-45 border animate-seminar-node shrink-0 hidden sm:inline-block ${nodeAccentBorder}`}
              style={{ animationDelay: '650ms' }}
            />

            {/* Cascading Left-Pointing Chevrons */}
            <div className={`relative z-10 flex items-center gap-0.5 sm:gap-1 ${chevronColor}`}>
              {[2, 1, 0].map((idx) => (
                <svg
                  key={`r-${idx}`}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-seminar-chevron-r"
                  style={{ animationDelay: `${idx * 220}ms` }}
                  viewBox="0 0 12 12"
                  fill="none"
                >
                  <path
                    d="M8.5 2L4 6L8.5 10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
            </div>

            {/* Far Right Diamond Node */}
            <span
              className={`relative z-10 w-2 h-2 rotate-45 border animate-seminar-node shrink-0 ${nodeBorder}`}
              style={{ animationDelay: '900ms' }}
            />
          </div>
        </div>
      </div>
    );
  }
);

SeminarStageGraphic.displayName = 'SeminarStageGraphic';

/**
 * 4-Sided GPU-Composited Perimeter Light Frame:
 * Sweeps Top (Right -> Left), Left (Top -> Bottom), Bottom (Left -> Right), Right (Bottom -> Top).
 * Uses strictly transform + opacity for 60fps zero-lag screen sharing.
 */
const PerimeterLightFrame = memo(({ variant = 'blue' }: { variant?: 'cyan' | 'blue' | 'emerald' }) => {
  const horizontalGrad =
    variant === 'cyan'
      ? 'from-transparent via-sky-400 to-transparent'
      : variant === 'emerald'
        ? 'from-transparent via-emerald-500 to-transparent'
        : 'from-transparent via-blue-600 to-transparent';

  const verticalGrad =
    variant === 'cyan'
      ? 'from-transparent via-sky-400 to-transparent'
      : variant === 'emerald'
        ? 'from-transparent via-emerald-500 to-transparent'
        : 'from-transparent via-blue-600 to-transparent';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl sm:rounded-2xl z-20" aria-hidden="true">
      {/* Top Edge: Right -> Left */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] overflow-hidden">
        <div className={`w-1/2 h-full bg-gradient-to-r ${horizontalGrad} animate-perimeter-top`} />
      </div>
      {/* Left Edge: Top -> Bottom */}
      <div className="absolute top-0 bottom-0 left-0 w-[2.5px] overflow-hidden">
        <div className={`w-full h-1/2 bg-gradient-to-b ${verticalGrad} animate-perimeter-left`} />
      </div>
      {/* Bottom Edge: Left -> Right */}
      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] overflow-hidden">
        <div className={`w-1/2 h-full bg-gradient-to-r ${horizontalGrad} animate-perimeter-bottom`} />
      </div>
      {/* Right Edge: Bottom -> Top */}
      <div className="absolute top-0 bottom-0 right-0 w-[2.5px] overflow-hidden">
        <div className={`w-full h-1/2 bg-gradient-to-b ${verticalGrad} animate-perimeter-right`} />
      </div>
    </div>
  );
});

PerimeterLightFrame.displayName = 'PerimeterLightFrame';

export const MeetingScreen: React.FC<Props> = ({
  state,
  onChange,
  onOpenSettings,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState(state.countdownSeconds || 60);
  const [liveStudioTheme, setLiveStudioTheme] = useState<'deep' | 'bright'>('deep');
  const [isTopControlsVisible, setIsTopControlsVisible] = useState(false);
  const hideControlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasPlayedTimeoutSoundRef = useRef(false);

  const revealTopControls = () => {
    setIsTopControlsVisible(true);
    if (hideControlsTimerRef.current) {
      clearTimeout(hideControlsTimerRef.current);
    }
    hideControlsTimerRef.current = setTimeout(() => {
      setIsTopControlsVisible(false);
    }, 3500);
  };

  useEffect(() => {
    return () => {
      if (hideControlsTimerRef.current) {
        clearTimeout(hideControlsTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setRemainingSeconds(state.countdownSeconds || 60);
    hasPlayedTimeoutSoundRef.current = false;
  }, [state.countdownSeconds]);

  useEffect(() => {
    if (!state.isCountdownActive) return;

    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (!hasPlayedTimeoutSoundRef.current) {
            hasPlayedTimeoutSoundRef.current = true;
            playPleasantNotificationSound('victory');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isCountdownActive]);

  const formatCountdown = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addCountdownMinutes = (mins = 1) => {
    const added = mins * 60;
    hasPlayedTimeoutSoundRef.current = false;
    setRemainingSeconds((prev) => {
      const next = Math.max(0, prev + added);
      if (onChange) {
        onChange({ ...state, countdownSeconds: next, isCountdownActive: true });
      }
      return next;
    });
    playPleasantNotificationSound('victory');
  };

  const resetTo1Minute = () => {
    hasPlayedTimeoutSoundRef.current = false;
    setRemainingSeconds(60);
    if (onChange) {
      onChange({ ...state, countdownSeconds: 60, isCountdownActive: true });
    }
    playPleasantNotificationSound('victory');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Silent celebration fireworks/confetti burst (zero idle CPU cost, zero audio)
  const triggerConfettiParty = () => {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#2563eb', '#10b981', '#38bdf8', '#fbbf24', '#ffffff'],
      disableForReducedMotion: true,
    });
  };

  const switchSessionPart = (targetPart: SessionPart) => {
    const isPart2 = targetPart === 'part2';
    hasPlayedTimeoutSoundRef.current = false;
    setRemainingSeconds(60);

    if (onChange) {
      onChange({
        ...state,
        mode: 'break',
        currentPart: targetPart,
        countdownSeconds: 60,
        isCountdownActive: true,
        theme: 'monochrome-clean',
        statusBadge: isPart2
          ? 'দ্বিতীয় পর্ব শুরু হতে বাকি · বিরতি চলছে'
          : 'তৃতীয় পর্ব শুরু হতে বাকি · বিরতি চলছে',
        bengaliHeadline: isPart2
          ? 'অনুগ্রহ করে কেউ মিটিং থেকে বের হবেন না।'
          : 'তৃতীয় পর্ব বিরতি। অনুগ্রহ করে কেউ মিটিং থেকে বের হবে না।',
        bengaliBody: isPart2
          ? 'খুব শীঘ্রই মিটিংয়ের দ্বিতীয় পর্ব শুরু হবে। দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন।'
          : 'খুব শীঘ্রই মিটিংয়ের তৃতীয় পর্ব শুরু হবে। দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন।',
      });
    }

    playPleasantNotificationSound('victory');
  };

  const handleModeSwitch = (targetMode: MeetingMode, part: SessionPart = 'part2') => {
    if (!onChange) return;

    if (targetMode === 'started') {
      onChange({
        ...state,
        mode: 'started',
        theme: 'cyber-cyan',
        statusBadge: 'সরাসরি সম্প্রচার · দ্বিতীয় পর্ব',
        bengaliHeadline: 'আমাদের কাউন্সেলিং সেমিনার মিটিংয়ের দ্বিতীয় পর্ব শুরু হয়েছে।',
        bengaliBody:
          'সবাই মনোযোগ সহকারে কাউন্সেলিং মিটিংটি কন্টিনিউ করুন। মিটিং শেষ হলে সম্পূর্ণ কাজ বিস্তারিত বুঝিয়ে দেওয়া হবে।',
        isCountdownActive: false,
      });
      playPleasantNotificationSound('victory');
    } else if (targetMode === 'break') {
      const isPart2 = part === 'part2';
      hasPlayedTimeoutSoundRef.current = false;
      setRemainingSeconds(60);
      onChange({
        ...state,
        mode: 'break',
        currentPart: part,
        theme: 'monochrome-clean',
        statusBadge: isPart2
          ? 'দ্বিতীয় পর্ব শুরু হতে বাকি · বিরতি চলছে'
          : 'তৃতীয় পর্ব শুরু হতে বাকি · বিরতি চলছে',
        bengaliHeadline: isPart2
          ? 'অনুগ্রহ করে কেউ মিটিং থেকে বের হবেন না।'
          : 'তৃতীয় পর্ব বিরতি। অনুগ্রহ করে কেউ মিটিং থেকে বের হবে না।',
        bengaliBody: isPart2
          ? 'খুব শীঘ্রই মিটিংয়ের দ্বিতীয় পর্ব শুরু হবে। দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন।'
          : 'খুব শীঘ্রই মিটিংয়ের তৃতীয় পর্ব শুরু হবে। দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন।',
        countdownSeconds: 60,
        isCountdownActive: true,
      });
      playPleasantNotificationSound('victory');
    } else if (targetMode === 'ended') {
      onChange({
        ...state,
        mode: 'ended',
        theme: 'royal-emerald',
        statusBadge: 'অধিবেশন সমাপ্ত · সফল সমাপ্তি',
        bengaliHeadline: 'আজকের অফিসিয়াল কাউন্সেলিং মিটিং সফলভাবে সমাপ্ত হয়েছে!',
        bengaliBody:
          'উপস্থিত থাকার জন্য সকল সম্মানিত সদস্য ও লিডারদের আন্তরিক ধন্যবাদ। পরবর্তী সেশনের আপডেট পেতে আপনার রেফারেন্স লিডারের সাথে যোগাযোগ করুন।',
        isCountdownActive: false,
      });
      playPleasantNotificationSound('victory');
    }
  };

  const currentMode = state.mode || 'break';
  const currentPart: SessionPart = state.currentPart || 'part2';

  /* -------------------------------------------------------------------------
   * 1. LIVE MEETING SLIDE (REFINED EXECUTIVE SEMINAR PORTAL)
   * ------------------------------------------------------------------------- */
  const renderLiveSlide = () => {
    const isDeep = liveStudioTheme === 'deep';
    const defaultLiveHeadline = 'আমাদের কাউন্সেলিং সেমিনার মিটিংয়ের দ্বিতীয় পর্ব শুরু হয়েছে।';
    const headlineText = state.bengaliHeadline || defaultLiveHeadline;
    const isDefaultLiveHeadline = headlineText === defaultLiveHeadline;

    return (
      <div
        className={`relative z-10 w-full h-full flex flex-col justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 rounded-xl sm:rounded-2xl border overflow-hidden transition-colors duration-200 animate-fadeIn ${
          isDeep
            ? 'bg-[#0C1220] border-slate-800 text-slate-50'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <PerimeterLightFrame variant="cyan" />

        {/* Header Bar */}
        <header
          className={`relative z-10 flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b ${
            isDeep ? 'border-slate-800/90' : 'border-slate-200'
          }`}
        >
          <div
            className={`text-xs sm:text-sm font-bold tracking-[0.16em] uppercase whitespace-nowrap ${
              isDeep ? 'text-sky-300' : 'text-blue-800'
            }`}
          >
            Unity Earning <span className="mx-1.5 opacity-40">·</span> E-learning Platform
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                isDeep ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full bg-red-500 animate-gpu-pulse shrink-0"
                aria-hidden="true"
              />
              <span>সরাসরি সম্প্রচার</span>
              <span className="opacity-40" aria-hidden="true">·</span>
              <LiveClock className={isDeep ? 'text-sky-300 font-semibold' : 'text-blue-700 font-semibold'} />
            </div>

            <button
              onClick={() => setLiveStudioTheme(isDeep ? 'bright' : 'deep')}
              title={isDeep ? 'ব্রাইট স্টুডিও মোড' : 'ডিপ স্টুডিও মোড'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isDeep
                  ? 'border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isDeep ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
              <span>{isDeep ? 'লাইট থিম' : 'ডার্ক থিম'}</span>
            </button>
          </div>
        </header>

        {/* Center Full-Width Executive Seminar Portal */}
        <main className="relative z-10 flex-1 flex flex-col justify-center py-2.5 w-full min-h-0">
          <div
            className={`relative w-full flex-1 flex flex-col justify-between rounded-2xl px-5 py-5 sm:px-10 sm:py-6 lg:px-12 lg:py-7 border overflow-hidden ${
              isDeep
                ? 'bg-gradient-to-b from-[#131D33] via-[#10182B] to-[#0D1424] border-sky-500/35'
                : 'bg-gradient-to-b from-slate-50 via-white to-blue-50/40 border-blue-200'
            }`}
          >
            {/* Top Right-to-Left Light Beam Highlight Sweep */}
            <div className="absolute top-0 left-0 right-0 h-[3px] overflow-hidden pointer-events-none">
              <div
                className={`w-1/2 h-full animate-gpu-sweep-rtl ${
                  isDeep
                    ? 'bg-gradient-to-r from-transparent via-sky-400 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-blue-600 to-transparent'
                }`}
              />
            </div>

            {/* Subtle top portal meta row */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b text-xs sm:text-sm font-semibold ${
                isDeep ? 'border-slate-800 text-slate-300' : 'border-slate-200/80 text-slate-600'
              }`}
            >
              <span className={isDeep ? 'text-sky-300' : 'text-blue-700'}>
                অফিসিয়াল কাউন্সেলিং সেমিনার পোর্টাল
              </span>
              <span>দ্বিতীয় পর্ব · মূল অধিবেশন</span>
            </div>

            {/* Center Focal Bengali Typography */}
            <div className="my-auto py-3 sm:py-4 text-center max-w-5xl mx-auto w-full">
              <h1
                className={`text-3xl sm:text-4xl md:text-[2.95rem] lg:text-[3.5rem] xl:text-[3.85rem] font-bold bengali-heading leading-[1.28] mb-4 ${
                  isDeep ? 'text-white' : 'text-slate-950'
                }`}
              >
                {isDefaultLiveHeadline ? (
                  <>
                    আমাদের কাউন্সেলিং সেমিনার{' '}
                    <span className={isDeep ? 'text-amber-300' : 'text-amber-600'}>
                      মিটিংয়ের দ্বিতীয় পর্ব শুরু হয়েছে।
                    </span>
                  </>
                ) : (
                  headlineText
                )}
              </h1>

              <p
                className={`text-sm sm:text-base md:text-xl font-medium bengali-body leading-[1.7] max-w-3xl mx-auto ${
                  isDeep ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {state.bengaliBody ||
                  'সবাই মনোযোগ সহকারে কাউন্সেলিং মিটিংটি কন্টিনিউ করুন। মিটিং শেষ হলে সম্পূর্ণ কাজ বিস্তারিত বুঝিয়ে দেওয়া হবে।'}
              </p>
            </div>

            {/* Animated Executive Geometric Focus & Light Corridor */}
            <div className="pt-2">
              <SeminarStageGraphic isDeep={isDeep} variant="live" />
            </div>
          </div>
        </main>

        {/* Bottom Sliding 12-Photo Unity Earning Showcase Strip */}
        <footer className={`relative z-10 w-full pt-2 border-t shrink-0 ${isDeep ? 'border-slate-800/80' : 'border-slate-200'}`}>
          <MeetingShowcaseStrip isDark={isDeep} />
        </footer>
      </div>
    );
  };

  /* -------------------------------------------------------------------------
   * 2. BREAK / INTERMISSION SLIDE (ZERO EMPTY GAPS + EXECUTIVE SPOTLIGHT + 12 REAL PHOTOS)
   * ------------------------------------------------------------------------- */
  const renderBreakSlide = () => {
    const isPart2 = currentPart === 'part2';
    const progressRatio = Math.max(0, Math.min(1, remainingSeconds / 60));

    return (
      <div className="relative z-10 w-full h-full flex flex-col justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 bg-white border border-slate-200 rounded-xl sm:rounded-2xl overflow-hidden text-slate-900 animate-fadeIn">
        <PerimeterLightFrame variant="blue" />

        {/* Top Header */}
        <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-slate-200 shrink-0">
          <div className="text-xs sm:text-sm font-bold tracking-[0.16em] text-blue-800 uppercase whitespace-nowrap">
            Unity Earning <span className="mx-1.5 text-slate-300">·</span> E-learning Platform
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              onClick={() => switchSessionPart('part2')}
              className={`px-3.5 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isPart2 ? 'bg-blue-700 text-white' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              ২য় পর্ব শুরু হতে বাকি
            </button>

            <button
              onClick={() => switchSessionPart('part3')}
              className={`px-3.5 py-1 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isPart2 ? 'bg-blue-700 text-white' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              ৩য় পর্ব শুরু হতে বাকি
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-600 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-gpu-pulse" aria-hidden="true" />
            <span>{isPart2 ? 'প্রথম পর্ব বিরতি' : 'দ্বিতীয় পর্ব বিরতি'}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <LiveClock className="text-slate-800 font-bold" />
          </div>
        </header>

        {/* Center Full-Width & Full-Height Framed Stage (Balanced Spacing + Gentle Animation) */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-2.5 w-full min-h-0">
          <div className="relative w-full flex-1 flex flex-col justify-between rounded-2xl px-4 py-4 sm:px-8 sm:py-5 bg-gradient-to-b from-slate-50 via-white to-blue-50/40 border border-slate-200/90 overflow-hidden mb-2.5">
            {/* Top Right-to-Left Light Beam Highlight Sweep */}
            <div className="absolute top-0 left-0 right-0 h-[3px] overflow-hidden pointer-events-none">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-blue-600 to-transparent animate-gpu-sweep-rtl" />
            </div>

            {/* Subtle Top Portal Notice Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-600">
              <span className="text-blue-700 font-bold">
                জরুরি অফিসিয়াল নোটিশ
              </span>
              <span>
                {isPart2
                  ? 'প্রথম পর্ব বিরতি · দ্বিতীয় পর্ব শুরু হতে বাকি'
                  : 'দ্বিতীয় পর্ব বিরতি · তৃতীয় পর্ব শুরু হতে বাকি'}
              </span>
            </div>

            {/* Center Focal Bengali Announcement */}
            <div className="my-auto py-2 sm:py-3 w-full max-w-[96%] mx-auto">
              <div className="space-y-1.5 sm:space-y-2 mb-3 w-full">
                <h1 className="text-3xl sm:text-5xl md:text-[3.55rem] lg:text-[4.15rem] xl:text-[4.35rem] font-bold text-slate-950 bengali-heading leading-[1.24]">
                  {state.bengaliHeadline ||
                    (isPart2
                      ? 'অনুগ্রহ করে কেউ মিটিং থেকে বের হবেন না।'
                      : 'তৃতীয় পর্ব বিরতি। অনুগ্রহ করে কেউ মিটিং থেকে বের হবে না।')}
                </h1>

                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[2.35rem] font-bold tracking-tight text-blue-700 bengali-heading leading-[1.28]">
                  {isPart2
                    ? 'খুব শীঘ্রই মিটিংয়ের দ্বিতীয় পর্ব শুরু হবে।'
                    : 'খুব শীঘ্রই মিটিংয়ের তৃতীয় পর্ব শুরু হবে।'}
                </h2>
              </div>

              {/* Animated Light-Sweep Center Divider */}
              <div className="relative w-64 sm:w-96 h-[2.5px] mx-auto bg-slate-200/90 rounded-full overflow-hidden mb-3">
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-blue-600 to-emerald-500 animate-gpu-sweep-rtl" />
              </div>

              <p className="text-sm sm:text-base md:text-lg text-slate-600 font-semibold bengali-body leading-[1.6] max-w-4xl mx-auto">
                {state.bengaliBody ||
                  'দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন। অধিবেশন শুরু হলে পরবর্তী দিকনির্দেশনা ও কাজ বিস্তারিত বুঝিয়ে দেওয়া হবে।'}
              </p>
            </div>

            {/* Gentle GPU-Composited Geometric Standby Focus Corridor */}
            <div className="pt-1">
              <SeminarStageGraphic isDeep={false} variant="standby" />
            </div>
          </div>

          {/* Full-Width Countdown & Session Status Strip */}
          <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
              <Clock className="w-4 h-4 text-blue-700 shrink-0" />
              <span>{isPart2 ? 'দ্বিতীয় পর্ব শুরু হতে বাকি' : 'তৃতীয় পর্ব শুরু হতে বাকি'}</span>
              <span className="text-slate-300 hidden md:inline" aria-hidden="true">·</span>
              <span className="text-slate-600 font-medium hidden md:inline">১ মিনিট কাউন্টডাউন</span>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-2xl sm:text-3xl font-mono font-bold tabular-nums text-slate-950">
                {formatCountdown(remainingSeconds)}
              </div>

              <div className="flex-1 sm:w-36 md:w-44">
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="w-full h-full bg-gradient-to-r from-blue-700 to-emerald-600 origin-left transition-transform duration-1000 ease-linear"
                    style={{ transform: `scaleX(${progressRatio})` }}
                  />
                </div>
                <div className="text-[10px] font-bold text-blue-700 mt-1 text-right">
                  {remainingSeconds <= 0 ? 'সময় সমাপ্ত' : 'চলমান'}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => addCountdownMinutes(1)}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-white hover:bg-blue-50 border border-slate-200 text-blue-800 text-[11px] font-bold transition-colors cursor-pointer"
                  title="১ মিনিট যোগ করুন"
                >
                  <Plus className="w-3 h-3" />
                  <span>১ মি.</span>
                </button>
                <button
                  onClick={resetTo1Minute}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
                  title="১ মিনিটে রিসেট করুন"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>রিসেট</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Sliding 12-Photo Unity Earning Showcase Strip */}
        <footer className="relative z-10 w-full pt-2 border-t border-slate-200 shrink-0">
          <MeetingShowcaseStrip isDark={false} />
        </footer>
      </div>
    );
  };

  /* -------------------------------------------------------------------------
   * 3. CONCLUDED SLIDE (ZERO EMPTY GAPS + EXECUTIVE SPOTLIGHT + 12 REAL PHOTOS)
   * ------------------------------------------------------------------------- */
  const renderEndedSlide = () => (
    <div className="relative z-10 w-full h-full flex flex-col justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 bg-white border border-emerald-200 rounded-xl sm:rounded-2xl overflow-hidden text-slate-900 animate-fadeIn">
      <PerimeterLightFrame variant="emerald" />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-emerald-200/80 shrink-0">
        <div className="text-xs sm:text-sm font-bold tracking-[0.16em] text-emerald-800 uppercase whitespace-nowrap">
          Unity Earning <span className="mx-1.5 text-emerald-300">·</span> E-learning Platform
        </div>

        <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-emerald-800 whitespace-nowrap">
          <span>অধিবেশন সমাপ্ত</span>
          <span className="text-emerald-300" aria-hidden="true">·</span>
          <LiveClock />
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-2.5 w-full min-h-0">
        <div className="relative w-full flex-1 flex flex-col items-center justify-center rounded-2xl px-4 py-4 sm:px-8 sm:py-5 bg-gradient-to-b from-emerald-50/70 via-white to-emerald-50/30 border border-emerald-200 overflow-hidden mb-2.5">
          <div className="absolute top-0 left-0 right-0 h-[3px] overflow-hidden pointer-events-none">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-emerald-600 to-transparent animate-gpu-sweep-rtl" />
          </div>

          <p className="text-xs sm:text-sm font-bold tracking-wide text-emerald-700 mb-2">
            অফিসিয়াল সমাপনী ঘোষণা <span className="mx-2 text-emerald-300" aria-hidden="true">·</span> সফল সমাপ্তি
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-[3.4rem] lg:text-[3.85rem] font-bold text-slate-950 bengali-heading leading-[1.26] mb-3 max-w-[96%]">
            {state.bengaliHeadline || 'আজকের অফিসিয়াল কাউন্সেলিং মিটিং সফলভাবে সমাপ্ত হয়েছে!'}
          </h1>

          <div className="w-56 sm:w-80 h-[2px] bg-gradient-to-r from-transparent via-emerald-600/80 to-transparent rounded-full mb-3.5" />

          <p className="text-sm sm:text-lg md:text-xl text-slate-700 font-semibold bengali-body leading-[1.6] max-w-4xl mx-auto">
            {state.bengaliBody ||
              'উপস্থিত থাকার জন্য সকল সম্মানিত সদস্য ও লিডারদের আন্তরিক ধন্যবাদ। পরবর্তী সেশনের আপডেট পেতে আপনার রেফারেন্স লিডারের সাথে যোগাযোগ করুন।'}
          </p>
        </div>

        <div className="w-full bg-emerald-50/60 border border-emerald-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-emerald-800 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>সকল আলোচ্যসূচি সম্পন্ন</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>পরবর্তী ধাপের জন্য আপনার রেফারেন্স লিডারের সাথে যোগাযোগ করুন</span>
          </span>
        </div>
      </main>

      {/* Bottom Sliding 12-Photo Unity Earning Showcase Strip */}
      <footer className="relative z-10 w-full pt-2 border-t border-emerald-200/80 shrink-0">
        <MeetingShowcaseStrip isDark={false} />
      </footer>
    </div>
  );

  const isDark = currentMode === 'started' && liveStudioTheme === 'deep';

  return (
    <div className="relative h-screen min-h-[100dvh] w-full flex flex-col justify-center items-center p-1 sm:p-2 overflow-hidden">
      {/* Top-Right Subtle Settings Trigger */}
      <div
        className={`fixed top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-50 transition-opacity duration-200 ${
          isTopControlsVisible
            ? 'opacity-75'
            : 'opacity-0 hover:opacity-75 focus-within:opacity-75 active:opacity-100'
        }`}
      >
        <button
          onClick={() => {
            revealTopControls();
            onOpenSettings();
          }}
          title="সেটিংস (Settings)"
          className={`p-2 bg-transparent border-0 outline-none cursor-pointer flex items-center justify-center ${
            isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Top-Left Subtle Mode Switcher Icons */}
      <div
        className={`fixed top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-50 flex items-center gap-1.5 bg-transparent border-0 outline-none p-1 transition-opacity duration-200 ${
          isTopControlsVisible
            ? 'opacity-75'
            : 'opacity-0 hover:opacity-75 focus-within:opacity-75 active:opacity-100'
        }`}
      >
        <button
          onClick={() => {
            revealTopControls();
            handleModeSwitch('started');
          }}
          title="লাইভ সেশন"
          className={`p-1.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            currentMode === 'started'
              ? isDark
                ? 'text-sky-400'
                : 'text-blue-700'
              : isDark
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          <PlayCircle className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            revealTopControls();
            handleModeSwitch('break', 'part2');
          }}
          title="২য় পর্ব বিরতি"
          className={`p-1.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            currentMode === 'break' && currentPart === 'part2'
              ? isDark
                ? 'text-sky-400'
                : 'text-blue-700'
              : isDark
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          <Clock className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            revealTopControls();
            handleModeSwitch('break', 'part3');
          }}
          title="৩য় পর্ব বিরতি"
          className={`p-1.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            currentMode === 'break' && currentPart === 'part3'
              ? isDark
                ? 'text-sky-400'
                : 'text-blue-700'
              : isDark
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          <Layers className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            revealTopControls();
            handleModeSwitch('ended');
          }}
          title="সমাপ্তি"
          className={`p-1.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            currentMode === 'ended'
              ? 'text-emerald-600'
              : isDark
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
        </button>

        {/* Celebration confetti / fireworks trigger (SILENT, NO AUDIO) */}
        <button
          onClick={() => {
            revealTopControls();
            triggerConfettiParty();
          }}
          title="সেলিব্রেশন কনফেটি (নিঃশব্দ)"
          className={`p-1.5 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            isDark
              ? 'text-amber-300 hover:text-white'
              : 'text-amber-500 hover:text-amber-600'
          }`}
        >
          <Sparkles className="w-4 h-4" />
        </button>
      </div>

      {/* Main Full-Screen Presentation Viewport */}
      {currentMode === 'break'
        ? renderBreakSlide()
        : currentMode === 'ended'
          ? renderEndedSlide()
          : renderLiveSlide()}

      {/* Bottom-Left Subtle Fullscreen Toggle */}
      <div
        className={`fixed bottom-2.5 left-2.5 z-40 transition-opacity duration-200 ${
          isTopControlsVisible
            ? 'opacity-75'
            : 'opacity-0 hover:opacity-75 focus-within:opacity-75 active:opacity-100'
        }`}
      >
        <button
          onClick={() => {
            revealTopControls();
            toggleFullscreen();
          }}
          title="ফুল-স্ক্রিন মোড"
          className={`p-1 bg-transparent border-0 outline-none cursor-pointer transition-colors ${
            isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-950'
          }`}
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
