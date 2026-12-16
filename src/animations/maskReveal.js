/**
 * Red Notice — Full-Bleed Landscape Mask Reveal Engine
 * Aligns 16:9 Version B (/images/hero-heist.jpg) identically to CSS object-fit: cover
 * over Version A (/images/hero-original.jpg), mapping pointer coordinates into
 * image-space facial & upper-body regions across all desktop and mobile viewports.
 */

export const MASK_CONFIG = {
  LIFE: 950,
  DESKTOP_BRUSH_SIZE: 135,
  MOBILE_BRUSH_SIZE: 95,
  INTERPOLATION_STEP: 0.028,
  MAX_STAMPS_PER_MOVE: 40,
  OBJ_POS_X: 0.5,
  OBJ_POS_Y: 0.22,
};

function computeCoverRect(containerW, containerH, imgW, imgH, posX = 0.5, posY = 0.22) {
  const scale = Math.max(containerW / imgW, containerH / imgH);
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const offsetX = (containerW - drawW) * posX;
  const offsetY = (containerH - drawH) * posY;
  return { offsetX, offsetY, drawW, drawH };
}

// Face region in 1024x576 image-normalized coordinates [0..1]
function isImagePointInFace(ix, iy) {
  const dx = (ix - 0.5) / 0.14;
  const dy = (iy - 0.37) / 0.28;
  return dx * dx + dy * dy <= 1.0;
}

// Face + hood + shoulders/torso in 1024x576 image-normalized coordinates
function isImagePointInSubject(ix, iy) {
  if (isImagePointInFace(ix, iy)) return true;
  if (iy >= 0.04 && iy <= 0.68 && ix >= 0.32 && ix <= 0.68) return true;
  if (iy > 0.62 && iy <= 1.0 && ix >= 0.16 && ix <= 0.84) return true;
  return false;
}

function createOrganicSubCircles() {
  return [
    { dx: 0, dy: 0, rScale: 0.54 },
    { dx: 0.24, dy: -0.14, rScale: 0.38 },
    { dx: -0.22, dy: 0.16, rScale: 0.4 },
    { dx: 0.16, dy: 0.24, rScale: 0.34 },
    { dx: -0.18, dy: -0.22, rScale: 0.36 },
    { dx: 0.04, dy: -0.28, rScale: 0.3 },
  ];
}

export function createMaskRevealEngine({
  container,
  mainCanvas,
  heistImage,
  onFaceHoverChange,
}) {
  const mainCtx = mainCanvas.getContext('2d', { alpha: true });
  const maskCanvas = document.createElement('canvas');
  const maskCtx = maskCanvas.getContext('2d', { alpha: true });
  const bufferCanvas = document.createElement('canvas');
  const bufferCtx = bufferCanvas.getContext('2d', { alpha: true });

  let width = 0;
  let height = 0;
  let dpr = 1;
  let coverRect = { offsetX: 0, offsetY: 0, drawW: 1, drawH: 1 };
  let rafId = null;
  let isInteractive = false;
  let isDestroyed = false;
  let isTouchMode = false;
  let isPointerDown = false;
  let hasEnteredFace = false;
  let prevPoint = null;
  let lastFaceActive = false;
  let lastUserInteractTime = 0;
  let idleDemoTimer = null;
  let idleDemoRaf = null;

  const stamps = [];

  function updateSize() {
    if (!container || isDestroyed) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;

    const pixelW = Math.round(width * dpr);
    const pixelH = Math.round(height * dpr);

    [mainCanvas, maskCanvas, bufferCanvas].forEach((c) => {
      if (c.width !== pixelW || c.height !== pixelH) {
        c.width = pixelW;
        c.height = pixelH;
      }
    });

    mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bufferCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    bufferCtx.clearRect(0, 0, width, height);
    if (heistImage && heistImage.complete && heistImage.naturalWidth > 0) {
      coverRect = computeCoverRect(
        width,
        height,
        heistImage.naturalWidth,
        heistImage.naturalHeight,
        MASK_CONFIG.OBJ_POS_X,
        MASK_CONFIG.OBJ_POS_Y
      );
      bufferCtx.drawImage(
        heistImage,
        coverRect.offsetX,
        coverRect.offsetY,
        coverRect.drawW,
        coverRect.drawH
      );
    }
  }

  function toImageNormalized(x, y) {
    return {
      ix: (x - coverRect.offsetX) / coverRect.drawW,
      iy: (y - coverRect.offsetY) / coverRect.drawH,
    };
  }

  function addStamp(x, y, brushSize) {
    stamps.push({
      x,
      y,
      size: brushSize,
      createdAt: performance.now(),
      rotation: Math.random() * Math.PI * 2,
      circles: createOrganicSubCircles(),
    });
    startLoop();
  }

  function addInterpolatedStamps(x, y, brushSize) {
    const stepPx = Math.max(5, width * MASK_CONFIG.INTERPOLATION_STEP);

    if (!prevPoint) {
      addStamp(x, y, brushSize);
      prevPoint = { x, y };
      return;
    }

    const dx = x - prevPoint.x;
    const dy = y - prevPoint.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 2) return;

    const steps = Math.min(
      MASK_CONFIG.MAX_STAMPS_PER_MOVE,
      Math.max(1, Math.ceil(dist / stepPx))
    );

    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const sx = prevPoint.x + dx * t;
      const sy = prevPoint.y + dy * t;
      const { ix, iy } = toImageNormalized(sx, sy);
      if (isImagePointInSubject(ix, iy)) {
        addStamp(sx, sy, brushSize);
      }
    }

    prevPoint = { x, y };
  }

  function renderFrame(now) {
    if (isDestroyed) return;
    if (document.hidden) {
      rafId = null;
      return;
    }

    while (stamps.length > 0 && now - stamps[0].createdAt >= MASK_CONFIG.LIFE) {
      stamps.shift();
    }

    mainCtx.clearRect(0, 0, width, height);

    if (stamps.length === 0) {
      hasEnteredFace = false;
      rafId = null;
      return;
    }

    maskCtx.clearRect(0, 0, width, height);

    for (let i = 0; i < stamps.length; i++) {
      const s = stamps[i];
      const age = now - s.createdAt;
      const progress = Math.min(1, age / MASK_CONFIG.LIFE);
      const alpha = Math.pow(1 - progress, 1.3);
      const shrink = 1 - progress * 0.45;

      if (alpha <= 0.01) continue;

      const cos = Math.cos(s.rotation);
      const sin = Math.sin(s.rotation);

      for (let j = 0; j < s.circles.length; j++) {
        const c = s.circles[j];
        const rx = (c.dx * cos - c.dy * sin) * s.size * shrink;
        const ry = (c.dx * sin + c.dy * cos) * s.size * shrink;
        const r = s.size * c.rScale * shrink;

        const cx = s.x + rx;
        const cy = s.y + ry;

        const grad = maskCtx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        grad.addColorStop(0.68, `rgba(255, 255, 255, ${alpha * 0.9})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(cx, cy, r, 0, Math.PI * 2);
        maskCtx.fill();
      }
    }

    mainCtx.save();
    mainCtx.drawImage(maskCanvas, 0, 0, width, height);
    mainCtx.globalCompositeOperation = 'source-in';
    mainCtx.drawImage(bufferCanvas, 0, 0, width, height);
    mainCtx.restore();

    rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId !== null || isDestroyed || document.hidden) return;
    rafId = requestAnimationFrame(renderFrame);
  }

  function setFaceHover(active) {
    if (active !== lastFaceActive) {
      lastFaceActive = active;
      onFaceHoverChange?.(active);
    }
  }

  function getRelativePoint(e) {
    const rect = container.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerMove(e) {
    if (!isInteractive || width === 0 || height === 0) return;
    if (e.pointerType === 'touch') {
      isTouchMode = true;
      if (!isPointerDown) return;
    }

    lastUserInteractTime = performance.now();
    const { x, y } = getRelativePoint(e);
    const { ix, iy } = toImageNormalized(x, y);

    const inFace = isImagePointInFace(ix, iy);
    const inSubject = isImagePointInSubject(ix, iy);

    if (inFace) {
      hasEnteredFace = true;
    }

    if (inFace || (hasEnteredFace && inSubject)) {
      setFaceHover(true);
      const brushSize = isTouchMode
        ? MASK_CONFIG.MOBILE_BRUSH_SIZE
        : MASK_CONFIG.DESKTOP_BRUSH_SIZE;
      addInterpolatedStamps(x, y, brushSize);
    } else {
      setFaceHover(false);
      prevPoint = null;
    }
  }

  function handlePointerDown(e) {
    if (!isInteractive) return;
    if (e.pointerType === 'touch') {
      isTouchMode = true;
      isPointerDown = true;
      prevPoint = null;
      lastUserInteractTime = performance.now();
      const { x, y } = getRelativePoint(e);
      const { ix, iy } = toImageNormalized(x, y);
      if (isImagePointInSubject(ix, iy)) {
        hasEnteredFace = true;
        setFaceHover(true);
        addInterpolatedStamps(x, y, MASK_CONFIG.MOBILE_BRUSH_SIZE);
      }
    }
  }

  function handlePointerUp() {
    isPointerDown = false;
    prevPoint = null;
    setFaceHover(false);
  }

  function handlePointerLeave() {
    isPointerDown = false;
    prevPoint = null;
    setFaceHover(false);
  }

  function handleVisibilityChange() {
    if (!document.hidden && stamps.length > 0) {
      startLoop();
    }
  }

  function runTouchIdleDemo() {
    const isTouchCapable = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isTouchCapable || prefersReducedMotion || isDestroyed) return;

    const triggerSweep = () => {
      if (isDestroyed || !isInteractive || document.hidden) return;
      if (performance.now() - lastUserInteractTime < 4500) return;

      const startTime = performance.now();
      const duration = 1250;
      prevPoint = null;

      const stepDemo = (now) => {
        if (isDestroyed || isPointerDown) return;
        const t = Math.min(1, (now - startTime) / duration);
        const ix = 0.42 + 0.16 * t;
        const iy = 0.34 + 0.1 * Math.sin(t * Math.PI);
        const sx = coverRect.offsetX + ix * coverRect.drawW;
        const sy = coverRect.offsetY + iy * coverRect.drawH;
        addInterpolatedStamps(sx, sy, MASK_CONFIG.MOBILE_BRUSH_SIZE);
        if (t < 1) {
          idleDemoRaf = requestAnimationFrame(stepDemo);
        } else {
          prevPoint = null;
        }
      };

      idleDemoRaf = requestAnimationFrame(stepDemo);
    };

    idleDemoTimer = setInterval(triggerSweep, 5500);
  }

  const resizeObserver = new ResizeObserver(() => {
    updateSize();
  });
  resizeObserver.observe(container);

  container.addEventListener('pointermove', handlePointerMove);
  container.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointerup', handlePointerUp);
  container.addEventListener('pointercancel', handlePointerLeave);
  container.addEventListener('pointerleave', handlePointerLeave);
  document.addEventListener('visibilitychange', handleVisibilityChange);

  updateSize();

  return {
    enableInteractive() {
      isInteractive = true;
      updateSize();
      runTouchIdleDemo();
    },
    refreshBuffer() {
      updateSize();
    },
    destroy() {
      isDestroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (idleDemoRaf !== null) cancelAnimationFrame(idleDemoRaf);
      if (idleDemoTimer !== null) clearInterval(idleDemoTimer);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointercancel', handlePointerLeave);
      container.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    },
  };
}
