import React, { useEffect, useState } from 'react';
import { LanguageMode, LessonDay } from '../types/curriculum';
import { LESSON_PHOTO_URLS } from '../data/lessonPhotos';

interface LessonIllustrationProps {
  lesson: LessonDay;
  languageMode: LanguageMode;
}

interface ThemeMeta {
  bg: string;
  accent: string;
  soft: string;
  key:
    | 'hello'
    | 'routine'
    | 'food'
    | 'shopping'
    | 'directions'
    | 'past'
    | 'office'
    | 'phone'
    | 'meeting'
    | 'fix'
    | 'milestone'
    | 'family'
    | 'home'
    | 'skills'
    | 'hobbies'
    | 'live'
    | 'weather';
}

export function getWeekTheme(weekNumber: number): ThemeMeta {
  switch (weekNumber) {
    case 1:
      return { bg: '#ECFDF5', accent: '#10A37F', soft: '#A7F3D0', key: 'hello' };
    case 2:
    case 14:
    case 15:
    case 27:
      return { bg: '#EFF6FF', accent: '#2563EB', soft: '#BFDBFE', key: 'routine' };
    case 3:
    case 16:
      return { bg: '#FFFBEB', accent: '#D97706', soft: '#FDE68A', key: 'food' };
    case 4:
    case 17:
      return { bg: '#FDF2F8', accent: '#DB2777', soft: '#FBCFE8', key: 'shopping' };
    case 5:
    case 20:
    case 29:
      return { bg: '#F0FDF4', accent: '#15803D', soft: '#BBF7D0', key: 'directions' };
    case 6:
    case 26:
      return { bg: '#F5F3FF', accent: '#7C3AED', soft: '#DDD6FE', key: 'past' };
    case 7:
    case 8:
    case 33:
      return { bg: '#F0F9FF', accent: '#0284C7', soft: '#BAE6FD', key: 'office' };
    case 9:
    case 34:
      return { bg: '#ECFDF5', accent: '#059669', soft: '#A7F3D0', key: 'phone' };
    case 10:
      return { bg: '#EEF2FF', accent: '#4F46E5', soft: '#C7D2FE', key: 'meeting' };
    case 11:
      return { bg: '#FEF2F2', accent: '#DC2626', soft: '#FECACA', key: 'fix' };
    case 12:
    case 19:
    case 25:
    case 30:
    case 31:
    case 36:
      return { bg: '#FFFBEB', accent: '#B45309', soft: '#FDE68A', key: 'milestone' };
    case 13:
      return { bg: '#FFF1F2', accent: '#E11D48', soft: '#FECDD3', key: 'family' };
    case 18:
    case 32:
      return { bg: '#F0FDFA', accent: '#0D9488', soft: '#99F6E4', key: 'home' };
    case 21:
    case 35:
      return { bg: '#EFF6FF', accent: '#1D4ED8', soft: '#BFDBFE', key: 'skills' };
    case 22:
    case 28:
      return { bg: '#FAF5FF', accent: '#9333EA', soft: '#E9D5FF', key: 'hobbies' };
    case 23:
    case 67:
    case 83:
      return { bg: '#ECFEFF', accent: '#0891B2', soft: '#A5F3FC', key: 'live' };
    case 37:
    case 38:
    case 71:
    case 77:
    case 81:
      return { bg: '#EFF6FF', accent: '#2563EB', soft: '#BFDBFE', key: 'routine' };
    case 39:
    case 62:
      return { bg: '#FDF2F8', accent: '#DB2777', soft: '#FBCFE8', key: 'shopping' };
    case 40:
      return { bg: '#FFFBEB', accent: '#D97706', soft: '#FDE68A', key: 'food' };
    case 41:
    case 54:
    case 55:
    case 63:
      return { bg: '#F0FDF4', accent: '#15803D', soft: '#BBF7D0', key: 'directions' };
    case 42:
    case 74:
      return { bg: '#F0FDFA', accent: '#0D9488', soft: '#99F6E4', key: 'home' };
    case 43:
    case 44:
    case 45:
    case 84:
      return { bg: '#FFF1F2', accent: '#E11D48', soft: '#FECDD3', key: 'family' };
    case 46:
    case 56:
    case 66:
    case 76:
    case 85:
    case 86:
      return { bg: '#FFFBEB', accent: '#B45309', soft: '#FDE68A', key: 'milestone' };
    case 47:
    case 48:
    case 49:
    case 50:
    case 51:
    case 52:
      return { bg: '#F5F3FF', accent: '#7C3AED', soft: '#DDD6FE', key: 'past' };
    case 53:
    case 61:
    case 72:
      return { bg: '#FEF2F2', accent: '#DC2626', soft: '#FECACA', key: 'fix' };
    case 57:
    case 58:
    case 59:
    case 65:
    case 79:
      return { bg: '#F0F9FF', accent: '#0284C7', soft: '#BAE6FD', key: 'office' };
    case 60:
    case 68:
    case 80:
    case 82:
      return { bg: '#EEF2FF', accent: '#4F46E5', soft: '#C7D2FE', key: 'meeting' };
    case 64:
      return { bg: '#ECFDF5', accent: '#059669', soft: '#A7F3D0', key: 'phone' };
    case 69:
    case 70:
    case 78:
      return { bg: '#EFF6FF', accent: '#1D4ED8', soft: '#BFDBFE', key: 'skills' };
    case 75:
      return { bg: '#FAF5FF', accent: '#9333EA', soft: '#E9D5FF', key: 'hobbies' };
    case 24:
    case 73:
      return { bg: '#F0F9FF', accent: '#0369A1', soft: '#BAE6FD', key: 'weather' };
    default: {
      if (weekNumber >= 87) {
        if (weekNumber % 10 === 6) {
          return { bg: '#FFFBEB', accent: '#B45309', soft: '#FDE68A', key: 'milestone' };
        }
        const b1Themes: ThemeMeta[] = [
          { bg: '#EFF6FF', accent: '#2563EB', soft: '#BFDBFE', key: 'routine' },
          { bg: '#F0F9FF', accent: '#0284C7', soft: '#BAE6FD', key: 'office' },
          { bg: '#EEF2FF', accent: '#4F46E5', soft: '#C7D2FE', key: 'meeting' },
          { bg: '#F5F3FF', accent: '#7C3AED', soft: '#DDD6FE', key: 'past' },
          { bg: '#F0FDF4', accent: '#15803D', soft: '#BBF7D0', key: 'directions' },
          { bg: '#ECFEFF', accent: '#0891B2', soft: '#A5F3FC', key: 'live' },
          { bg: '#FAF5FF', accent: '#9333EA', soft: '#E9D5FF', key: 'hobbies' },
          { bg: '#FFF1F2', accent: '#E11D48', soft: '#FECDD3', key: 'family' },
          { bg: '#F0FDFA', accent: '#0D9488', soft: '#99F6E4', key: 'home' },
          { bg: '#EFF6FF', accent: '#1D4ED8', soft: '#BFDBFE', key: 'skills' },
        ];
        return b1Themes[weekNumber % b1Themes.length];
      }
      return { bg: '#F0F9FF', accent: '#0369A1', soft: '#BAE6FD', key: 'weather' };
    }
  }
}

function getDayActivityLabel(dayNumber: number, lang: LanguageMode): { vi: string; en: string } {
  if (dayNumber === 5) return { vi: 'Tổng hợp & Kể liền mạch', en: 'Review & Connected Speech' };
  if (dayNumber === 6) return { vi: 'Phản xạ nhanh & Phát âm', en: 'Speed Drill & Pronunciation' };
  if (dayNumber === 7) return { vi: 'Thực hành nhập vai hội thoại', en: 'Live Role-Play Dialogue' };
  return { vi: `Từ vựng & Mẫu câu · Ngày ${dayNumber}`, en: `Core Vocab & Patterns · Day ${dayNumber}` };
}

const ThemeArtwork: React.FC<{ theme: ThemeMeta; dayNumber: number }> = ({ theme, dayNumber }) => {
  const { accent, soft, key } = theme;
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-36 sm:w-44 h-24 sm:h-28 shrink-0 select-none"
      aria-hidden="true"
    >
      {/* Subtle backdrop blobs */}
      <circle cx="90" cy="60" r="50" fill={soft} opacity="0.55" />
      <circle cx="145" cy="28" r="16" fill={soft} opacity="0.45" />
      <circle cx="34" cy="92" r="12" fill={soft} opacity="0.45" />

      {/* Topic-specific centerpiece */}
      {key === 'hello' && (
        <g>
          <rect x="34" y="28" width="76" height="44" rx="12" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M52 72 L46 84 L66 72" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
          <text x="72" y="55" textAnchor="middle" fill={accent} fontSize="16" fontWeight="700" fontFamily="sans-serif">
            Hello!
          </text>
          <rect x="92" y="56" width="58" height="34" rx="10" fill={accent} />
          <text x="121" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="sans-serif">
            I&apos;m…
          </text>
        </g>
      )}

      {key === 'routine' && (
        <g>
          <circle cx="90" cy="60" r="34" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="90" cy="60" r="3.5" fill={accent} />
          <path d="M90 60 L90 38 M90 60 L108 68" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="136" cy="30" r="10" fill="#FBBF24" />
          <path d="M36 42 Q44 34 52 42" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      )}

      {key === 'food' && (
        <g>
          <path d="M56 52 H116 V76 A26 26 0 0 1 56 76 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M116 58 H126 A8 8 0 0 1 126 74 H116" fill="none" stroke={accent} strokeWidth="2.5" />
          <path d="M74 34 Q78 42 74 46 M90 30 Q94 38 90 44 M104 34 Q108 42 104 46" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          <line x1="48" y1="98" x2="124" y2="98" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {key === 'shopping' && (
        <g>
          <rect x="56" y="42" width="68" height="54" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M74 42 V34 A16 16 0 0 1 106 34 V42" fill="none" stroke={accent} strokeWidth="2.5" />
          <circle cx="90" cy="69" r="13" fill={soft} />
          <text x="90" y="74" textAnchor="middle" fill={accent} fontSize="15" fontWeight="700" fontFamily="sans-serif">
            $
          </text>
        </g>
      )}

      {key === 'directions' && (
        <g>
          <line x1="90" y1="24" x2="90" y2="100" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M54 36 H112 L124 46 L112 56 H54 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M126 64 H68 L56 74 L68 84 H126 Z" fill={accent} />
        </g>
      )}

      {key === 'past' && (
        <g>
          <rect x="48" y="28" width="84" height="66" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <rect x="48" y="28" width="84" height="18" rx="10" fill={accent} />
          <circle cx="70" cy="64" r="6" fill={soft} />
          <rect x="84" y="58" width="34" height="5" rx="2.5" fill={soft} />
          <rect x="84" y="70" width="24" height="5" rx="2.5" fill={soft} />
        </g>
      )}

      {(key === 'office' || key === 'skills') && (
        <g>
          <rect x="44" y="32" width="92" height="56" rx="8" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <line x1="36" y1="92" x2="144" y2="92" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M62 56 L72 66 L90 46" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="98" y="50" width="26" height="5" rx="2.5" fill={soft} />
          <rect x="98" y="62" width="20" height="5" rx="2.5" fill={soft} />
        </g>
      )}

      {key === 'phone' && (
        <g>
          <rect x="64" y="24" width="52" height="76" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="90" cy="88" r="3" fill={accent} />
          <path d="M124 44 Q136 60 124 76 M134 36 Q150 60 134 84" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {key === 'meeting' && (
        <g>
          <circle cx="72" cy="54" r="14" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="108" cy="54" r="14" fill={accent} />
          <path d="M48 92 C48 76 96 76 96 92" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M84 92 C84 76 132 76 132 92" fill={soft} stroke={accent} strokeWidth="2.5" />
        </g>
      )}

      {key === 'fix' && (
        <g>
          <circle cx="90" cy="60" r="30" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <path d="M90 42 V64 M90 73 V75" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {key === 'milestone' && (
        <g>
          <path d="M64 34 H116 V56 A26 26 0 0 1 64 56 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <line x1="90" y1="82" x2="90" y2="96" stroke={accent} strokeWidth="3" />
          <rect x="70" y="94" width="40" height="6" rx="3" fill={accent} />
          <polygon points="90,42 94,50 103,51 96,57 98,66 90,61 82,66 84,57 77,51 86,50" fill="#FBBF24" />
        </g>
      )}

      {key === 'family' && (
        <g>
          <rect x="46" y="30" width="88" height="62" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="74" cy="54" r="9" fill={soft} stroke={accent} strokeWidth="2" />
          <circle cx="106" cy="54" r="9" fill={soft} stroke={accent} strokeWidth="2" />
          <path d="M58 82 C58 70 90 70 90 82 M90 82 C90 70 122 70 122 82" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {key === 'home' && (
        <g>
          <path d="M46 58 L90 26 L134 58" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="56" y="56" width="68" height="40" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <rect x="80" y="70" width="20" height="26" rx="2" fill={soft} stroke={accent} strokeWidth="2" />
        </g>
      )}

      {key === 'hobbies' && (
        <g>
          <path d="M54 66 A36 36 0 0 1 126 66" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="46" y="64" width="14" height="24" rx="6" fill={accent} />
          <rect x="120" y="64" width="14" height="24" rx="6" fill={accent} />
          <circle cx="90" cy="64" r="10" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </g>
      )}

      {key === 'live' && (
        <g>
          <rect x="44" y="32" width="92" height="58" rx="10" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <circle cx="58" cy="44" r="4" fill="#EF4444" />
          <polygon points="84,52 84,72 102,62" fill={accent} />
        </g>
      )}

      {key === 'weather' && (
        <g>
          <circle cx="72" cy="48" r="15" fill="#FBBF24" />
          <path d="M68 74 H116 A14 14 0 0 0 112 48 A18 18 0 0 0 76 46 A14 14 0 0 0 68 74 Z" fill="#FFFFFF" stroke={accent} strokeWidth="2.5" />
          <line x1="78" y1="84" x2="74" y2="94" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="94" y1="84" x2="90" y2="94" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="110" y1="84" x2="106" y2="94" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Day-activity corner badge (Drill / Role-play / Review) */}
      {dayNumber === 6 && (
        <g>
          <circle cx="144" cy="92" r="14" fill={accent} />
          <path d="M140 86 L150 92 L140 98 Z" fill="#FFFFFF" />
        </g>
      )}
      {dayNumber === 7 && (
        <g>
          <rect x="122" y="80" width="38" height="22" rx="8" fill={accent} />
          <text x="141" y="95" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            A↔B
          </text>
        </g>
      )}
    </svg>
  );
};

export const LessonIllustration: React.FC<LessonIllustrationProps> = ({
  lesson,
  languageMode,
}) => {
  const theme = getWeekTheme(lesson.weekNumber);
  const localPhoto = `/assets/lessons/${theme.key}.jpg`;
  const primaryPhoto = LESSON_PHOTO_URLS[lesson.id] || localPhoto;

  const [photoSrc, setPhotoSrc] = useState<string>(primaryPhoto);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setPhotoSrc(LESSON_PHOTO_URLS[lesson.id] || localPhoto);
    setImgFailed(false);
  }, [lesson.id, localPhoto]);

  const activity = getDayActivityLabel(lesson.dayNumber, languageMode);
  const previewWords = lesson.vocab.slice(0, 3).map((v) => v.word);

  const handleImgError = () => {
    if (photoSrc !== localPhoto) {
      setPhotoSrc(localPhoto);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <div className="space-y-3">
      {/* Widescreen Editorial Hero Banner (matching the Escapeless banner style) */}
      <div
        className="relative w-full h-48 sm:h-60 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs"
        style={{ backgroundColor: theme.bg }}
      >
        {!imgFailed ? (
          <img
            src={photoSrc}
            alt={languageMode === 'en' ? lesson.title.en : lesson.title.vi}
            onError={handleImgError}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ThemeArtwork theme={theme} dayNumber={lesson.dayNumber} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />

        <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 shadow-xs"
            style={{ color: theme.accent }}
          >
            {languageMode === 'en' ? activity.en : activity.vi}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 text-white space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-white/85">
            {languageMode === 'en'
              ? `WEEK ${lesson.weekNumber} · DAY ${lesson.dayNumber} / 7`
              : `TUẦN ${lesson.weekNumber} · NGÀY ${lesson.dayNumber} / 7`}
          </div>
          <div className="text-lg sm:text-2xl font-bold leading-snug drop-shadow-xs">
            {languageMode === 'en' ? lesson.title.en : lesson.title.vi}
          </div>
          {languageMode === 'bilingual' && (
            <div className="text-xs sm:text-sm text-white/85">{lesson.title.en}</div>
          )}
        </div>
      </div>

      {previewWords.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-medium text-slate-500">
            {languageMode === 'en' ? 'Key words:' : 'Từ khóa:'}
          </span>
          {previewWords.map((word) => (
            <span
              key={word}
              className="px-2.5 py-0.5 text-xs font-medium bg-white text-slate-700 rounded-md border border-slate-200"
            >
              {word}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
