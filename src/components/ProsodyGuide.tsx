import React, { useMemo } from 'react';
import { LanguageMode } from '../types/curriculum';
import { analyzeProsody } from '../utils/prosody';

interface ProsodyGuideProps {
  text: string;
  languageMode: LanguageMode;
  compact?: boolean;
}

/**
 * Displays sentence stress (bold emerald content words), connected-speech
 * linking cues (C‿V), and clear intonation badges (↗ / ↘) so learners speak naturally.
 */
export const ProsodyGuide: React.FC<ProsodyGuideProps> = ({
  text,
  languageMode,
  compact = false,
}) => {
  const prosody = useMemo(() => analyzeProsody(text), [text]);
  const toneShort =
    prosody.intonation.arrow === '↗'
      ? languageMode === 'en'
        ? '↗ Rise'
        : '↗ Lên giọng'
      : languageMode === 'en'
        ? '↘ Fall'
        : '↘ Hạ giọng';

  if (compact) {
    return (
      <div className="mt-2 pt-2 border-t border-slate-100/80 space-y-1.5 text-xs">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 leading-relaxed">
          <span className="text-slate-500 font-medium">
            {languageMode === 'en' ? 'Stress:' : 'Nhấn:'}
          </span>
          <span>
            {prosody.tokens.map((tok, i) => (
              <React.Fragment key={i}>
                {i > 0 && ' '}
                <span
                  className={
                    tok.stressed
                      ? 'font-bold text-[#047857]'
                      : 'text-slate-500'
                  }
                >
                  {tok.text}
                </span>
              </React.Fragment>
            ))}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold text-xs">
            {toneShort}
          </span>
          {prosody.links.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
              <span className="text-slate-500">
                {languageMode === 'en' ? 'Link:' : 'Nối:'}
              </span>
              <span>{prosody.links[0].replace(/‿/g, ' ‿ ')}</span>
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/90 border border-slate-200/80 rounded-lg px-4 py-3 space-y-2 text-xs sm:text-sm">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide shrink-0">
          {languageMode === 'en' ? 'Rhythm & Stress' : 'Nhấn nhịp câu'}:
        </span>
        <span className="text-sm sm:text-[15px] leading-relaxed">
          {prosody.tokens.map((tok, i) => (
            <React.Fragment key={i}>
              {i > 0 && ' '}
              <span
                className={
                  tok.stressed
                    ? 'font-bold text-[#047857] underline decoration-[#A7F3D0] decoration-2 underline-offset-4'
                    : 'text-slate-500'
                }
              >
                {tok.text}
              </span>
            </React.Fragment>
          ))}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold">
          <span className="text-sm leading-none">{prosody.intonation.arrow}</span>
          <span>{languageMode === 'en' ? prosody.intonation.en : prosody.intonation.vi}</span>
        </span>

        {prosody.links.length > 0 && (
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-500">
              {languageMode === 'en' ? 'Linking:' : 'Nối âm:'}
            </span>
            {prosody.links.map((link) => (
              <span
                key={link}
                className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-xs font-medium text-slate-700"
              >
                {link.replace(/‿/g, ' ‿ ')}
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
};
