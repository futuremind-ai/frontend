export function loadStoredJson(key, fallback, revive) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return revive ? revive(parsed) : parsed;
  } catch {
    return fallback;
  }
}

export function saveStoredJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export function loadStoredString(key, fallback = null) {
  return localStorage.getItem(key) ?? fallback;
}

export function saveStoredString(key, value) {
  if (value) {
    localStorage.setItem(key, value);
    return;
  }

  localStorage.removeItem(key);
}
