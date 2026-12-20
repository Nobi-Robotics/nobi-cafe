export interface SaveData {
  v: number; day: number; coins: number; heartsTotal: number; menu: string[]; owned: string[]; style: string[];
  friends: Record<string, number>; letters: string[]; lettersRead: string[]; stars: Record<number, number>;
  settings: { music: boolean; sfx: boolean; autoGrip: boolean; fx: boolean }; tutorial: boolean; served: number; map: 'japan' | 'india';
}
const KEY = 'nobi-cafe-save-v1', ALBUM = 'nobi-cafe-album-v1';
export function fresh(): SaveData {
  return { v: 1, day: 1, coins: 40, heartsTotal: 0, menu: ['matcha', 'strawberry'], owned: [], style: [], friends: {}, letters: [], lettersRead: [], stars: {},
    settings: { music: true, sfx: true, autoGrip: false, fx: true }, tutorial: false, served: 0, map: 'japan' };
}
export function load(): SaveData | null { try { const s = localStorage.getItem(KEY); if (!s) return null; return { ...fresh(), ...JSON.parse(s) }; } catch { return null; } }
export function store(d: SaveData) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage full or blocked */ } }
export function wipe() { try { localStorage.removeItem(KEY); } catch { } }
export function album(): string[] { try { return JSON.parse(localStorage.getItem(ALBUM) || '[]'); } catch { return []; } }
export function addPhoto(url: string) { try { const a = album(); a.unshift(url); while (a.length > 18) a.pop(); localStorage.setItem(ALBUM, JSON.stringify(a)); return true; } catch { return false; } }
