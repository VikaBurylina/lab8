// Варіант 3: «Студентські проєкти». Правило валідації: назва 5–80 символів після trim.
export const MIN_LENGTH = 5;
export const MAX_LENGTH = 80;

export function normalizeTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim();
  return title.length >= MIN_LENGTH && title.length <= MAX_LENGTH
    ? title : null;
}
