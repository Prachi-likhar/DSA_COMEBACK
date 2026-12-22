export const RAIN_EVENT_NAME = 'dsa-quest-rain-bloom';

export function triggerRainBloom({ topicSlug = '', title = '' } = {}) {
  try {
    window.dispatchEvent(
      new CustomEvent(RAIN_EVENT_NAME, {
        detail: { topicSlug, title, timestamp: Date.now() },
      })
    );
  } catch {
    // ignore in non-browser environments
  }
}
