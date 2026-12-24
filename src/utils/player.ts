export const VIDEO_ASSET_RELATIVE_PATH =
  'assets/aistudio/From_Klickpin.com-_Build_these_budget-friendly_air_fryer_snack_tips_that_look_high-end_but_stay_practical_with_smart_steps_cute_details_and_cozy_v_fc4fb641.mp4';

export function buildVideoUrl(baseUrl: string = '/'): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${VIDEO_ASSET_RELATIVE_PATH}`;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  return Math.min(1, Math.max(0, value));
}

export function computeProgressPercent(currentTime: number, duration: number): number {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  const ratio = (currentTime / duration) * 100;
  return Math.min(100, Math.max(0, ratio));
}

export function resolveEffectiveVolume(volume: number, muted: boolean): number {
  if (muted) {
    return 0;
  }
  return clampVolume(volume);
}

export function clampSeekTime(targetSeconds: number, duration: number): number {
  if (!Number.isFinite(targetSeconds) || !Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  return Math.min(duration, Math.max(0, targetSeconds));
}
