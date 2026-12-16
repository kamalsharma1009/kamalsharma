import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import './Preloader.css';

const INTRO_STORAGE_KEY = 'operation_ks_intro_seen';

function playTacticalTone(audioCtxRef, freq = 620, duration = 0.055, gainLevel = 0.04) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainLevel, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const sweepRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const progressRef = useRef(null);
  const percentRef = useRef(null);
  const timelineRef = useRef(null);
  const audioCtxRef = useRef(null);
  const isMutedRef = useRef(true);

  const [isMuted, setIsMuted] = useState(true);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    onComplete?.();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (!containerRef.current) {
      finishIntro();
      return;
    }
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: finishIntro,
    });
  }, [finishIntro]);

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (!next) {
        playTacticalTone(audioCtxRef, 880, 0.06, 0.04);
      }
      return next;
    });
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      finishIntro();
      return;
    }

    const progressObj = { val: 0 };

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    // 0.0s — Black screen
    // 0.5s — Red emergency light sweeps across the screen
    tl.to(
      sweepRef.current,
      {
        x: '160vw',
        opacity: 0.9,
        duration: 1.35,
        ease: 'power2.inOut',
        onStart: () => {
          if (!isMutedRef.current) playTacticalTone(audioCtxRef, 180, 0.25, 0.03);
        },
      },
      0.5
    );

    // 1.0s — Text: OPERATION KS
    tl.to(
      line1Ref.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power3.out',
        onStart: () => {
          if (!isMutedRef.current) playTacticalTone(audioCtxRef, 520, 0.06, 0.04);
        },
      },
      1.0
    );

    // 1.8s — Text: CLASSIFIED ACCESS // CLEARANCE 05
    tl.to(
      line2Ref.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power3.out',
        onStart: () => {
          if (!isMutedRef.current) playTacticalTone(audioCtxRef, 680, 0.06, 0.04);
        },
      },
      1.8
    );

    // 2.5s — Text: INITIALIZING IDENTITY PROTOCOL...
    tl.to(
      line3Ref.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power3.out',
        onStart: () => {
          if (!isMutedRef.current) playTacticalTone(audioCtxRef, 760, 0.05, 0.035);
        },
      },
      2.5
    );

    // Progress bar fills smoothly from 0.8s to 3.0s
    tl.to(
      progressRef.current,
      {
        scaleX: 1,
        duration: 2.2,
        ease: 'power2.inOut',
      },
      0.8
    );

    tl.to(
      progressObj,
      {
        val: 100,
        duration: 2.2,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (percentRef.current) {
            percentRef.current.textContent = `${Math.round(progressObj.val)}%`;
          }
        },
      },
      0.8
    );

    // 3.5s — Transition into mask reveal scene
    tl.to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      3.5
    );

    return () => {
      tl.kill();
    };
  }, [finishIntro]);

  return (
    <div
      ref={containerRef}
      className="preloader"
      role="dialog"
      aria-label="Classified access initialization"
    >
      <div ref={sweepRef} className="preloader__sweep" aria-hidden="true" />

      <div className="preloader__frame">
        <div className="preloader__header">
          <span>
            <span className="preloader__status-dot" />
            ENCRYPTED TERMINAL // NODE 05
          </span>
          <span>FILE #KS-2027</span>
        </div>

        <div className="preloader__terminal">
          <div ref={line1Ref} className="preloader__line preloader__line--title">
            OPERATION KS
          </div>
          <div ref={line2Ref} className="preloader__line preloader__line--clearance">
            CLASSIFIED ACCESS // CLEARANCE 05
          </div>
          <div ref={line3Ref} className="preloader__line preloader__line--protocol">
            <span>&gt; INITIALIZING IDENTITY PROTOCOL...</span>
            <span className="preloader__cursor" aria-hidden="true" />
          </div>
        </div>

        <div className="preloader__progress-wrap">
          <div className="preloader__progress-meta">
            <span>PROTOCOL SYNC</span>
            <span ref={percentRef}>0%</span>
          </div>
          <div className="preloader__progress-track">
            <div ref={progressRef} className="preloader__progress-bar" />
          </div>
        </div>
      </div>

      <div className="preloader__controls">
        <button
          type="button"
          className="preloader__btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span>{isMuted ? 'AUDIO OFF' : 'AUDIO ON'}</span>
        </button>

        <button
          type="button"
          className="preloader__btn"
          onClick={handleSkip}
          aria-label="Skip intro sequence"
        >
          <span>SKIP INTRO</span>
          <SkipForward size={14} />
        </button>
      </div>
    </div>
  );
}
