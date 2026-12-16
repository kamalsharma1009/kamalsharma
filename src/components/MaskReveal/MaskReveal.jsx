import { useEffect, useRef, useState } from 'react';
import { createMaskRevealEngine } from '../../animations/maskReveal';
import './MaskReveal.css';

export default function MaskReveal({ onFaceHoverChange }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [interactiveReady, setInteractiveReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const heistImg = new Image();
    heistImg.src = '/images/hero-heist.jpg';

    const engine = createMaskRevealEngine({
      container,
      mainCanvas: canvas,
      heistImage: heistImg,
      onFaceHoverChange,
    });
    engineRef.current = engine;

    const activate = () => {
      engine.refreshBuffer();
      engine.enableInteractive();
      setInteractiveReady(true);
    };

    if (heistImg.complete) {
      activate();
    } else {
      heistImg.onload = activate;
    }

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [onFaceHoverChange]);

  return (
    <div
      ref={containerRef}
      className={`mask-reveal-fullbleed ${interactiveReady ? 'mask-reveal-fullbleed--interactive' : ''}`}
      aria-label="Interactive Money Heist portrait — hover or drag over Kamal Sharma's face to reveal the Dalí mask and red jumpsuit"
    >
      <canvas ref={canvasRef} className="mask-reveal-fullbleed__canvas" aria-hidden="true" />
    </div>
  );
}
