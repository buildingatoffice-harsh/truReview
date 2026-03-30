export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '').slice(0, 40);
}

export function safeSessionGet(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeSessionSet(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    console.error('sessionStorage unavailable');
  }
}

export function getTrustScoreColor(score: number): string {
  if (score <= 40) return '#E53E3E';
  if (score <= 70) return '#F5A623';
  return '#1B4D3E';
}

export function getRecommendationColor(rec: string): string {
  if (rec === 'Buy') return '#caffea';
  if (rec === 'Avoid') return '#FFE0E0';
  return '#FFF3CD';
}
