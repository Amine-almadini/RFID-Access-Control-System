import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { SectionId } from '../data/sections';
import { interpolate, useI18n } from '../i18n';
import { firstSlideIndex, slides } from './slides';

interface PresentationDeckProps {
  startSection: SectionId;
  onExit: (sectionId: SectionId) => void;
  onActiveSectionChange?: (sectionId: SectionId) => void;
}

const SCENE_WIDTH = 1280;
const SCENE_HEIGHT = 720;
const CONTROLS_TIMEOUT = 3000;

export function PresentationDeck({
  startSection,
  onExit,
  onActiveSectionChange,
}: PresentationDeckProps) {
  const { t, language, setLanguage } = useI18n();
  const [index, setIndex] = useState(() => firstSlideIndex(startSection));
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const indexRef = useRef(index);
  const stageRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<number | null>(null);
  const pointerInsideRef = useRef(false);
  const focusInsideRef = useRef(false);

  const total = slides.length;
  const slide = slides[index];
  const currentSection = slide.sectionId;

  useEffect(() => {
    indexRef.current = index;
    onActiveSectionChange?.(slides[index].sectionId);
  }, [index, onActiveSectionChange]);

  const goTo = useCallback((target: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, target));

    if (clamped === indexRef.current) {
      return;
    }

    indexRef.current = clamped;
    setIndex(clamped);
  }, []);

  const goNext = useCallback(() => goTo(indexRef.current + 1), [goTo]);
  const goPrevious = useCallback(() => goTo(indexRef.current - 1), [goTo]);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      if (pointerInsideRef.current || focusInsideRef.current) {
        return;
      }

      setControlsVisible(false);
    }, CONTROLS_TIMEOUT);
  }, [clearHideTimer]);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  const returnFocusToDeck = useCallback(() => {
    rootRef.current?.focus({ preventScroll: true });
  }, []);

  const goNextFromControl = useCallback(() => {
    goNext();
    returnFocusToDeck();
  }, [goNext, returnFocusToDeck]);

  const goPreviousFromControl = useCallback(() => {
    goPrevious();
    returnFocusToDeck();
  }, [goPrevious, returnFocusToDeck]);

  const changeLanguage = useCallback(
    (nextLanguage: 'fr' | 'ar') => {
      setLanguage(nextLanguage);
      returnFocusToDeck();
    },
    [returnFocusToDeck, setLanguage],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const isEditable = Boolean(
        target?.closest(
          'input, textarea, select, [contenteditable="true"], [role="textbox"], [role="slider"]',
        ),
      );
      const isControl = Boolean(target?.closest('button, a'));

      if (event.key === 'Escape') {
        event.preventDefault();
        onExit(slides[indexRef.current].sectionId);
        return;
      }

      if (isEditable) {
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault();
          goNext();
          return;
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          goPrevious();
          return;
        case 'Home':
          event.preventDefault();
          goTo(0);
          return;
        case 'End':
          event.preventDefault();
          goTo(slides.length - 1);
          return;
        default:
          break;
      }

      if (isControl) {
        return;
      }

      if (event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        if (!event.repeat) {
          goNext();
        }
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        goPrevious();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrevious, goTo, onExit]);

  useEffect(() => {
    document.body.classList.add('deck-active');
    rootRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.classList.remove('deck-active');
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) {
      return;
    }

    const update = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(0, rect.width);
      const height = Math.max(0, rect.height);
      const nextScale = Math.min(width / SCENE_WIDTH, height / SCENE_HEIGHT);
      setScale(nextScale > 0 ? nextScale : 1);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    window.addEventListener('resize', update);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
    update();
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  useEffect(() => {
    revealControls();

    const onActivity = () => revealControls();

    window.addEventListener('pointermove', onActivity, { passive: true });
    window.addEventListener('pointerdown', onActivity, { passive: true });
    window.addEventListener('keydown', onActivity);
    window.addEventListener('wheel', onActivity, { passive: true });
    window.addEventListener('touchstart', onActivity, { passive: true });

    return () => {
      clearHideTimer();
      window.removeEventListener('pointermove', onActivity);
      window.removeEventListener('pointerdown', onActivity);
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('wheel', onActivity);
      window.removeEventListener('touchstart', onActivity);
    };
  }, [clearHideTimer, revealControls]);

  const requestFullscreen = useCallback(async () => {
    if (document.fullscreenElement) {
      return;
    }

    try {
      await document.documentElement.requestFullscreen();
    } catch {
      // Le diaporama reste utilisable en fenêtre si le navigateur refuse.
    }
  }, []);

  const CurrentSlide = slide.Component;
  const progress = ((index + 1) / total) * 100;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const slidePosition = interpolate(t.presentation.slidePosition, {
    current: index + 1,
    total,
  });
  const formattedIndex = String(index + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <div
      className="deck-root"
      ref={rootRef}
      tabIndex={-1}
      role="region"
      aria-label={t.presentation.deckLabel}
    >
      <div className="deck-stage" ref={stageRef}>
        <div
          className="deck-scene"
          style={{
            transform: `translate(-50%, -50%) scale(${scale})`,
          }}
        >
          <div className="deck-slide" key={index}>
            <CurrentSlide />
          </div>
        </div>
      </div>

      <div
        className={`deck-controls${
          controlsVisible ? '' : ' deck-controls--hidden'
        }`}
        onPointerEnter={() => {
          pointerInsideRef.current = true;
          clearHideTimer();
        }}
        onPointerLeave={() => {
          pointerInsideRef.current = false;
          scheduleHide();
        }}
        onFocusCapture={() => {
          focusInsideRef.current = true;
          setControlsVisible(true);
          clearHideTimer();
        }}
        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            focusInsideRef.current = false;
            scheduleHide();
          }
        }}
      >
        <button
          type="button"
          className="deck-control"
          onClick={goPreviousFromControl}
          disabled={isFirst}
          aria-label={t.presentation.previousSlide}
          title={t.presentation.previousSlide}
        >
          <ChevronLeft
            size={22}
            strokeWidth={2}
            className="icon-directional"
            aria-hidden="true"
          />
        </button>

        <div className="deck-controls__status">
          <span
            className="deck-controls__count"
            dir="ltr"
            aria-hidden="true"
          >
            <strong>{formattedIndex}</strong>
            <span> / {formattedTotal}</span>
          </span>
          <span className="sr-only">{slidePosition}</span>
          <div
            className="deck-controls__progress"
            role="progressbar"
            aria-label={t.presentation.progressLabel}
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={index + 1}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <button
          type="button"
          className="deck-control"
          onClick={goNextFromControl}
          disabled={isLast}
          aria-label={t.presentation.nextSlide}
          title={t.presentation.nextSlide}
        >
          <ChevronRight
            size={22}
            strokeWidth={2}
            className="icon-directional"
            aria-hidden="true"
          />
        </button>

        <span className="deck-controls__separator" aria-hidden="true" />

        <div
          className="segmented segmented--language deck-language"
          role="group"
          aria-label={t.header.languageLabel}
        >
          <button
            type="button"
            lang="fr"
            aria-pressed={language === 'fr'}
            onClick={() => changeLanguage('fr')}
          >
            Français
          </button>
          <button
            type="button"
            lang="ar"
            aria-pressed={language === 'ar'}
            onClick={() => changeLanguage('ar')}
          >
            العربية
          </button>
        </div>

        {!isFullscreen ? (
          <button
            type="button"
            className="deck-control deck-control--icon"
            onClick={requestFullscreen}
            aria-label={t.presentation.fullscreen}
            title={t.presentation.fullscreen}
          >
            <Maximize2 size={19} strokeWidth={1.9} aria-hidden="true" />
          </button>
        ) : null}

        <button
          type="button"
          className="deck-control deck-control--exit"
          onClick={() => onExit(currentSection)}
          aria-label={t.presentation.exit}
          title={t.presentation.exit}
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
          <span className="deck-control__label">{t.presentation.exit}</span>
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {slidePosition} — {t.nav.items[currentSection]}
      </p>
    </div>
  );
}
