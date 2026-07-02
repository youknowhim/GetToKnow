export interface Vibe {
  id: string;
  title: string;
  subtitle: string;
  color: string;
}

export const VIBES: Vibe[] = [
  { id: 'hallucinogenics', title: 'Trippy & Raw', subtitle: 'Indie Alternative', color: '#8b5cf6' },
  { id: 'ghost-girl', title: 'Melancholic', subtitle: 'Emo Rap / Sad Trap', color: '#db2777' },
  { id: 'fumes', title: 'Electric & Edgy', subtitle: 'Indie Pop', color: '#3b82f6' },
  { id: 'tunnel', title: 'Cinematic & Slow', subtitle: 'Lana Del Rey Energy', color: '#14b8a6' },
  { id: 'sex', title: 'Late Night Indie', subtitle: 'Chill Vibes', color: '#f43f5e' },
  { id: 'tired', title: 'Exhausted Pop', subtitle: 'Modern Pop', color: '#6366f1' },
  { id: 'all-i-want', title: 'Heartbreak', subtitle: 'Acoustic / Emotional', color: '#f59e0b' },
  { id: 'sugar', title: 'Sweet & Groovy', subtitle: 'Hip-Hop / R&B', color: '#10b981' },
  { id: 'downtown-lights', title: 'City Glow', subtitle: '80s Synth Pop', color: '#8b5cf6' },
];
