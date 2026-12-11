import React, { useState, useEffect, memo } from 'react';
import imgSeminarStage from '../assets/images/unity_seminar_stage_1796982295208.jpg';
import imgAuditoriumKeynote from '../assets/images/unity_auditorium_keynote_1796982698720.jpg';
import imgCounsellingDesk from '../assets/images/unity_counselling_desk_1796982295268.jpg';
import imgBoardroomSession from '../assets/images/unity_boardroom_session_1796982697413.jpg';
import imgDigitalStudio from '../assets/images/unity_digital_studio_1796982698430.jpg';
import imgMentorshipPanel from '../assets/images/unity_mentorship_panel_1796982698429.jpg';
import imgLeadershipSummit from '../assets/images/unity_leadership_summit_1796982295728.jpg';
import imgAwardCeremony from '../assets/images/unity_award_ceremony_1796982700091.jpg';
import imgTeamBriefing from '../assets/images/unity_team_briefing_1796982296316.jpg';
import imgCollaborativeHub from '../assets/images/unity_collaborative_hub_1796982700024.jpg';
import imgDigitalCampus from '../assets/images/unity_digital_campus_1796982298028.jpg';
import imgElearningHub from '../assets/images/unity_elearning_hub_1796982296907.jpg';

interface ShowcaseCard {
  id: string;
  image: string;
  brand: string;
  titleEn: string;
  subtitleEn: string;
  accent: string;
}

const SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 'c1',
    image: imgAuditoriumKeynote,
    brand: 'UNITY EARNING',
    titleEn: 'Official Seminar Auditorium',
    subtitleEn: 'Second Session Live',
    accent: 'from-blue-600 to-sky-400',
  },
  {
    id: 'c2',
    image: imgBoardroomSession,
    brand: 'UNITY EARNING',
    titleEn: 'Executive Counselling Boardroom',
    subtitleEn: 'Leadership & Strategy',
    accent: 'from-sky-500 to-cyan-400',
  },
  {
    id: 'c3',
    image: imgDigitalStudio,
    brand: 'UNITY EARNING',
    titleEn: 'E-learning Broadcast Studio',
    subtitleEn: 'Live Digital Training',
    accent: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'c4',
    image: imgMentorshipPanel,
    brand: 'UNITY EARNING',
    titleEn: 'Counselling & Mentorship Lounge',
    subtitleEn: 'Member Guidance Desk',
    accent: 'from-amber-400 to-orange-500',
  },
  {
    id: 'c5',
    image: imgSeminarStage,
    brand: 'UNITY EARNING',
    titleEn: 'Main Seminar Conference',
    subtitleEn: 'Official E-learning Track',
    accent: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'c6',
    image: imgAwardCeremony,
    brand: 'UNITY EARNING',
    titleEn: 'Leadership Summit Stage',
    subtitleEn: 'Keynote Counselling',
    accent: 'from-sky-400 to-blue-600',
  },
  {
    id: 'c7',
    image: imgCounsellingDesk,
    brand: 'UNITY EARNING',
    titleEn: 'Executive Advisory Desk',
    subtitleEn: 'Official Planning Session',
    accent: 'from-teal-400 to-emerald-500',
  },
  {
    id: 'c8',
    image: imgCollaborativeHub,
    brand: 'UNITY EARNING',
    titleEn: 'Collaborative Learning Center',
    subtitleEn: 'Interactive Workshop',
    accent: 'from-indigo-500 to-sky-400',
  },
  {
    id: 'c9',
    image: imgLeadershipSummit,
    brand: 'UNITY EARNING',
    titleEn: 'Strategic Leadership Hall',
    subtitleEn: 'Corporate Briefing',
    accent: 'from-amber-500 to-yellow-400',
  },
  {
    id: 'c10',
    image: imgTeamBriefing,
    brand: 'UNITY EARNING',
    titleEn: 'Keynote Speaker Podium',
    subtitleEn: 'Career & Growth Insights',
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'c11',
    image: imgDigitalCampus,
    brand: 'UNITY EARNING',
    titleEn: 'Corporate Training Gallery',
    subtitleEn: 'Verified E-learning Hub',
    accent: 'from-blue-600 to-cyan-400',
  },
  {
    id: 'c12',
    image: imgElearningHub,
    brand: 'UNITY EARNING',
    titleEn: 'Professional Training Studio',
    subtitleEn: 'Unity Earning Official',
    accent: 'from-blue-500 to-emerald-400',
  },
];

// Duplicate leading 4 items for seamless right-to-left loop
const LOOP_CARDS = [...SHOWCASE_CARDS, ...SHOWCASE_CARDS.slice(0, 4)];

interface Props {
  isDark?: boolean;
}

export const MeetingShowcaseStrip: React.FC<Props> = memo(({ isDark = false }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Slide right-to-left by 1 photo every 1.8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((prev) => prev + 1);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeIndex === SHOWCASE_CARDS.length) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setActiveIndex(0);
      }, 650);
      return () => clearTimeout(timeout);
    }
  }, [activeIndex]);

  return (
    <div className="w-full overflow-hidden select-none [--card-step:50%] sm:[--card-step:33.3333%] lg:[--card-step:25%]">
      <div
        className="flex will-change-transform"
        style={{
          transform: `translate3d(calc(-1 * ${activeIndex} * var(--card-step)), 0, 0)`,
          transition: isTransitioning
            ? 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none',
        }}
      >
        {LOOP_CARDS.map((card, idx) => {
          const isFailed = Boolean(failedImages[card.id]);

          return (
            <div
              key={`${card.id}-${idx}`}
              className="w-1/2 sm:w-1/3 lg:w-1/4 shrink-0 px-1.5 sm:px-2"
            >
              <div
                className={`relative h-32 sm:h-36 md:h-40 lg:h-44 rounded-xl overflow-hidden border ${
                  isDark
                    ? 'border-slate-700/80 bg-[#141D30]'
                    : 'border-slate-200 bg-slate-900'
                }`}
              >
                {!isFailed ? (
                  <img
                    src={card.image}
                    alt={`${card.brand} — ${card.titleEn}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                    }
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 flex items-center justify-center">
                    <span className="text-xs font-bold tracking-widest text-sky-300">
                      {card.brand}
                    </span>
                  </div>
                )}

                {/* Subtle bottom gradient scrim with crisp English caption */}
                <div className="absolute inset-0 flex flex-col justify-end p-2.5 sm:p-3.5 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] text-sky-300 uppercase truncate">
                      {card.brand}
                    </span>
                    <span className="text-[10px] font-mono text-slate-300/90 hidden sm:inline truncate">
                      {card.subtitleEn}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm md:text-[15px] font-bold text-white tracking-tight truncate leading-snug mt-0.5">
                    {card.titleEn}
                  </div>
                </div>

                {/* Top accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r ${card.accent}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

MeetingShowcaseStrip.displayName = 'MeetingShowcaseStrip';
