export const brand = `<a href="#/" class="brand"><img width="42" height="42" src="./icons/icon-192.png" alt=""><strong>言知</strong><span>SpeakMind</span></a>`;

export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('sm.' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
