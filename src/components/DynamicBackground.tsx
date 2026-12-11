import React from 'react';
import { ThemeType, MeetingMode } from '../types';

interface Props {
  theme: ThemeType;
  mode?: MeetingMode;
  isPlayingAudio?: boolean;
}

export const DynamicBackground: React.FC<Props> = ({ mode = 'break' }) => {
  const isLive = mode === 'started';
  const isEnded = mode === 'ended';

  const bgClass = isLive
    ? 'bg-[#090D16]'
    : isEnded
      ? 'bg-[#F4F7F5]'
      : 'bg-[#F4F6F9]';

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-0 transition-colors duration-200 ${bgClass}`}
    />
  );
};
