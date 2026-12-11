import React, { useEffect, useRef, useState } from 'react';
import { Download, ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import { LanguageMode, LessonDay } from '../types/curriculum';
import { formatPatternTemplateForDisplay } from '../utils/speechText';

interface StudyCardStudioProps {
  lesson: LessonDay;
  languageMode: LanguageMode;
}

type SlideIndex = 0 | 1 | 2;

const CARD_W = 1080;
const CARD_H = 1350;
const WATERMARK_OPACITY = 0.055;
const FONT_SANS = '"Be Vietnam Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"IBM Plex Mono", ui-monospace, monospace';

function truncateToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let end = text.length;
  while (end > 1 && ctx.measureText(`${text.slice(0, end).trimEnd()}…`).width > maxWidth) {
    end -= 1;
  }
  return `${text.slice(0, end).trimEnd()}…`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 6
): number {
  const words = text.trim().split(/\s+/);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines - 1) {
        const rest = words.slice(i).join(' ');
        ctx.fillText(truncateToWidth(ctx, rest, maxWidth), x, currentY);
        return currentY + lineHeight;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(truncateToWidth(ctx, line, maxWidth), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function renderSlideToCanvas(
  canvas: HTMLCanvasElement,
  lesson: LessonDay,
  slide: SlideIndex
) {
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Base crisp off-white stationery background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle top editorial brand stripe (ESCAPELESS emerald-teal)
  ctx.fillStyle = '#10A37F';
  ctx.fillRect(0, 0, CARD_W, 14);

  // Header metadata row
  const padX = 76;
  const contentW = CARD_W - padX * 2;
  ctx.fillStyle = '#475569';
  ctx.font = `600 25px ${FONT_SANS}`;
  const metaText = `${lesson.level}  ·  Week ${lesson.weekNumber}  ·  Day ${lesson.dayNumber}  ·  Slide ${slide + 1}/3`;
  ctx.fillText(truncateToWidth(ctx, metaText, contentW), padX, 90);

  // Thin divider
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, 116);
  ctx.lineTo(CARD_W - padX, 116);
  ctx.stroke();

  // Slide-specific content
  if (slide === 0) {
    // Slide 1: Title, Goal & Vocabulary
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 46px ${FONT_SANS}`;
    let y = wrapCanvasText(ctx, lesson.title.vi, padX, 186, contentW, 58, 2);

    ctx.fillStyle = '#475569';
    ctx.font = `500 26px ${FONT_SANS}`;
    y = wrapCanvasText(ctx, lesson.title.en, padX, y + 4, contentW, 34, 1);

    // Goal box
    const goalTop = y + 18;
    const goalH = 144;
    drawRoundedRect(ctx, padX, goalTop, contentW, goalH, 18);
    ctx.fillStyle = '#ECFDF5';
    ctx.fill();
    ctx.strokeStyle = '#A7F3D0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#047857';
    ctx.font = `700 21px ${FONT_SANS}`;
    ctx.fillText('Mục tiêu hôm nay · Today’s Goal', padX + 30, goalTop + 42);
    ctx.fillStyle = '#0F172A';
    ctx.font = `500 24px ${FONT_SANS}`;
    wrapCanvasText(ctx, lesson.goal.vi, padX + 30, goalTop + 82, contentW - 60, 34, 2);

    // Core Vocabulary list (up to 4 cards cleanly fitted above footer)
    const vocabStart = goalTop + goalH + 40;
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillText('Từ vựng cốt lõi · Core Vocabulary', padX, vocabStart);

    const displayVocab = lesson.vocab.slice(0, 4);
    const footerLimit = CARD_H - 118;
    const listTop = vocabStart + 22;
    const gap = 16;
    const availableH = footerLimit - listTop - gap * (displayVocab.length - 1);
    const cardH = Math.min(162, Math.max(122, Math.floor(availableH / Math.max(1, displayVocab.length))));
    let cardY = listTop;

    displayVocab.forEach((v) => {
      drawRoundedRect(ctx, padX, cardY, contentW, cardH, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      ctx.stroke();

      const innerW = contentW - 60;
      ctx.fillStyle = '#0F172A';
      ctx.font = `700 30px ${FONT_SANS}`;
      const wordText = truncateToWidth(ctx, v.word, innerW * 0.58);
      ctx.fillText(wordText, padX + 30, cardY + 46);

      const wordWidth = ctx.measureText(wordText).width;
      const ipaMaxW = innerW - wordWidth - 18;
      if (ipaMaxW > 60 && v.ipa) {
        ctx.fillStyle = '#0D8A6B';
        ctx.font = `500 22px ${FONT_MONO}`;
        ctx.fillText(truncateToWidth(ctx, v.ipa, ipaMaxW), padX + 48 + wordWidth, cardY + 46);
      }

      ctx.fillStyle = '#334155';
      ctx.font = `500 23px ${FONT_SANS}`;
      ctx.fillText(truncateToWidth(ctx, v.meaningVi, innerW), padX + 30, cardY + 86);

      if (cardH >= 134 && v.exampleEn) {
        ctx.fillStyle = '#64748B';
        ctx.font = `400 20px ${FONT_SANS}`;
        ctx.fillText(truncateToWidth(ctx, `“${v.exampleEn}”`, innerW), padX + 30, cardY + 122);
      }

      cardY += cardH + gap;
    });
  } else if (slide === 1) {
    // Slide 2: Sentence Patterns & Pronunciation Tip
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 46px ${FONT_SANS}`;
    ctx.fillText('Mẫu câu & Chỉnh phát âm', padX, 192);

    ctx.fillStyle = '#475569';
    ctx.font = `500 25px ${FONT_SANS}`;
    ctx.fillText('Sentence Patterns & Pronunciation Clinic', padX, 238);

    let y = 286;
    const shownPatterns = lesson.patterns.slice(0, 2);
    const boxH = shownPatterns.length === 1 ? 340 : 254;
    shownPatterns.forEach((p, idx) => {
      drawRoundedRect(ctx, padX, y, contentW, boxH, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#0D8A6B';
      ctx.font = `700 21px ${FONT_SANS}`;
      ctx.fillText(`Mẫu câu 0${idx + 1}`, padX + 32, y + 40);

      const distinctTpl = formatPatternTemplateForDisplay(p.template, p.exampleEn);
      let textTop = y + 84;
      if (distinctTpl) {
        ctx.fillStyle = '#64748B';
        ctx.font = `500 19px ${FONT_MONO}`;
        ctx.fillText(truncateToWidth(ctx, `Khung: ${distinctTpl}`, contentW - 64), padX + 32, y + 72);
        textTop = y + 112;
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = `700 26px ${FONT_SANS}`;
      const afterEn = wrapCanvasText(
        ctx,
        p.exampleEn,
        padX + 32,
        textTop,
        contentW - 64,
        35,
        shownPatterns.length === 1 ? 3 : 2
      );

      ctx.fillStyle = '#475569';
      ctx.font = `500 22px ${FONT_SANS}`;
      wrapCanvasText(
        ctx,
        p.exampleVi,
        padX + 32,
        Math.max(afterEn + 8, textTop + 72),
        contentW - 64,
        30,
        shownPatterns.length === 1 ? 3 : 2
      );

      y += boxH + 22;
    });

    // Pronunciation spotlight
    const tip = lesson.pronunciation[0];
    if (tip) {
      const pronY = Math.max(y + 10, shownPatterns.length === 1 ? 660 : 836);
      const pronH = CARD_H - 118 - pronY;
      drawRoundedRect(ctx, padX, pronY, contentW, pronH, 18);
      ctx.fillStyle = '#FFFBEB';
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#B45309';
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.fillText(
        truncateToWidth(ctx, `Lưu ý phát âm · ${tip.target}  ${tip.ipa}`, contentW - 64),
        padX + 32,
        pronY + 48
      );

      ctx.fillStyle = '#0F172A';
      ctx.font = `600 23px ${FONT_SANS}`;
      const ty = wrapCanvasText(
        ctx,
        `Lỗi hay gặp: ${tip.commonMistake.vi}`,
        padX + 32,
        pronY + 96,
        contentW - 64,
        34,
        3
      );

      ctx.fillStyle = '#334155';
      ctx.font = `500 23px ${FONT_SANS}`;
      wrapCanvasText(
        ctx,
        `Cách sửa: ${tip.howToFix.vi}`,
        padX + 32,
        ty + 14,
        contentW - 64,
        34,
        3
      );
    }
  } else {
    // Slide 3: Daily Practice & Next Day Teaser
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 46px ${FONT_SANS}`;
    ctx.fillText('Thực hành hôm nay', padX, 192);

    ctx.fillStyle = '#475569';
    ctx.font = `500 26px ${FONT_SANS}`;
    ctx.fillText(`Mỗi ngày ${lesson.durationMinutes} phút nghe và nói theo`, padX, 240);

    let y = 296;
    lesson.dailyMission.steps.slice(0, 3).forEach((step, idx) => {
      const stepH = 178;
      drawRoundedRect(ctx, padX, y, contentW, stepH, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#0D8A6B';
      ctx.font = `700 24px ${FONT_MONO}`;
      ctx.fillText(`0${idx + 1}.`, padX + 30, y + 52);

      ctx.fillStyle = '#0F172A';
      ctx.font = `600 24px ${FONT_SANS}`;
      wrapCanvasText(ctx, step.vi, padX + 94, y + 52, contentW - 126, 36, 3);

      y += stepH + 22;
    });

    // Voice Prompt highlight
    const promptY = Math.max(y + 10, 904);
    drawRoundedRect(ctx, padX, promptY, contentW, 146, 18);
    ctx.fillStyle = '#ECFDF5';
    ctx.fill();
    ctx.strokeStyle = '#A7F3D0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#047857';
    ctx.font = `700 21px ${FONT_SANS}`;
    ctx.fillText('Câu luyện nói hôm nay', padX + 32, promptY + 40);
    ctx.fillStyle = '#064E3B';
    ctx.font = `600 24px ${FONT_SANS}`;
    wrapCanvasText(
      ctx,
      lesson.dailyMission.voicePromptEn,
      padX + 32,
      promptY + 80,
      contentW - 64,
      34,
      2
    );

    // Save & Next Day teaser
    ctx.fillStyle = '#334155';
    ctx.font = `600 23px ${FONT_SANS}`;
    ctx.fillText('Lưu thẻ này về máy để lúc rảnh mở ra ôn lại nhé.', padX, 1104);
    ctx.fillStyle = '#0D8A6B';
    ctx.font = `500 23px ${FONT_SANS}`;
    wrapCanvasText(ctx, lesson.dailyMission.nextDayTeaser.vi, padX, 1148, contentW, 34, 2);
  }

  // Subtle diagonal two-tone ESCAPELESS watermark layer baked into saved cards
  ctx.save();
  ctx.globalAlpha = WATERMARK_OPACITY;
  ctx.font = `700 32px ${FONT_SANS}`;
  ctx.rotate((-24 * Math.PI) / 180);
  const escapeW = ctx.measureText('ESCAPE').width;
  for (let row = -300; row < 1850; row += 230) {
    for (let col = -400; col < 1450; col += 360) {
      ctx.fillStyle = '#5C6E83';
      ctx.fillText('ESCAPE', col, row);
      ctx.fillStyle = '#10A37F';
      ctx.fillText('LESS', col + escapeW, row);
    }
  }
  ctx.restore();

  // Solid branded footer bar with authentic two-tone ESCAPELESS logo
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, CARD_H - 96, CARD_W, 96);

  ctx.font = `700 32px ${FONT_SANS}`;
  const footerEscapeW = ctx.measureText('ESCAPE').width;
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('ESCAPE', padX, CARD_H - 37);
  ctx.fillStyle = '#34D399';
  ctx.fillText('LESS', padX + footerEscapeW, CARD_H - 37);

  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 24px ${FONT_SANS}`;
  const tagline = 'Tiếng Anh từ con số 0';
  const tagWidth = ctx.measureText(tagline).width;
  ctx.fillText(tagline, CARD_W - padX - tagWidth, CARD_H - 39);
}

export const StudyCardStudio: React.FC<StudyCardStudioProps> = ({ lesson, languageMode }) => {
  const [activeSlide, setActiveSlide] = useState<SlideIndex>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const draw = () => {
      if (!cancelled && canvasRef.current) {
        renderSlideToCanvas(canvasRef.current, lesson, activeSlide);
      }
    };
    draw();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(draw).catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [lesson, activeSlide]);

  const downloadSlide = (slideIdx: SlideIndex) => {
    const offscreen = document.createElement('canvas');
    renderSlideToCanvas(offscreen, lesson, slideIdx);
    const link = document.createElement('a');
    link.download = `Escapeless-W${lesson.weekNumber}-D${lesson.dayNumber}-Card${slideIdx + 1}.png`;
    link.href = offscreen.toDataURL('image/png');
    link.click();
  };

  const downloadAllSlides = () => {
    ([0, 1, 2] as SlideIndex[]).forEach((idx, i) => {
      window.setTimeout(() => downloadSlide(idx), i * 250);
    });
  };

  const slideLabels = [
    { idx: 0 as SlideIndex, vi: 'Thẻ 1 · Mục tiêu & Từ vựng', en: 'Card 1 · Goal & Vocabulary' },
    { idx: 1 as SlideIndex, vi: 'Thẻ 2 · Mẫu câu & Phát âm', en: 'Card 2 · Patterns & Pronunciation' },
    { idx: 2 as SlideIndex, vi: 'Thẻ 3 · Thực hành hôm nay', en: 'Card 3 · Today’s Practice' },
  ];

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {languageMode === 'en'
              ? 'Quick Lesson Summary · Easy to review on your phone'
              : 'Tóm tắt nhanh bài hôm nay · Dễ xem lại trên điện thoại'}
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            {languageMode === 'en' ? 'Lesson Summary Cards' : 'Thẻ tóm tắt bài học'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => downloadSlide(activeSlide)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {languageMode === 'en'
                ? `Save Card ${activeSlide + 1}`
                : `Lưu thẻ ${activeSlide + 1} về máy`}
            </span>
          </button>
          <button
            type="button"
            onClick={downloadAllSlides}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{languageMode === 'en' ? 'Save All 3 Cards' : 'Lưu cả 3 thẻ ôn tập'}</span>
          </button>
        </div>
      </div>

      {/* Two-zone preview + selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col items-center bg-slate-100/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <canvas
            ref={canvasRef}
            className="w-full max-w-[420px] h-auto rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 bg-white"
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveSlide((s) => (s === 0 ? 2 : ((s - 1) as SlideIndex)))}
              aria-label="Previous card"
              className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {languageMode === 'en' ? 'Card' : 'Thẻ'} {activeSlide + 1} / 3
            </span>
            <button
              type="button"
              onClick={() => setActiveSlide((s) => (s === 2 ? 0 : ((s + 1) as SlideIndex)))}
              aria-label="Next card"
              className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {languageMode === 'en' ? 'Pick a card to view' : 'Chọn thẻ bạn muốn xem'}
            </p>
            <div className="space-y-2">
              {slideLabels.map((item) => (
                <button
                  key={item.idx}
                  type="button"
                  onClick={() => setActiveSlide(item.idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                    activeSlide === item.idx
                      ? 'bg-[#ECFDF5] dark:bg-emerald-950/50 border-[#10A37F] text-[#065F46] dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {languageMode === 'en' ? item.en : item.vi}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100">
              <Smartphone className="w-4 h-4 text-[#10A37F] shrink-0" />
              <span>
                {languageMode === 'en' ? 'Quick review tip' : 'Mẹo ôn nhanh trên điện thoại'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {languageMode === 'en'
                ? 'Save these 3 summary cards to your photo library so you can glance through key words and patterns for 2 minutes anytime during your day.'
                : 'Lưu 3 thẻ này vào thư viện ảnh để lúc rảnh, nghỉ trưa hay trước khi ngủ bạn mở ra nhẩm lại 2 phút. Mỗi ngày nhìn lại một chút là nhớ rất lâu nhé.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
