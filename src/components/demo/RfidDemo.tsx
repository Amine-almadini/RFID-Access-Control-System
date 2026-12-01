import {
  CheckCircle2,
  CreditCard,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  ShieldX,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { demoCards, type DemoCardId } from '../../data/demoCards';
import { useI18n } from '../../i18n';

type Phase = 'idle' | 'reading' | 'done';

export function RfidDemo() {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<DemoCardId | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const timer = useRef<number | undefined>(undefined);

  const selected = demoCards.find((card) => card.id === selectedId) ?? null;
  const isReading = phase === 'reading';
  const result = phase === 'done' && selected ? selected.authorized : null;
  const angle = result ? 60 : -60;

  useEffect(() => {
    return () => {
      if (timer.current !== undefined) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const clearTimer = () => {
    if (timer.current !== undefined) {
      window.clearTimeout(timer.current);
      timer.current = undefined;
    }
  };

  const selectCard = (id: DemoCardId) => {
    if (isReading) {
      return;
    }
    setSelectedId(id);
    setPhase('idle');
  };

  const present = () => {
    if (!selected) {
      return;
    }
    clearTimer();
    setPhase('reading');
    timer.current = window.setTimeout(() => {
      setPhase('done');
      timer.current = undefined;
    }, 900);
  };

  const reset = () => {
    clearTimer();
    setPhase('idle');
    setSelectedId(null);
  };

  const phaseLabel =
    phase === 'reading'
      ? t.operation.demo.phaseReading
      : phase === 'done'
        ? t.operation.demo.phaseDone
        : t.operation.demo.phaseIdle;

  const statusText =
    phase === 'reading'
      ? t.operation.demo.reading
      : phase === 'done' && result !== null
        ? result
          ? t.operation.demo.authorized
          : t.operation.demo.denied
        : t.operation.demo.idle;

  return (
    <div className="demo">
      <div className="demo__head">
        <div>
          <p className="demo__kicker">{t.common.demo}</p>
          <h3 className="demo__title">{t.operation.demo.title}</h3>
          <p className="demo__lead">{t.operation.demo.lead}</p>
        </div>
        <span className={`demo__phase demo__phase--${phase}`}>
          {phaseLabel}
        </span>
      </div>

      <div className="demo__body">
        <div className="demo__selection">
          <p className="demo__label">{t.operation.demo.cardsTitle}</p>
          <div className="demo__cards">
            {demoCards.map((card) => {
              const active = selectedId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`demo-card${active ? ' is-selected' : ''}`}
                  aria-pressed={active}
                  onClick={() => selectCard(card.id)}
                  disabled={isReading}
                >
                  <span className="demo-card__top">
                    <CreditCard size={20} strokeWidth={1.7} aria-hidden="true" />
                    <span className="demo-card__name">
                      {t.operation.demo.cards[card.id]}
                    </span>
                  </span>
                  <span className="demo-card__uid">
                    <span>{t.operation.demo.uidLabel}</span>
                    <span className="demo-card__uid-value" dir="ltr">
                      {card.uid}
                    </span>
                  </span>
                  <span className="demo-card__demo">
                    {t.operation.demo.uidFictitious}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="demo__actions">
            <button
              type="button"
              className="button button--primary"
              onClick={present}
              disabled={!selected || isReading}
            >
              <ScanLine size={17} strokeWidth={1.9} aria-hidden="true" />
              {isReading ? t.operation.demo.reading : t.operation.demo.present}
            </button>
            <button
              type="button"
              className="button button--demo-ghost"
              onClick={reset}
            >
              <RotateCcw size={16} strokeWidth={1.9} aria-hidden="true" />
              {t.operation.demo.reset}
            </button>
          </div>

          <p className="demo__hint">
            {!selected ? t.operation.demo.selectHint : t.operation.demo.readyHint}
          </p>
        </div>

        <div className="demo__console">
          <div className="demo-reader" aria-hidden="true">
            <div className={`demo-reader__waves${isReading ? ' is-reading' : ''}`}>
              <span />
              <span />
              <span />
            </div>
            <div className="demo-reader__device">
              <ScanLine size={30} strokeWidth={1.6} />
              <span>RC522</span>
            </div>
            <div
              className={`demo-card-visual${selected ? ' is-selected' : ''}${
                isReading ? ' is-reading' : ''
              }`}
            >
              <CreditCard size={28} strokeWidth={1.5} />
              <span dir="ltr">{selected ? selected.uid : '—'}</span>
            </div>
          </div>

          <div
            className={`demo-result${
              result === null ? '' : result ? ' is-authorized' : ' is-denied'
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="demo-result__header">
              <span className="demo-result__label">
                {t.operation.demo.resultTitle}
              </span>
              {phase === 'done' && result !== null ? (
                <span className="demo-result__status">
                  {result ? (
                    <ShieldCheck size={18} strokeWidth={1.9} aria-hidden="true" />
                  ) : (
                    <ShieldX size={18} strokeWidth={1.9} aria-hidden="true" />
                  )}
                  {result
                    ? t.operation.demo.authorized
                    : t.operation.demo.denied}
                </span>
              ) : (
                <span className="demo-result__status demo-result__status--idle">
                  {phaseLabel}
                </span>
              )}
            </div>

            <p className="demo-result__message">{statusText}</p>

            <dl className="demo-result__details">
              <div>
                <dt>{t.operation.demo.comparison}</dt>
                <dd>
                  {phase === 'done' && result !== null
                    ? result
                      ? t.operation.demo.match
                      : t.operation.demo.noMatch
                    : t.common.none}
                </dd>
              </div>
              <div>
                <dt>{t.operation.demo.signalLabel}</dt>
                <dd>
                  {phase === 'done' && result !== null
                    ? result
                      ? t.operation.demo.signalAuthorized
                      : t.operation.demo.signalDenied
                    : t.common.none}
                </dd>
              </div>
              <div>
                <dt>{t.operation.demo.servoLabel}</dt>
                <dd>
                  {phase === 'done' && result !== null
                    ? result
                      ? t.operation.demo.servoOpen
                      : t.operation.demo.servoClosed
                    : t.common.none}
                </dd>
              </div>
            </dl>

            <div className="demo-outputs">
              <div className="demo-leds">
                <div
                  className={`demo-led demo-led--green${
                    result === true ? ' is-on' : ''
                  }`}
                >
                  <span className="demo-led__dot" aria-hidden="true" />
                  <span>{t.operation.demo.greenLed}</span>
                </div>
                <div
                  className={`demo-led demo-led--red${
                    result === false ? ' is-on' : ''
                  }`}
                >
                  <span className="demo-led__dot" aria-hidden="true" />
                  <span>{t.operation.demo.redLed}</span>
                </div>
                <div
                  className={`demo-buzzer${
                    phase === 'done' ? ' is-on' : ''
                  }`}
                >
                  <Volume2 size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>{t.operation.demo.buzzer}</span>
                </div>
              </div>

              <div className="demo-servo" aria-hidden="true">
                <div className="demo-servo__gauge">
                  <span className="demo-servo__mark demo-servo__mark--left">
                    0°
                  </span>
                  <span className="demo-servo__mark demo-servo__mark--right">
                    90°
                  </span>
                  <span
                    className="demo-servo__needle"
                    style={{ transform: `rotate(${angle}deg)` }}
                  />
                  <span className="demo-servo__hub" />
                </div>
              </div>
            </div>

            {phase === 'done' && result !== null ? (
              <div className="demo-result__decision">
                {result ? (
                  <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <XCircle size={16} strokeWidth={2} aria-hidden="true" />
                )}
                <span>
                  {result
                    ? t.operation.demo.signalAuthorized
                    : t.operation.demo.signalDenied}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <p className="demo__disclaimer">{t.operation.demo.disclaimer}</p>
    </div>
  );
}
