import React, { useState, useEffect } from 'react';
import { MeetingState } from '../types';
import { X, Palette, Clock, Type, Monitor, RotateCcw, Volume2, VolumeX, Check } from 'lucide-react';
import { setSoundGloballyEnabled, isSoundGloballyEnabled } from '../lib/soundGenerator';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  state: MeetingState;
  onChange: (newState: MeetingState) => void;
  onResetToDefault: () => void;
}

export const ControlPanelModal: React.FC<Props> = ({
  isOpen,
  onClose,
  state,
  onChange,
  onResetToDefault,
}) => {
  const [localState, setLocalState] = useState<MeetingState>(state);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLocalState(state);
      setSavedSuccess(false);
    }
  }, [isOpen, state]);

  if (!isOpen) return null;

  const handleSave = () => {
    onChange(localState);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 500);
  };

  const isSoundActive =
    localState.soundEnabled !== undefined ? localState.soundEnabled : isSoundGloballyEnabled();

  const handleSoundToggle = (enable: boolean) => {
    setSoundGloballyEnabled(enable);
    setLocalState({ ...localState, soundEnabled: enable });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-lg border border-slate-700 bg-slate-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title="বন্ধ করুন"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">
              মিটিং স্ক্রিন কন্ট্রোল প্যানেল ও সেটিংস
            </h2>
            <p className="text-xs text-slate-400">
              সকল বাংলা লেখা, মোড ও সাউন্ড কাস্টমাইজ করুন এবং নিচে 'সংরক্ষণ করুন' চাপুন
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Sound Setting */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 ${
                  isSoundActive ? 'text-sky-400' : 'text-rose-400'
                }`}
              >
                {isSoundActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                  <span>সাউন্ড ও নোটিফিকেশন আওয়াজ</span>
                  <span className="text-xs font-medium text-slate-400">
                    · {isSoundActive ? 'সক্রিয়' : 'বন্ধ'}
                  </span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  অ্যাপের সকল নোটিফিকেশন ও সুইচিং সাউন্ড নিয়ন্ত্রণ করুন।
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-800 rounded-lg border border-slate-700 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => handleSoundToggle(true)}
                className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  isSoundActive
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                সাউন্ড চালু
              </button>
              <button
                onClick={() => handleSoundToggle(false)}
                className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  !isSoundActive
                    ? 'bg-rose-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                সম্পূর্ণ বন্ধ
              </button>
            </div>
          </div>

          {/* Meeting Mode Switcher */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
            <label className="block text-xs font-semibold text-slate-300 mb-3">
              মিটিং মোড নির্বাচন করুন
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'started',
                  title: 'লাইভ সেশন',
                  desc: 'দ্বিতীয় পর্ব সরাসরি সম্প্রচার মোড',
                  theme: 'cyber-cyan',
                  headline: 'আমাদের কাউন্সেলিং সেমিনার মিটিংয়ের দ্বিতীয় পর্ব শুরু হয়েছে।',
                  body: 'সবাই মনোযোগ সহকারে কাউন্সেলিং মিটিংটি কন্টিনিউ করুন। মিটিং শেষ হলে সম্পূর্ণ কাজ বিস্তারিত বুঝিয়ে দেওয়া হবে।',
                  badge: 'সরাসরি সম্প্রচার · দ্বিতীয় পর্ব',
                },
                {
                  id: 'break',
                  title: 'পর্ব বিরতি',
                  desc: 'সাদা অফিসিয়াল স্ক্রিন ও কাউন্টডাউন',
                  theme: 'monochrome-clean',
                  headline: 'অনুগ্রহ করে কেউ মিটিং থেকে বের হবেন না।',
                  body: 'খুব শীঘ্রই মিটিংয়ের দ্বিতীয় পর্ব শুরু হবে। দয়া করে সবাই ধৈর্য ধরে মিটিংয়ে যুক্ত থাকুন।',
                  badge: 'দ্বিতীয় পর্ব শুরু হতে বাকি · বিরতি চলছে',
                },
                {
                  id: 'ended',
                  title: 'সফল সমাপ্তি',
                  desc: 'সমাপনী বার্তা ও পরবর্তী নির্দেশনা',
                  theme: 'royal-emerald',
                  headline: 'আজকের অফিসিয়াল কাউন্সেলিং মিটিং সফলভাবে সমাপ্ত হয়েছে!',
                  body: 'উপস্থিত থাকার জন্য সকল সম্মানিত সদস্য ও লিডারদের আন্তরিক ধন্যবাদ। পরবর্তী সেশনের আপডেট পেতে আপনার রেফারেন্স লিডারের সাথে যোগাযোগ করুন।',
                  badge: 'অধিবেশন সমাপ্ত · সফল সমাপ্তি',
                },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    setLocalState({
                      ...localState,
                      mode: m.id as MeetingState['mode'],
                      theme: m.theme as MeetingState['theme'],
                      statusBadge: m.badge,
                      bengaliHeadline: m.headline,
                      bengaliBody: m.body,
                    })
                  }
                  className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                    (localState.mode || 'break') === m.id
                      ? 'bg-slate-800 border-sky-500/60 text-white'
                      : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold mb-1">{m.title}</div>
                  <div className="text-[11px] text-slate-400 leading-snug">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Switcher */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-3">
              <Palette className="w-3.5 h-3.5 text-sky-400" />
              <span>কালার প্যালেট</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'monochrome-clean', name: 'White & Slate', color: 'bg-slate-100' },
                { id: 'cyber-cyan', name: 'Midnight Navy', color: 'bg-sky-500' },
                { id: 'royal-emerald', name: 'Forest Emerald', color: 'bg-emerald-600' },
                { id: 'cobalt-sapphire', name: 'Royal Blue', color: 'bg-blue-700' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() =>
                    setLocalState({ ...localState, theme: t.id as MeetingState['theme'] })
                  }
                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-colors cursor-pointer ${
                    localState.theme === t.id
                      ? 'bg-slate-800 border-sky-500/60 text-white'
                      : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full ${t.color}`} />
                  <span className="text-xs font-medium">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Countdown Settings */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>কাউন্টডাউন টাইমার সময়</span>
              </div>
              <button
                onClick={() =>
                  setLocalState({
                    ...localState,
                    isCountdownActive: !localState.isCountdownActive,
                  })
                }
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  localState.isCountdownActive
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {localState.isCountdownActive ? 'টাইমার চালু' : 'টাইমার বন্ধ'}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[60, 120, 300, 600].map((sec) => (
                <button
                  key={sec}
                  onClick={() =>
                    setLocalState({
                      ...localState,
                      countdownSeconds: sec,
                      isCountdownActive: true,
                    })
                  }
                  className={`py-2 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                    localState.countdownSeconds === sec && localState.isCountdownActive
                      ? 'bg-slate-800 border-sky-500/60 text-sky-300 font-bold'
                      : 'bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {sec === 60 ? '১ মিনিট' : `${sec / 60} মিনিট`}
                </button>
              ))}
            </div>
          </div>

          {/* Bengali Text Editing Section */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
              <Type className="w-3.5 h-3.5" />
              <span>বাংলা লেখা এডিট করুন (সব স্ক্রিনে আপডেট হবে)</span>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 mb-1 block">মিটিং বা কোম্পানির টাইটেল</span>
              <input
                type="text"
                value={localState.title}
                onChange={(e) => setLocalState({ ...localState, title: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div>
              <span className="text-[11px] text-slate-400 mb-1 block">স্ট্যাটাস টেক্সট</span>
              <input
                type="text"
                value={localState.statusBadge}
                onChange={(e) => setLocalState({ ...localState, statusBadge: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div>
              <span className="text-[11px] text-slate-400 mb-1 block">বাংলা প্রধান বার্তা (হেডলাইন)</span>
              <input
                type="text"
                value={localState.bengaliHeadline}
                onChange={(e) => setLocalState({ ...localState, bengaliHeadline: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>

            <div>
              <span className="text-[11px] text-slate-400 mb-1 block">বাংলা বিস্তারিত বার্তা / নির্দেশিকা</span>
              <textarea
                rows={3}
                value={localState.bengaliBody}
                onChange={(e) => setLocalState({ ...localState, bengaliBody: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={onResetToDefault}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ডিফল্ট রিস্টোর</span>
            </button>

            <div className="w-full sm:w-auto flex items-center gap-2.5">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-initial px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                বাতিল
              </button>

              <button
                onClick={handleSave}
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  savedSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{savedSuccess ? 'সংরক্ষণ সম্পন্ন!' : 'সংরক্ষণ করুন'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
