export const DEFAULT_GRID_CALIBRATION = {
  offsetX: 0,
  offsetY: 0,
  scaleX: 100,
  scaleY: 100,
  rotation: 0,
};

const STORAGE_KEY = 'matrix:dofus:grid-calibration:v1';

const LIMITS = {
  offsetX: [-20, 20],
  offsetY: [-20, 20],
  scaleX: [70, 130],
  scaleY: [70, 130],
  rotation: [-12, 12],
};

function clamp(value, [min, max], fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

export function readGridCalibration() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      offsetX: clamp(parsed.offsetX, LIMITS.offsetX, 0),
      offsetY: clamp(parsed.offsetY, LIMITS.offsetY, 0),
      scaleX: clamp(parsed.scaleX, LIMITS.scaleX, 100),
      scaleY: clamp(parsed.scaleY, LIMITS.scaleY, 100),
      rotation: clamp(parsed.rotation, LIMITS.rotation, 0),
    };
  } catch {
    return { ...DEFAULT_GRID_CALIBRATION };
  }
}

export function saveGridCalibration(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* stockage local indisponible */
  }
}

export function gridCalibrationStyle(value = DEFAULT_GRID_CALIBRATION) {
  const calibration = value || DEFAULT_GRID_CALIBRATION;
  return {
    transform: `translate(${Number(calibration.offsetX) || 0}%, ${Number(calibration.offsetY) || 0}%) scale(${(Number(calibration.scaleX) || 100) / 100}, ${(Number(calibration.scaleY) || 100) / 100}) rotate(${Number(calibration.rotation) || 0}deg)`,
    transformOrigin: '50% 50%',
  };
}